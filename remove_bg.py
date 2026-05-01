import os
import io
import numpy as np
from rembg import remove, new_session
from PIL import Image, ImageFilter
from skimage import measure, morphology

def denoise_mask(image_data):
    # Convert bytes to PIL Image then to numpy array
    img = Image.open(io.BytesIO(image_data)).convert("RGBA")
    data = np.array(img)
    
    # Extract alpha channel
    alpha = data[:, :, 3]
    
    # Threshold alpha to get binary mask
    binary_mask = alpha > 10 # Slightly higher threshold to ignore faint noise
    
    # Morphological opening to break thin connections (like text touching the car)
    # disk(5) is quite aggressive and should break most text-to-car links
    selem = morphology.disk(5)
    clean_mask = morphology.opening(binary_mask, selem)
    
    # Label connected components
    labels = measure.label(clean_mask)
    
    if labels.max() == 0:
        return image_data # No objects found
    
    # Find regions
    regions = measure.regionprops(labels)
    if not regions:
        return image_data

    # Scoring system: Favor large objects near the center
    img_h, img_w = alpha.shape
    center_y, center_x = img_h // 2, img_w // 2
    
    def get_score(region):
        ry, rx = region.centroid
        # Distance from center normalized by image dimensions
        dist = np.sqrt(((ry - center_y)/img_h)**2 + ((rx - center_x)/img_w)**2)
        # Score = area * (1 - dist)
        # We want to penalize objects far from center
        return region.area * (1.0 - dist)

    best_region = max(regions, key=get_score)
    
    # Final mask: only the best region
    mask_binary = (labels == best_region.label).astype(np.uint8) * 255
    
    # Convert mask to PIL for smooth blurring
    mask_img = Image.fromarray(mask_binary).filter(ImageFilter.GaussianBlur(radius=1.5))
    soft_mask = np.array(mask_img).astype(float) / 255.0
    
    # Apply soft mask to the original alpha channel
    # This creates a smooth, feathered edge
    data[:, :, 3] = (alpha * soft_mask).astype(np.uint8)
    
    # Convert back to bytes
    clean_img = Image.fromarray(data)
    output = io.BytesIO()
    clean_img.save(output, format='PNG')
    return output.getvalue()

def process_images():
    input_dir = 'public/collection'
    output_dir = 'public/collection_transparent'
    
    if not os.path.exists(output_dir):
        os.makedirs(output_dir)

    session = new_session('isnet-general-use')

    for filename in os.listdir(input_dir):
        if filename.lower().endswith(('.jpg', '.jpeg', '.png', '.webp')):
            input_path = os.path.join(input_dir, filename)
            # Change extension to .png for output
            base_name = os.path.splitext(filename)[0]
            output_name = f"{base_name}.png"
            output_path = os.path.join(output_dir, output_name)
            
            try:
                print(f"Processing {filename} with Denoising Pass...")
                img = Image.open(input_path)
                
                # Crop 5% off all edges (was 22%)
                width, height = img.size
                crop_margin_w = int(width * 0.05)
                crop_margin_h = int(height * 0.05)
                
                cropped_img = img.crop((
                    crop_margin_w, 
                    crop_margin_h, 
                    width - crop_margin_w, 
                    height - crop_margin_h
                ))
                
                img_byte_arr = io.BytesIO()
                cropped_img.save(img_byte_arr, format='PNG')
                input_data = img_byte_arr.getvalue()
                
                # Initial removal
                raw_output = remove(
                    input_data, 
                    session=session, 
                    alpha_matting=True, 
                    alpha_matting_foreground_threshold=240, 
                    alpha_matting_background_threshold=10,  
                    alpha_matting_erode_size=15 # Increased for smoother transitions
                )
                
                # Perfection pass: Denoise and keep only the largest object
                perfect_output = denoise_mask(raw_output)
                
                with open(output_path, 'wb') as o:
                    o.write(perfect_output)
                    
                print(f"Successfully processed {filename} -> {output_name} (Perfected)")
            except Exception as e:
                print(f"Error processing {filename}: {e}")

if __name__ == '__main__':
    process_images()
