import zipfile
import xml.etree.ElementTree as ET
import os

def extract_docx_with_images(docx_path):
    ns = {
        'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main',
        'wp': 'http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing',
        'a': 'http://schemas.openxmlformats.org/drawingml/2006/main',
        'pic': 'http://schemas.openxmlformats.org/drawingml/2006/picture',
        'r': 'http://schemas.openxmlformats.org/officeDocument/2006/relationships'
    }

    with zipfile.ZipFile(docx_path, 'r') as z:
        content = z.read('word/document.xml')
        root = ET.fromstring(content)
        
        # Get relationships to map rId to filenames
        rel_content = z.read('word/_rels/document.xml.rels')
        rel_root = ET.fromstring(rel_content)
        rels = {}
        for rel in rel_root.findall('{http://schemas.openxmlformats.org/package/2006/relationships}Relationship'):
            rels[rel.get('Id')] = rel.get('Target')

        text_with_images = []
        for p in root.findall('.//w:p', ns):
            para_text = ""
            for node in p.iter():
                if node.tag == '{http://schemas.openxmlformats.org/wordprocessingml/2006/main}t':
                    para_text += node.text or ""
                elif node.tag == '{http://schemas.openxmlformats.org/drawingml/2006/main}blip':
                    rid = node.get('{http://schemas.openxmlformats.org/officeDocument/2006/relationships}embed')
                    if rid in rels:
                        img_path = rels[rid]
                        img_name = os.path.basename(img_path)
                        para_text += f"\n[IMAGE: {img_name}]\n"
            text_with_images.append(para_text)
            
        return "\n".join(text_with_images)

if __name__ == "__main__":
    path = "/home/tele/Documents/vv/OTTO/KR/src/assets/Kahuna/Day 1/Day-1.docx"
    print(extract_docx_with_images(path))
