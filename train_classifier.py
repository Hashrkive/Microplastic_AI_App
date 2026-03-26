import torch
import torchvision
from torchvision import datasets, transforms
from torch import nn, optim
from torch.utils.data import DataLoader

# 🔥 Step 1: Transform images
transform = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor()
])

# 🔥 Step 2: Load dataset
dataset = datasets.ImageFolder("classifier_dataset", transform=transform)

# Check class mapping
print("Classes:", dataset.classes)

loader = DataLoader(dataset, batch_size=8, shuffle=True)

# 🔥 Step 3: Load pretrained model
model = torchvision.models.resnet18(pretrained=True)

# Modify last layer (3 classes: PE, PP, PVC)
model.fc = nn.Linear(model.fc.in_features, 3)

# 🔥 Step 4: Loss + optimizer
criterion = nn.CrossEntropyLoss()
optimizer = optim.Adam(model.parameters(), lr=0.001)

# 🔥 Step 5: Training loop
epochs = 5

for epoch in range(epochs):
    total_loss = 0

    for images, labels in loader:
        outputs = model(images)
        loss = criterion(outputs, labels)

        optimizer.zero_grad()
        loss.backward()
        optimizer.step()

        total_loss += loss.item()

    print(f"Epoch {epoch+1}/{epochs}, Loss: {total_loss:.4f}")

# 🔥 Step 6: Save model
torch.save(model.state_dict(), "classifier_model.pth")

print("✅ Classifier training complete!")