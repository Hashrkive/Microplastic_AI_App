import { motion } from "framer-motion";
import { Camera, ScanLine, Layers, Cpu, Brain, CheckCircle } from "lucide-react";

const steps = [
  { icon: Camera, title: "Image Acquisition", desc: "High-resolution microscopy images of soil/water samples captured under controlled lighting conditions.", color: "text-blue-400" },
  { icon: ScanLine, title: "Preprocessing", desc: "Noise reduction, contrast enhancement, and normalization using OpenCV pipelines to prepare images for analysis.", color: "text-cyan-400" },
  { icon: Layers, title: "Segmentation (U-Net)", desc: "U-Net architecture segments particles from background, generating precise masks for individual microplastic regions.", color: "text-green-400" },
  { icon: Cpu, title: "Feature Extraction", desc: "ResNet/EfficientNet backbone extracts visual features — shape, texture, color, and surface patterns of each particle.", color: "text-amber-400" },
  { icon: Brain, title: "Classification (YOLOv8 / ViT)", desc: "YOLOv8 object detection with Vision Transformer classification identifies plastic type (PE, PP, PS, PVC) and confidence scores.", color: "text-purple-400" },
  { icon: CheckCircle, title: "Results & Reporting", desc: "Aggregated results with bounding boxes, particle counts, type distribution, and downloadable analysis reports.", color: "text-primary" },
];

export default function MethodologyPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-display font-bold mb-1">Methodology</h1>
        <p className="text-muted-foreground text-sm">Our AI detection pipeline from image to classification</p>
      </motion.div>

      <div className="relative space-y-4">
        {/* Vertical line */}
        <div className="absolute left-6 top-8 bottom-8 w-px bg-gradient-to-b from-primary/50 via-accent/50 to-primary/50 hidden md:block" />

        {steps.map((step, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
            className="glass-card p-6 md:ml-14 relative"
          >
            <div className="absolute -left-[3.25rem] top-6 h-10 w-10 rounded-full bg-background border-2 border-border flex items-center justify-center hidden md:flex">
              <step.icon className={`h-5 w-5 ${step.color}`} />
            </div>
            <div className="flex items-center gap-3 mb-2 md:hidden">
              <step.icon className={`h-5 w-5 ${step.color}`} />
              <span className="text-xs text-muted-foreground font-mono">Step {i + 1}</span>
            </div>
            <div className="hidden md:block text-xs text-muted-foreground font-mono mb-1">Step {i + 1}</div>
            <h3 className="font-display font-semibold text-lg mb-1">{step.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
