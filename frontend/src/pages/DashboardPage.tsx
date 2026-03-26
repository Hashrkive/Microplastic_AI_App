import { useMemo } from "react";
import { motion } from "framer-motion";
import { BarChart, Bar, PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from "recharts";
import { getRecentScans } from "@/lib/mockApi";
import { Activity, Clock } from "lucide-react";

const COLORS = ["#34d399", "#60a5fa", "#fbbf24", "#f87171"];
const TYPE_LABELS = ["PE", "PP", "PS", "PVC"];

export default function DashboardPage() {
  const scans = useMemo(() => getRecentScans(), []);

  const pieData = useMemo(() => {
    const totals = { PE: 0, PP: 0, PS: 0, PVC: 0 };
    scans.forEach((s) => {
      totals.PE += s.types.PE;
      totals.PP += s.types.PP;
      totals.PS += s.types.PS;
      totals.PVC += s.types.PVC;
    });
    return TYPE_LABELS.map((t, i) => ({ name: t, value: totals[t as keyof typeof totals], fill: COLORS[i] }));
  }, [scans]);

  const sizeData = useMemo(() => {
    const totals = { micro: 0, small: 0, medium: 0, large: 0 };
    scans.forEach((s) => {
      totals.micro += s.sizes.micro;
      totals.small += s.sizes.small;
      totals.medium += s.sizes.medium;
      totals.large += s.sizes.large;
    });
    return [
      { name: "<0.1mm", value: totals.micro },
      { name: "0.1-1mm", value: totals.small },
      { name: "1-3mm", value: totals.medium },
      { name: "3-5mm", value: totals.large },
    ];
  }, [scans]);

  const lineData = useMemo(() =>
    scans.map((s) => ({
      date: new Date(s.timestamp).toLocaleDateString("en", { month: "short", day: "numeric" }),
      particles: s.particles,
      confidence: s.confidence,
    })).reverse(),
  [scans]);

  const heatmapData = useMemo(() =>
    Array.from({ length: 64 }, (_, i) => ({
      x: i % 8,
      y: Math.floor(i / 8),
      v: Math.random(),
    })),
  []);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-display font-bold mb-1">Analytics Dashboard</h1>
        <p className="text-muted-foreground text-sm">Aggregated analysis from recent scans</p>
      </motion.div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Scans", value: scans.length },
          { label: "Total Particles", value: scans.reduce((a, s) => a + s.particles, 0) },
          { label: "Avg Confidence", value: (scans.reduce((a, s) => a + s.confidence, 0) / scans.length).toFixed(1) + "%" },
          { label: "Most Common", value: "PE" },
        ].map((c, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="glass-card p-4">
            <div className="text-xs text-muted-foreground">{c.label}</div>
            <div className="text-2xl font-display font-bold text-primary mt-1">{c.value}</div>
          </motion.div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Particle trend */}
        <div className="glass-card p-5">
          <h3 className="font-display font-semibold text-sm mb-4 flex items-center gap-2"><Activity className="h-4 w-4 text-primary" /> Particle Count Trend</h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={lineData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220,16%,18%)" />
              <XAxis dataKey="date" tick={{ fontSize: 11, fill: "hsl(215,16%,55%)" }} />
              <YAxis tick={{ fontSize: 11, fill: "hsl(215,16%,55%)" }} />
              <Tooltip contentStyle={{ background: "hsl(220,18%,10%)", border: "1px solid hsl(220,16%,18%)", borderRadius: 8, fontSize: 12 }} />
              <Line type="monotone" dataKey="particles" stroke="hsl(165,80%,45%)" strokeWidth={2} dot={{ fill: "hsl(165,80%,45%)" }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Type distribution */}
        <div className="glass-card p-5">
          <h3 className="font-display font-semibold text-sm mb-4">Type Distribution</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                {pieData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
              </Pie>
              <Tooltip contentStyle={{ background: "hsl(220,18%,10%)", border: "1px solid hsl(220,16%,18%)", borderRadius: 8, fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Size distribution */}
        <div className="glass-card p-5">
          <h3 className="font-display font-semibold text-sm mb-4">Size Distribution</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={sizeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220,16%,18%)" />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: "hsl(215,16%,55%)" }} />
              <YAxis tick={{ fontSize: 11, fill: "hsl(215,16%,55%)" }} />
              <Tooltip contentStyle={{ background: "hsl(220,18%,10%)", border: "1px solid hsl(220,16%,18%)", borderRadius: 8, fontSize: 12 }} />
              <Bar dataKey="value" fill="hsl(270,60%,60%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Heatmap */}
        <div className="glass-card p-5">
          <h3 className="font-display font-semibold text-sm mb-4">Contamination Heatmap (Simulated)</h3>
          <div className="grid grid-cols-8 gap-1">
            {heatmapData.map((cell, i) => (
              <div
                key={i}
                className="aspect-square rounded-sm"
                style={{
                  backgroundColor: `hsl(165, 80%, ${45 - cell.v * 35}%)`,
                  opacity: 0.3 + cell.v * 0.7,
                }}
                title={`Intensity: ${(cell.v * 100).toFixed(0)}%`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Recent scans */}
      <div className="glass-card p-5">
        <h3 className="font-display font-semibold text-sm mb-4 flex items-center gap-2"><Clock className="h-4 w-4 text-primary" /> Recent Scans</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-muted-foreground text-xs border-b border-border">
                <th className="text-left py-2 px-3">ID</th>
                <th className="text-left py-2 px-3">Date</th>
                <th className="text-left py-2 px-3">Type</th>
                <th className="text-right py-2 px-3">Particles</th>
                <th className="text-right py-2 px-3">Confidence</th>
              </tr>
            </thead>
            <tbody>
              {scans.map((s) => (
                <tr key={s.id} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                  <td className="py-2 px-3 font-mono text-xs text-primary">{s.id}</td>
                  <td className="py-2 px-3 text-muted-foreground">{new Date(s.timestamp).toLocaleDateString()}</td>
                  <td className="py-2 px-3"><span className="px-2 py-0.5 rounded-full text-xs bg-primary/10 text-primary">{s.sampleType}</span></td>
                  <td className="py-2 px-3 text-right font-medium">{s.particles}</td>
                  <td className="py-2 px-3 text-right text-muted-foreground">{s.confidence}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
