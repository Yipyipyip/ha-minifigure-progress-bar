import sys
from PIL import Image

def flood_fill_transparent(input_path, output_path):
    try:
        img = Image.open(input_path).convert("RGBA")
        width, height = img.size
        pixels = img.load()
        
        start_points = [(0, 0), (width-1, 0), (0, height-1), (width-1, height-1), (width//2, 0), (width//2, height-1)]
        
        visited = set()
        stack = start_points
        
        def is_bg(r, g, b):
            if r > 210 and g > 210 and b > 210:
                return True
            if abs(r - g) < 20 and abs(g - b) < 20 and r > 160:
                return True
            return False

        while stack:
            x, y = stack.pop()
            if (x, y) in visited:
                continue
            if x < 0 or x >= width or y < 0 or y >= height:
                continue
                
            r, g, b, a = pixels[x, y]
            if is_bg(r, g, b):
                pixels[x, y] = (255, 255, 255, 0)
                visited.add((x, y))
                stack.extend([(x+1, y), (x-1, y), (x, y+1), (x, y-1)])
                
        # Optional: clean up edges
        
        bbox = img.getbbox()
        if bbox:
            img = img.crop(bbox)
            
        img.thumbnail((300, 300), Image.Resampling.LANCZOS)
        img.save(output_path, "PNG")
        print(f"Processed {input_path}")
    except Exception as e:
        print(f"Error processing {input_path}: {e}")

if __name__ == "__main__":
    if len(sys.argv) == 3:
        flood_fill_transparent(sys.argv[1], sys.argv[2])
