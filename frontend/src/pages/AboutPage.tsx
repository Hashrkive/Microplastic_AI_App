import { motion } from "framer-motion";
import { Target, Lightbulb, Wrench, ExternalLink } from "lucide-react";

const technologies = [
  { name: "YOLOv8", desc: "Real-time object detection for particle localization" },
  { name: "U-Net", desc: "Semantic segmentation for particle boundary extraction" },
  { name: "ResNet / EfficientNet", desc: "Feature extraction backbone for visual embeddings" },
  { name: "Vision Transformer (ViT)", desc: "Attention-based classification for polymer type identification" },
  { name: "OpenCV", desc: "Image preprocessing, filtering, and augmentation pipeline" },
  { name: "React + Tailwind", desc: "Modern responsive frontend with glassmorphism design" },
  { name: "Recharts", desc: "Interactive data visualization for analysis dashboards" },
  { name: "Python (Flask/FastAPI)", desc: "Backend API for model inference and data processing" },
];

const objectives = [
  "Develop an automated system for microplastic detection in environmental samples",
  "Achieve >90% classification accuracy across PE, PP, PS, and PVC polymer types",
  "Provide real-time analysis with intuitive visualization of results",
  "Enable non-expert users to perform environmental monitoring",
  "Generate comprehensive reports for environmental compliance",
];

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-display font-bold mb-1">About the Project</h1>
        <p className="text-muted-foreground text-sm">Microplastic Detection using Computer Vision and Data Analysis</p>
      </motion.div>

      {/* Problem Statement */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-6">
        <div className="flex items-center gap-3 mb-3">
          <Target className="h-5 w-5 text-primary" />
          <h2 className="font-display font-semibold text-lg">Problem Statement</h2>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Microplastic pollution has emerged as one of the most pressing environmental challenges of the 21st century.
          These fragments, less than 5mm in size, pervade soil, water, and air — entering food chains and threatening
          ecosystems globally. Current laboratory methods (FTIR spectroscopy, Raman spectroscopy) are accurate but
          prohibitively slow and expensive, limiting widespread environmental monitoring. There is an urgent need for
          rapid, scalable, and accessible detection methods that can be deployed in the field.
        </p>
      </motion.div>

      {/* Objectives */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card p-6">
        <div className="flex items-center gap-3 mb-3">
          <Lightbulb className="h-5 w-5 text-amber-400" />
          <h2 className="font-display font-semibold text-lg">Objectives</h2>
        </div>
        <ul className="space-y-2">
          {objectives.map((obj, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
              <span className="mt-0.5 h-5 w-5 rounded-full bg-primary/10 text-primary text-xs flex items-center justify-center shrink-0 font-medium">{i + 1}</span>
              {obj}
            </li>
          ))}
        </ul>
      </motion.div>

      {/* Technologies */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <div className="flex items-center gap-3 mb-4">
          <Wrench className="h-5 w-5 text-accent" />
          <h2 className="font-display font-semibold text-lg">Technologies Used</h2>
        </div>
        <div className="grid sm:grid-cols-2 gap-3">
          {technologies.map((tech, i) => (
            <div key={i} className="glass-card p-4 hover:glow-accent transition-shadow">
              <h3 className="font-display font-semibold text-sm mb-1">{tech.name}</h3>
              <p className="text-xs text-muted-foreground">{tech.desc}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Mock API */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass-card p-6">
        <h2 className="font-display font-semibold text-lg mb-3">API Endpoints (Mock)</h2>
        <div className="space-y-3 font-mono text-xs">
          {[
            { method: "POST", path: "/api/upload", desc: "Upload sample image" },
            { method: "POST", path: "/api/analyze", desc: "Run detection analysis" },
            { method: "GET", path: "/api/report", desc: "Generate analysis report" },
          ].map((ep, i) => (
            <div key={i} className="flex items-center gap-3 p-3 rounded-md bg-secondary/50">
              <span className="px-2 py-0.5 rounded bg-primary/20 text-primary font-bold">{ep.method}</span>
              <span className="text-foreground">{ep.path}</span>
              <span className="text-muted-foreground ml-auto">{ep.desc}</span>
            </div>
          ))}
        </div>
        <pre className="mt-4 p-4 rounded-md bg-secondary/50 text-xs text-muted-foreground overflow-x-auto">
{`// Sample Response
{
  "particles": 42,
  "types": { "PE": 15, "PP": 10, "PS": 8, "PVC": 9 },
  "confidence": 94.5
}`}
        </pre>
      </motion.div>
    </div>
  );
}
