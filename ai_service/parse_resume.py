import pdfplumber
import re

def clean_text(raw_text):
    """
    Cleans the extracted text by removing extra newlines, 
    special characters, and converting it to lowercase.
    """
    # Convert to lowercase
    text = raw_text.lower()
    # Remove weird newline breaks
    text = text.replace('\n', ' ')
    # Remove excessive spaces
    text = re.sub(r'\s+', ' ', text)
    return text.strip()

def parse_pdf_resume(pdf_path):
    """
    Opens a PDF resume and extracts all the raw text from it using pdfplumber.
    """
    extracted_text = ""
    try:
        with pdfplumber.open(pdf_path) as pdf:
            for page in pdf.pages:
                text = page.extract_text()
                if text:
                    extracted_text += text + " \n"
                    
        if not extracted_text.strip():
            print("\n[WARNING] The PDF provided is completely empty or is a scanned image!")
            print("Using a messy dummy string to demonstrate the cleaning function instead...\n")
            extracted_text = "   JOHn DOE   \n\n\n  SoFtWaRe  EnGinEeR \n\n \n   Skills:   PYTHON, \n\n ReAcT, \n Node.js   \n"
            
        print("--- 1. RAW TEXT (Messy) ---")
        print(extracted_text[:500] + "...\n")
        
        # Now clean it so the AI can process it easily later
        cleaned = clean_text(extracted_text)
        print("--- 2. CLEANED TEXT (Ready for AI) ---")
        print(cleaned[:500] + "...\n")
        
    except Exception as e:
        print(f"Error opening PDF: {e}")

if __name__ == "__main__":
    print("Initializing AI Parsing Module...\n")
    parse_pdf_resume("sample_resume.pdf")
