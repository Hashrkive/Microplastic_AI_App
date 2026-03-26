from bing_image_downloader import downloader

queries = {
    "PE": [
        "polyethylene microplastic microscope",
        "PE plastic particles microscope",
        "polyethylene fragments microscope"
    ],
    "PP": [
        "polypropylene microplastic microscope",
        "PP plastic particles microscope",
        "polypropylene fragments microscope"
    ],
    "PVC": [
        "PVC microplastic microscope",
        "PVC particles microscope",
        "polyvinyl chloride microplastic"
    ]
}

for label, query_list in queries.items():
    for query in query_list:
        print(f"Downloading {label} - {query}")
        downloader.download(
            query,
            limit=30,
            output_dir=f"classifier_dataset/{label}",
            adult_filter_off=True,
            force_replace=False,
            timeout=60
        )