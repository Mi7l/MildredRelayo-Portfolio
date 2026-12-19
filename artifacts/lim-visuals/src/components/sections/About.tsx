import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Folder } from "lucide-react";

interface FolderItem {
  id: string;
  title: string;
  images: string[];
}

const folders: FolderItem[] = [
  {
    id: "uiux",
    title: "UI/UX Design",
    images: ["/portfolio-images/uiux-1.jpg"],
  },
  {
    id: "ai-workflow",
    title: "AI Workflow/Systems",
    images: ["/portfolio-images/ai-workflow-1.jpg"],
  },
  {
    id: "automations",
    title: "Automations",
    images: ["/portfolio-images/automations-1.jpg"],
  },
];

export function About() {
  const [hoveredFolderId, setHoveredFolderId] = useState<string | null>(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState<{ [key: string]: number }>({
    uiux: 0,
    "ai-workflow": 0,
    automations: 0,
  });

  return (
    <section id="about" className="py-32 px-6 relative z-10">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="text-sm font-medium tracking-widest uppercase text-primary mb-4">Identity</h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-white mb-8 leading-tight">
              Solving a gap between <span className="text-white/40">vision</span> to <span className="text-white/40">execution.</span>
            </h3>
            
            <div className="space-y-6 text-lg text-white/70 font-light">
              <p>
                With over 5 years of experience in creative niche, building a system is valuable in scaling.
              </p>
              <p>
                My work isn't just about making visuals look good. It's about making your vision have a strategic impact for growth.
              </p>
            </div>
            
            <div className="mt-12 grid grid-cols-2 gap-y-6 xl:grid-cols-4">
              {[
                { value: "5+", label: "Years Experience" },
                { value: "20+", label: "Global Brands" },
                { value: "$500k+", label: "Ad Spend" },
                { value: "1M+", label: "Organic Engagements" },
              ].map((stat, index) => (
                <div
                  key={stat.label}
                  className={`flex min-w-0 flex-col ${index % 2 === 1 ? "border-l border-white/10 pl-4" : "pr-3"} ${index > 0 ? "xl:border-l xl:border-white/10 xl:pl-3" : ""}`}
                >
                  <span className="text-3xl xl:text-[clamp(1.5rem,2.25vw,2.25rem)] font-serif font-bold text-white whitespace-nowrap">{stat.value}</span>
                  <span className="text-xs sm:text-sm xl:text-xs text-white/50 uppercase tracking-wider">{stat.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
          
          {/* Small Folder Cards Grid */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6"
          >
            {/* Folder Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {folders.map((folder, index) => (
                <motion.div
                  key={folder.id}
                  onMouseEnter={() => setHoveredFolderId(folder.id)}
                  onMouseLeave={() => setHoveredFolderId(null)}
                  tabIndex={folder.id === "automations" ? 0 : undefined}
                  onFocus={folder.id === "automations" ? () => setHoveredFolderId(folder.id) : undefined}
                  onBlur={folder.id === "automations" ? () => setHoveredFolderId(null) : undefined}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15, duration: 0.6 }}
                  className="relative group"
                >
                  {/* Folder Card */}
                  <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-4 transition-all duration-300 hover:bg-white/10 hover:border-white/20">
                    <div className="flex items-center gap-3">
                      <Folder className="w-5 h-5 text-primary" />
                      <span className="text-sm font-medium text-white">{folder.title}</span>
                    </div>
                  </div>

                  {/* Hover Preview */}
                  <AnimatePresence>
                    {hoveredFolderId === folder.id && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: -10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 right-0 mt-2 z-50 bg-black/95 backdrop-blur-xl border border-white/20 rounded-2xl p-4 shadow-2xl"
                      >
                      {/* Main Image with Zoom */}
                      <div className="relative overflow-hidden rounded-lg aspect-[4/3] bg-black/50 group/image">
                        <motion.img
                          key={selectedImageIndex[folder.id]}
                          src={folder.images[selectedImageIndex[folder.id]]}
                          alt={`${folder.title} preview`}
                          initial={{ opacity: 0, scale: 1 }}
                          animate={{ opacity: 1, scale: 1 }}
                          whileHover={{ scale: 1.4 }}
                          transition={{ duration: 0.4, ease: "easeOut" }}
                          className="w-full h-full object-cover cursor-zoom-in"
                        />
                      </div>

                      {folder.id === "automations" && (
                        <div className="automation-offer">
                          <div className="automation-offer-content">
                            <div className="automation-offer-smoke" aria-hidden="true">
                              <span /><span /><span />
                            </div>
                            <div className="automation-offer-pill">
                              <span className="automation-offer-star" aria-hidden="true">✦</span>
                              <strong>5–10 briefs/day</strong>
                              <span className="automation-offer-speed" aria-hidden="true">
                                <span /><span /><span />
                              </span>
                            </div>
                            <span className="automation-offer-spark automation-offer-spark-one" aria-hidden="true">✧</span>
                            <span className="automation-offer-spark automation-offer-spark-two" aria-hidden="true">✦</span>
                            <span className="automation-offer-spark automation-offer-spark-three" aria-hidden="true">✧</span>
                            <p className="automation-offer-caption">Any style within <strong>24 hours.<span className="automation-offer-hours-spark" aria-hidden="true">✦</span></strong></p>
                          </div>
                        </div>
                      )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>

            {/* Floating glass badge - Current Focus */}
            <div className="bg-black/60 backdrop-blur-xl border border-white/10 p-6 rounded-2xl shadow-2xl">
              <p className="text-sm font-medium text-white mb-1">Current Focus</p>
              <p className="text-primary font-serif italic text-lg">AI Creative Strategy</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
