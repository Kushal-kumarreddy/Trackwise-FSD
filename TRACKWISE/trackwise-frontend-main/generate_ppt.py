import collections
import collections.abc
from pptx import Presentation
from pptx.util import Inches, Pt
import os

def create_trackwise_ppt(template_path, output_path):
    if not os.path.exists(template_path):
        print(f"Template not found: {template_path}")
        return

    try:
        prs = Presentation(template_path)
        print(f"Loaded template: {template_path}")

        # Content Mapping (Slide index: [Title, Content List])
        content_map = {
            1: ["TrackWise - Smart Expense Management System", "Domain: FinTech / Personal Finance\nFocus: Secure Full-Stack Financial Tracking"],
            2: ["PROJECT DOMAIN", "• FinTech / Personal Finance Management\n• Secure Data Persistence & User Auth\n• Full-Stack Java & React Integration"],
            3: ["PROBLEM STATEMENT", "• Difficulty in tracking daily expenses across multiple categories.\n• Lack of centralized, secure storage for personal financial data.\n• Complexity in visualizing spending habits for better budgeting."],
            4: ["OBJECTIVES", "• To design and develop a secure full-stack expense tracker.\n• To implement JWT-based authentication for data protection.\n• To improve financial visibility through categorized logging.\n• To evaluate performance of Spring Boot & React communication."],
            5: ["PROPOSED SYSTEM", "• A responsive web application to log and track expenses.\n• Centralized dashboard with full CRUD operations.\n• Secure multi-user system with private data access.\n• JWT-based session management for persistent security.\n• Real-time updates and categorized filtering."],
            6: ["PROPOSED SYSTEM ARCHITECTURE", "• Input: User credentials and expense data via React forms.\n• Processing: Spring Boot REST API handles business logic.\n• Database: MySQL for secure, persistent storage.\n• Output: Personalized dashboard with real-time feedback."],
            7: ["WORKFLOW", "• Login Flow: User -> AuthRequest -> JWT Validation -> Access Token.\n• Data Flow: React Client -> Axios -> Spring Controller -> Service -> DB.\n• Security Flow: Password Hashing (BCrypt) + Token Refresh logic."],
            8: ["TECHNOLOGIES USED", "• Frontend: React.js, Vanilla CSS, Axios, Lucide React Icons\n• Backend: Java, Spring Boot, Spring Security, JWT\n• Database: MySQL Workbench\n• Tools: IntelliJ IDEA, VS Code, Git, GitHub"],
            9: ["KEY MODULES", "• Module 1: Auth Service (Signup, Login, JWT Security)\n• Module 2: Expense Manager (Add/Edit/Delete/List Records)\n• Module 3: Database Engine (Persistent storage & Data Integrity)\n• Module 4: UI/UX Layer (Responsive Design & Form Validation)"],
            13: ["ADVANTAGES & LIMITATIONS", "Advantages:\n• High security via JWT authentication.\n• Fast and responsive React interface.\n• Robust backend scaling with Spring Boot.\n\nLimitations:\n• Requires internet for database access.\n• Currently supports only manual entry."],
            14: ["Thank you", "Any Questions?"]
        }

        # Iterate and Update
        for i, slide in enumerate(prs.slides):
            slide_idx = i + 1
            if slide_idx in content_map:
                title_text, body_text = content_map[slide_idx]
                
                # Try to find title and body placeholders
                for shape in slide.shapes:
                    if not shape.has_text_frame:
                        continue
                    
                    # Heuristic to find Title (usually at the top)
                    if shape.top < Inches(1.5):
                        shape.text = title_text
                    else:
                        shape.text = body_text

        prs.save(output_path)
        print(f"Successfully created: {output_path}")

    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    template = r"C:\Users\sandh\OneDrive\Desktop\FSAD-PPT_Template-Milestone_Project_2.pptx"
    output = r"C:\Users\sandh\OneDrive\Desktop\TrackWise_Project_Presentation.pptx"
    create_trackwise_ppt(template, output)
