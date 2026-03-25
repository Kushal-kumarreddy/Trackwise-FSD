import collections
import collections.abc
from pptx import Presentation
import sys
import os

def read_ppt_content(path):
    if not os.path.exists(path):
        print(f"File not found: {path}")
        return

    try:
        prs = Presentation(path)
        print(f"Loaded: {path}")
        
        # Slides 1 to 8
        for i in range(min(8, len(prs.slides))):
            slide = prs.slides[i]
            print(f"Slide {i+1}:")
            for shape in slide.shapes:
                if hasattr(shape, "text") and shape.text.strip():
                    print(f"  - {shape.text.strip()}")
            print("-" * 30)
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    ppt_path = r"C:\Users\sandh\OneDrive\Desktop\FSAD-PPT_Template-Milestone_Project_2.pptx"
    read_ppt_content(ppt_path)
