import sys
from PIL import Image

def flip_image(img_path):
    try:
        img = Image.open(img_path)
        flipped = img.transpose(Image.FLIP_LEFT_RIGHT)
        flipped.save(img_path)
        print(f"Flipped {img_path}")
    except Exception as e:
        print(f"Error flipping {img_path}: {e}")

if __name__ == "__main__":
    for path in sys.argv[1:]:
        flip_image(path)
