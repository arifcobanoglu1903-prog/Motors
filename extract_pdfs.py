"""
MOTORVERSE - Stage 3: Humanoid Robot Knowledge Base
PDF Text Extraction and SHA-256 Hash Module

This script:
1. Extracts text from the 14 PDFs in the Data Bank folder
2. Computes the SHA-256 hash of each file
3. Saves the extracted text as text files
4. Creates a metadata file (for the database schema)
5. Provides hash-based tracking to prevent reprocessing
"""

import os
import hashlib
import json
from datetime import datetime
from PyPDF2 import PdfReader

DATA_BANK_DIR = r"C:\Users\ARGE\Desktop\Motors\Data Bank"
OUTPUT_DIR = r"C:\Users\ARGE\Desktop\Motors/knowledge_base"
METADATA_FILE = os.path.join(OUTPUT_DIR, "metadata.json")
HASH_LOG_FILE = os.path.join(OUTPUT_DIR, "processed_hashes.json")

os.makedirs(OUTPUT_DIR, exist_ok=True)

def compute_sha256(filepath):
    """Computes the SHA-256 hash of the file."""
    sha256_hash = hashlib.sha256()
    with open(filepath, "rb") as f:
        for byte_block in iter(lambda: f.read(4096), b""):
            sha256_hash.update(byte_block)
    return sha256_hash.hexdigest()

def extract_pdf_text(pdf_path):
    """Extracts text page by page from the PDF."""
    reader = PdfReader(pdf_path)
    pages_text = []
    total_pages = len(reader.pages)
    
    for i, page in enumerate(reader.pages):
        try:
            text = page.extract_text() or ""
        except Exception as e:
            text = f"[ERROR: Page {i+1} could not be extracted: {str(e)}]"
        pages_text.append({
            "page_number": i + 1,
            "text": text.strip()
        })
    
    return {
        "total_pages": total_pages,
        "pages": pages_text
    }

def main():
    print("=" * 70)
    print("MOTORVERSE - Stage 3: PDF Text Extraction and Hash Module")
    print("=" * 70)
    
    # Load the existing hash log (if any)
    processed_hashes = {}
    if os.path.exists(HASH_LOG_FILE):
        with open(HASH_LOG_FILE, "r", encoding="utf-8") as f:
            processed_hashes = json.load(f)
    
    # List the PDF files
    pdf_files = sorted([f for f in os.listdir(DATA_BANK_DIR) if f.lower().endswith('.pdf')])
    print(f"\nTotal PDF files found: {len(pdf_files)}")
    
    metadata = {
        "extraction_date": datetime.now().isoformat(),
        "total_files": len(pdf_files),
        "files": []
    }
    
    newly_processed = []
    already_processed = []
    
    for pdf_name in pdf_files:
        pdf_path = os.path.join(DATA_BANK_DIR, pdf_name)
        file_size = os.path.getsize(pdf_path)
        file_hash = compute_sha256(pdf_path)
        
        print(f"\n[+] Processing: {pdf_name}")
        print(f"    Size: {file_size:,} bytes")
        print(f"    SHA-256: {file_hash[:16]}...")
        
        # Check whether it has already been processed
        if file_hash in processed_hashes:
            print(f"    [STATUS] Already processed previously. Skipping.")
            already_processed.append(pdf_name)
            # Retrieve the information from the existing metadata
            for entry in processed_hashes[file_hash]:
                metadata["files"].append(entry)
            continue
        
        # PDF text extraction
        try:
            pdf_data = extract_pdf_text(pdf_path)
        except Exception as e:
            print(f"    [ERROR] PDF could not be read: {e}")
            continue
        
        # Save as a text file
        txt_name = pdf_name.replace(".pdf", ".txt")
        txt_path = os.path.join(OUTPUT_DIR, txt_name)
        
        with open(txt_path, "w", encoding="utf-8") as f:
            f.write(f"# Source: {pdf_name}\n")
            f.write(f"# Total Pages: {pdf_data['total_pages']}\n")
            f.write(f"# SHA-256: {file_hash}\n")
            f.write(f"# Extraction Date: {datetime.now().isoformat()}\n")
            f.write("=" * 70 + "\n\n")
            
            for page in pdf_data["pages"]:
                f.write(f"--- Page {page['page_number']} ---\n")
                f.write(page["text"])
                f.write("\n\n")
        
        print(f"    Text saved: {txt_name}")
        print(f"    Total pages: {pdf_data['total_pages']}")
        
        # Metadata entry
        file_entry = {
            "filename": pdf_name,
            "file_size_bytes": file_size,
            "sha256": file_hash,
            "total_pages": pdf_data["total_pages"],
            "extracted_text_file": txt_name,
            "extraction_date": datetime.now().isoformat(),
            "status": "processed"
        }
        metadata["files"].append(file_entry)
        newly_processed.append(pdf_name)
        
        # Save the hash
        processed_hashes[file_hash] = [file_entry]
    
    # Save the metadata file
    with open(METADATA_FILE, "w", encoding="utf-8") as f:
        json.dump(metadata, f, indent=2, ensure_ascii=False)
    
    # Save the hash log
    with open(HASH_LOG_FILE, "w", encoding="utf-8") as f:
        json.dump(processed_hashes, f, indent=2, ensure_ascii=False)
    
    print("\n" + "=" * 70)
    print("SUMMARY")
    print("=" * 70)
    print(f"Newly processed files: {len(newly_processed)}")
    for n in newly_processed:
        print(f"  + {n}")
    print(f"Already processed (skipped): {len(already_processed)}")
    for a in already_processed:
        print(f"  - {a}")
    print(f"\nMetadata: {METADATA_FILE}")
    print(f"Hash log: {HASH_LOG_FILE}")
    print(f"Extracted texts: {OUTPUT_DIR}/")
    print("=" * 70)

if __name__ == "__main__":
    main()
