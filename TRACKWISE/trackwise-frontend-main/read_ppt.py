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
        print(f"Successfully loaded: {path}")
        print("-" * 50)
        
        for i, slide in enumerate(prs.slides):
            print(f"Slide {i+1}:")
            for shape in slide.shapes:
                if hasattr(shape, "text") and shape.text.strip():
                    print(f"  - {shape.text.strip()}")
            print("-" * 50)
    except Exception as e:
        print(f"Error reading PPT: {e}")

if __name__ == "__main__":
    ppt_path = r"C:\Users\sandh\OneDrive\Desktop\FSAD-PPT_Template-Milestone_Project_2.pptx"
    read_ppt_content(ppt_path)
