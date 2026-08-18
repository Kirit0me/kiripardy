import os
import re
import cv2
import numpy as np

# Directory containing your images
IMAGE_DIR = "./"

# Pixels with brightness > 235 are treated as the outer white canvas
BG_THRESHOLD = 235

def make_solid_silhouette(input_path, output_path, bg_threshold=BG_THRESHOLD):
    img = cv2.imread(input_path)
    if img is None:
        print(f"Failed to read {input_path}")
        return

    # Convert to grayscale
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)

    # Invert threshold: character becomes 255 (white), outer background becomes 0 (black)
    _, binary = cv2.threshold(gray, bg_threshold, 255, cv2.THRESH_BINARY_INV)

    # Morphological closing to seal small gaps in thin outlines/strands
    kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))
    closed = cv2.morphologyEx(binary, cv2.MORPH_CLOSE, kernel)

    # Find only the external contours (outermost silhouettes)
    contours, _ = cv2.findContours(closed, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)

    # Create a pure white canvas
    silhouette_canvas = np.full(img.shape, 255, dtype=np.uint8)

    # Draw and fill the entire interior of all external contours with solid black
    cv2.drawContours(silhouette_canvas, contours, -1, (0, 0, 0), thickness=cv2.FILLED)

    # Save the output image
    cv2.imwrite(output_path, silhouette_canvas)
    print(f"Processed: {os.path.basename(input_path)} -> {os.path.basename(output_path)}")


def process_all_images(directory=IMAGE_DIR):
    pattern = re.compile(r"^oboe-(\d+)-ans\.(jpg|jpeg|png)$", re.IGNORECASE)

    count = 0
    for filename in sorted(os.listdir(directory)):
        match = pattern.match(filename)
        if match:
            num = match.group(1)
            ext = match.group(2)

            input_file = os.path.join(directory, filename)
            output_file = os.path.join(directory, f"oboe-{num}.{ext}")

            make_solid_silhouette(input_file, output_file)
            count += 1

    if count == 0:
        print("No matching 'oboe-[number]-ans.jpg' files found.")
    else:
        print(f"\nDone! Successfully generated {count} solid silhouette(s).")


if __name__ == "__main__":
    process_all_images()