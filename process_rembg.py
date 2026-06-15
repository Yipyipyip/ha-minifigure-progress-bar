import sys
from rembg import remove
from PIL import Image

def process(input_path, output_path):
    print(f"Processing {input_path}...")
    try:
        input_img = Image.open(input_path)
        output_img = remove(input_img)
        
        # Crop to contents
        bbox = output_img.getbbox()
        if bbox:
            output_img = output_img.crop(bbox)
            
        output_img.thumbnail((300, 300), Image.Resampling.LANCZOS)
        output_img.save(output_path, "PNG")
        print(f"Saved to {output_path}")
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    if len(sys.argv) == 3:
        process(sys.argv[1], sys.argv[2])
