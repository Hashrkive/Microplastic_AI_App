from ultralytics import YOLO

print("Loading model...")

model = YOLO("model/best.pt")

print("Running detection...")

results = model.predict(
    source="dataset/test/images",  # folder of test images
    conf=0.4,
    save=True
)

print("Test complete!")