from flask import Flask, request, jsonify, send_from_directory
from ultralytics import YOLO
from classifier.model import classify_particle
import cv2
import os
import sys
sys.path.append(os.path.join(os.path.dirname(__file__), '..'))
from classifier.classify import classify_particle
import sys
import os

sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))
app = Flask(__name__)

# 🔥 VERY IMPORTANT: Enable CORS (frontend needs this)
from flask_cors import CORS
CORS(app)

# Load model
model_path = os.path.join(os.path.dirname(__file__), "..", "model", "best.pt")
model = YOLO(model_path)

# Create uploads folder
UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

# 🔥 ROUTE 1: Serve images to frontend
@app.route('/uploads/<filename>')
def uploaded_file(filename):
    return send_from_directory(UPLOAD_FOLDER, filename)

# 🔥 ROUTE 2: Detection API
@app.route("/detect", methods=["POST"])
def detect():
    try:
        file = request.files["image"]

        # Save uploaded file
        input_path = os.path.join(UPLOAD_FOLDER, file.filename)
        file.save(input_path)

        # Run YOLO detection
        results = model.predict(input_path, conf=0.4)
        boxes = results[0].boxes.xyxy

        type_counts = {"PE": 0, "PP": 0, "PVC": 0}

        original = cv2.imread(input_path)

        for box in boxes:
            x1, y1, x2, y2 = map(int, box)

            particle = original[y1:y2, x1:x2]

            # skip empty crops
            if particle.size == 0:
                continue

            label = classify_particle(particle)

            type_counts[label] += 1

        # Save output image
        output_filename = "output.jpg"
        output_path = os.path.join(UPLOAD_FOLDER, output_filename)
        boxes = results[0].boxes.xyxy

        type_counts = {
            "PE": 0,
            "PP": 0,
            "PVC": 0
}

        for box in boxes:
            x1, y1, x2, y2 = map(int, box)

            particle = cv2.imread(input_path)[y1:y2, x1:x2]

            label = classify_particle(particle)

            type_counts[label] += 1

        img = results[0].plot()
        cv2.imwrite(output_path, img)

        # Count detected objects
        count = len(results[0].boxes)
        # Soil contamination analysis
        if count < 10:
            level = "Low contamination"
            advice = "Soil is safe for agriculture"

        elif count < 30:
            level = "Moderate contamination"
            advice = "Soil may affect crop quality"

        else:
            level = "High contamination"
            advice = "Soil is NOT suitable for agriculture"     

        return jsonify({
            "count": count,
            "types": type_counts,
            "level": level,
            "advice": advice,
            "image": f"uploads/{output_filename}"
        })#return jsonify({
           # "count": count,
           # "types": type_counts,
          #  "level": level,
         #   "advice": advice,
        #    "image": f"uploads/{output_filename}"
       # })#

    except Exception as e:
        print("ERROR:", str(e))
        return jsonify({"error": str(e)}), 500


if __name__ == "__main__":
    app.run(debug=True)