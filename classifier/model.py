import torch
import torchvision.transforms as transforms
from PIL import Image
import torchvision.models as models
import os

# 🔥 Fix path (VERY IMPORTANT)
MODEL_PATH = os.path.join(os.path.dirname(__file__), "../classifier_model.pth")

# Load model
model = models.resnet18()
model.fc = torch.nn.Linear(model.fc.in_features, 3)
model.load_state_dict(torch.load(MODEL_PATH, map_location=torch.device("cpu")))
model.eval()

classes = ["PE", "PP", "PVC"]

transform = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor()
])

def classify_particle(img_array):
    image = Image.fromarray(img_array)
    image = transform(image).unsqueeze(0)

    with torch.no_grad():
        outputs = model(image)
        _, predicted = torch.max(outputs, 1)

    return classes[predicted.item()]
