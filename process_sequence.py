import os
import io
import numpy as np
from PIL import Image
from rembg import remove, new_session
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
        return region.area * (1.0 - dist)

    best_region = max(regions, key=get_score)
    
    # Final mask
    final_mask = (labels == best_region.label)
    
    # Apply mask to the original alpha channel
    data[:, :, 3] = np.where(final_mask, alpha, 0)
    
    # Convert back to bytes
    clean_img = Image.fromarray(data)
    output = io.BytesIO()
    clean_img.save(output, format='PNG')
    return output.getvalue()

def process_sequence():
    input_dir = 'public/frames'
    output_dir = 'public/sequence'
    
    if not os.path.exists(output_dir):
        os.makedirs(output_dir)

    # Initialize rembg session
    print("Initializing rembg session...", flush=True)
    session = new_session('isnet-general-use')
    print("Session initialized.", flush=True)

    # Get all frames and sort them numerically
    frames = [f for f in os.listdir(input_dir) if f.endswith('.jpg')]
    frames.sort(key=lambda x: int(''.join(filter(str.isdigit, x))))

    # Target 120 frames from the 240 available (every 2nd frame)
    step = len(frames) // 120
    selected_frames = frames[::step][:120]

    print(f"Processing {len(selected_frames)} frames with Denoising Pass...", flush=True)

    for i, filename in enumerate(selected_frames):
        input_path = os.path.join(input_dir, filename)
        output_path = os.path.join(output_dir, f'frame_{i}.webp')
        
        print(f"Starting frame {i}: {filename}", flush=True)
        
        try:
            img = Image.open(input_path)
            
            # Resize 4K frames to 1280x720 for performance (maintaining aspect ratio)
            img.thumbnail((1280, 720), Image.LANCZOS)
            
            # Conservative 5% crop (was 22%)
            width, height = img.size
            crop_margin_w = int(width * 0.05)
            crop_margin_h = int(height * 0.05)
            
            cropped_img = img.crop((
                crop_margin_w, 
                crop_margin_h, 
                width - crop_margin_w, 
                height - crop_margin_h
            ))
            
            # Remove background
            img_byte_arr = io.BytesIO()
            cropped_img.save(img_byte_arr, format='PNG')
            input_data = img_byte_arr.getvalue()
            
            raw_output = remove(
                input_data, 
                session=session, 
                alpha_matting=True, 
                alpha_matting_foreground_threshold=240, 
                alpha_matting_background_threshold=10,  
                alpha_matting_erode_size=10 # Reduced from 20 to preserve detail
            )
            
            # Perfection pass: Denoise and keep only the largest object
            perfect_output = denoise_mask(raw_output)
            
            # Save as WebP
            final_img = Image.open(io.BytesIO(perfect_output))
            final_img.save(output_path, 'WEBP', quality=85)
            
            if i % 10 == 0:
                print(f"Processed frame_{i}.webp (Perfected)")
        except Exception as e:
            print(f"Error processing {filename}: {e}")

    print("Sequence processing complete.")

if __name__ == '__main__':
    process_sequence()
