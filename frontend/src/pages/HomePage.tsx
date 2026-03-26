import { motion } from "framer-motion";
import { ArrowRight, Droplets, Mountain, Leaf, Target, Recycle } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const sdgGoals = [
  { num: 2, title: "Zero Hunger", desc: "Protecting agricultural soil from microplastic contamination", icon: Leaf, color: "text-green-400" },
  { num: 12, title: "Responsible Consumption", desc: "Tracking plastic pollution from production to environment", icon: Recycle, color: "text-amber-400" },
  { num: 15, title: "Life on Land", desc: "Monitoring terrestrial ecosystem microplastic levels", icon: Mountain, color: "text-emerald-400" },
];

const stats = [
  { value: "14M", label: "Tons of microplastics on ocean floor" },
  { value: "83%", label: "Of tap water contains microplastics" },
  { value: "5mm", label: "Maximum size classified as microplastic" },
  { value: "94.5%", label: "Our detection confidence rate" },
];

export default function HomePage() {
  return (
    <div className="space-y-16 max-w-5xl mx-auto">
      {/* Hero */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center pt-12"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-primary text-xs font-medium mb-6">
          <Target className="h-3 w-3" /> AI-Powered Detection System
        </div>
        <h1 className="text-4xl md:text-6xl font-display font-bold leading-tight mb-4">
          <span className="gradient-text">Microplastic Detection</span>
          <br />
          <span className="text-foreground">using Computer Vision</span>
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto text-lg mb-8">
          An advanced AI system that identifies and classifies microplastic particles in soil and water samples using deep learning models including YOLOv8, U-Net, and Vision Transformers.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Button asChild size="lg" className="glow-primary">
            <Link to="/upload">
              Start Detection <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link to="/methodology">View Methodology</Link>
          </Button>
        </div>
      </motion.section>

      {/* Stats */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        {stats.map((s, i) => (
          <div key={i} className="glass-card p-5 text-center">
            <div className="text-2xl font-display font-bold text-primary">{s.value}</div>
            <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
          </div>
        ))}
      </motion.section>

      {/* Problem */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="glass-card p-8"
      >
        <div className="flex items-center gap-3 mb-4">
          <Droplets className="h-6 w-6 text-primary" />
          <h2 className="text-2xl font-display font-bold">The Microplastics Crisis</h2>
        </div>
        <p className="text-muted-foreground leading-relaxed">
          Microplastics — plastic fragments smaller than 5mm — have infiltrated every ecosystem on Earth. From deep ocean sediments to mountain snow, these persistent pollutants accumulate in food chains, contaminate drinking water, and threaten biodiversity. Traditional detection methods are slow, expensive, and require specialized lab equipment. Our AI-powered system democratizes microplastic detection, enabling rapid, accurate analysis from simple sample images.
        </p>
      </motion.section>

      {/* SDG Goals */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
      >
        <h2 className="text-2xl font-display font-bold mb-6 text-center">Aligned with UN SDG Goals</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {sdgGoals.map((g) => (
            <div key={g.num} className="glass-card p-6 hover:glow-primary transition-shadow">
              <g.icon className={`h-8 w-8 ${g.color} mb-3`} />
              <div className="text-xs text-primary font-medium mb-1">SDG {g.num}</div>
              <h3 className="font-display font-semibold mb-2">{g.title}</h3>
              <p className="text-sm text-muted-foreground">{g.desc}</p>
            </div>
          ))}
        </div>
      </motion.section>
    </div>
  );
}
