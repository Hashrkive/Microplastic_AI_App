from icrawler.builtin import GoogleImageCrawler

classes = {
    "PE": "polyethylene microplastic microscope",
    "PP": "polypropylene microplastic microscope",
    "PVC": "PVC microplastic microscope"
}

for label, query in classes.items():
    crawler = GoogleImageCrawler(storage={"root_dir": f"classifier_dataset/{label}"})
    
    print(f"Downloading {label} images...")
    
    crawler.crawl(
        keyword=query,
        max_num=60
    )