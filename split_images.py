import os
from PIL import Image

def split_images():
    data_dir = 'data'
    output_dir = 'public/collection'
    
    if not os.path.exists(output_dir):
        os.makedirs(output_dir)

    # We will just sequentially number the cars for naming, e.g. car_1.jpg, car_2.jpg
    # Since we can't reliably read text inside the images without complex OCR,
    # we'll use a standard naming convention, but maybe we can extract the base filename
    # to maintain some structure.
    
    car_index = 1
    
    for filename in os.listdir(data_dir):
        if filename.endswith(('.png', '.jpg', '.jpeg')):
            filepath = os.path.join(data_dir, filename)
            try:
                img = Image.open(filepath)
                width, height = img.size
                
                # Calculate the 4 quadrants
                half_w = width // 2
                half_h = height // 2
                
                boxes = [
                    (0, 0, half_w, half_h),           # Top-left
                    (half_w, 0, width, half_h),       # Top-right
                    (0, half_h, half_w, height),      # Bottom-left
                    (half_w, half_h, width, height)   # Bottom-right
                ]
                
                for box in boxes:
                    quadrant = img.crop(box)
                    # Use a clean name. We can map these to text later in HTML
                    out_name = f'car_{car_index}.jpg'
                    out_path = os.path.join(output_dir, out_name)
                    # Convert to RGB if necessary before saving as JPEG
                    if quadrant.mode in ("RGBA", "P"):
                        quadrant = quadrant.convert("RGB")
                    quadrant.save(out_path, 'JPEG', quality=95)
                    print(f'Saved {out_path}')
                    car_index += 1
            except Exception as e:
                print(f"Error processing {filename}: {e}")

if __name__ == '__main__':
    split_images()
