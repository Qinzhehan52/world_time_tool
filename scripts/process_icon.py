from PIL import Image
import os

def process_icon():
    source_path = 'public/icons/icon.png'
    
    if not os.path.exists(source_path):
        print(f"Error: {source_path} not found.")
        return

    try:
        img = Image.open(source_path)
        
        # Convert to RGBA to handle transparency
        img = img.convert("RGBA")
        
        # Get the bounding box of the non-zero regions
        bbox = img.getbbox()
        
        if bbox:
            # Crop to the bounding box
            img_cropped = img.crop(bbox)
            
            # Create a square image with transparent background
            width, height = img_cropped.size
            new_size = max(width, height)
            
            # Create a new square image
            new_img = Image.new("RGBA", (new_size, new_size), (0, 0, 0, 0))
            
            # Paste the cropped image into the center
            paste_x = (new_size - width) // 2
            paste_y = (new_size - height) // 2
            new_img.paste(img_cropped, (paste_x, paste_y))
            
            print("Image cropped and centered.")
        else:
            new_img = img
            print("No content found to crop, using original.")

        # Sizes needed for Chrome Extension
        sizes = [128, 48, 16]
        
        for size in sizes:
            # Resize using high quality resampling
            resized = new_img.resize((size, size), Image.Resampling.LANCZOS)
            output_path = f'public/icons/icon{size}.png'
            resized.save(output_path)
            print(f"Saved {output_path}")

    except Exception as e:
        print(f"An error occurred: {e}")

if __name__ == "__main__":
    process_icon()
