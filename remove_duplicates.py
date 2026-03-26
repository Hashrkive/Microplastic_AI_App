import os
from PIL import Image
import imagehash

def remove_duplicates(folder):
    hashes = {}
    
    for filename in os.listdir(folder):
        path = os.path.join(folder, filename)
        
        try:
            img = Image.open(path)
            h = imagehash.average_hash(img)
            
            if h in hashes:
                os.remove(path)
            else:
                hashes[h] = filename
                
        except:
            continue

folders = ["classifier_dataset/PE", "classifier_dataset/PP", "classifier_dataset/PVC"]

for folder in folders:
    print(f"Cleaning {folder}")
    remove_duplicates(folder)