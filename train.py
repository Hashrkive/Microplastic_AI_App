from ultralytics import YOLO

print("Loading YOLO model...")

model = YOLO("yolov8n.pt")

print("Starting training...")

model.train(
    data="dataset/data.yaml",
    epochs=30,
    imgsz=512
)

print("Training complete!")