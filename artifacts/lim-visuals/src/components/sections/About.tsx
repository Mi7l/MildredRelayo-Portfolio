import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ChevronDown, ChevronRight, Folder, X, Youtube } from "lucide-react";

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

const caseStudies = [
  {
    id: "detective",
    title: "Detective One Eye",
    username: "@detectiveoneeye",
    url: "https://www.youtube.com/@detectiveoneeye",
    image: "/portfolio-images/case-detective-one-eye.webp",
    metric: "5× Faster",
    metricLabel: "content production",
  },
  {
    id: "stickman",
    title: "Stickman Smells",
    username: "@stickmansmells",
    url: "https://www.tiktok.com/@stickmansmells",
    image: "/portfolio-images/case-stickman-smells.webp",
    metric: "1M+",
    metricLabel: "organic views in one week",
  },
] as const;

type CaseId = (typeof caseStudies)[number]["id"];

function AutomationOffer() {
  return (
    <div className="automation-offer">
      <div className="automation-offer-content">
        <div className="automation-offer-smoke" aria-hidden="true"><span /><span /><span /></div>
        <div className="automation-offer-pill">
          <span className="automation-offer-star" aria-hidden="true">✦</span>
          <strong>5–10 briefs/day</strong>
          <span className="automation-offer-speed" aria-hidden="true"><span /><span /><span /></span>
        </div>
        <span className="automation-offer-spark automation-offer-spark-one" aria-hidden="true">✧</span>
        <span className="automation-offer-spark automation-offer-spark-two" aria-hidden="true">✦</span>
        <span className="automation-offer-spark automation-offer-spark-three" aria-hidden="true">✧</span>
        <p className="automation-offer-caption">Any style within <strong>24 hours.<span className="automation-offer-hours-spark" aria-hidden="true">✦</span></strong></p>
      </div>
    </div>
  );
}

function FolderPreview({ folder }: { folder: FolderItem }) {
  return (
    <div className="about-service-preview">
      <img src={folder.images[0]} alt={`${folder.title} preview`} decoding="async" />
    </div>
  );
}

export function About() {
  const [hoveredFolderId, setHoveredFolderId] = useState<string | null>(null);
  const [pinnedFolderId, setPinnedFolderId] = useState<string | null>(null);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cancelHide = () => {
    if (hoverTimer.current !== null) {
      clearTimeout(hoverTimer.current);
      hoverTimer.current = null;
    }
  };
  const showPreview = (id: string) => {
    cancelHide();
    setHoveredFolderId(id);
  };
  const hidePreview = (id: string) => {
    cancelHide();
    hoverTimer.current = setTimeout(() => {
      setHoveredFolderId((previous) => previous === id ? null : previous);
      hoverTimer.current = null;
    }, 260);
  };
  useEffect(() => () => {
    if (hoverTimer.current !== null) clearTimeout(hoverTimer.current);
  }, []);
  const [selectedCase, setSelectedCase] = useState<CaseId>("detective");
  const [caseOpen, setCaseOpen] = useState(false);
  const caseFolderRef = useRef<HTMLButtonElement>(null);
  const closeCaseRef = useRef<HTMLButtonElement>(null);
  useEffect(() => { if (caseOpen) closeCaseRef.current?.focus(); }, [caseOpen]);
  const currentCase = caseStudies.find((study) => study.id === selectedCase) ?? caseStudies[0];
  const activeFolderId = hoveredFolderId ?? pinnedFolderId;
  const activeFolder = folders.find((folder) => folder.id === activeFolderId);

  const selectCase = (id: CaseId) => {
    cancelHide();
    setPinnedFolderId("case");
    setHoveredFolderId(null);
    setSelectedCase(id);
    setCaseOpen(true);
  };
  const closeCase = () => {
    setCaseOpen(false);
    setPinnedFolderId("case");
    caseFolderRef.current?.focus();
  };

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
            
            <div className="mb-5">
              <p className="text-lg sm:text-xl font-semibold text-[#e5c47c]">
                $1M+ Ad Spend + Top 1 Q4 Editor
              </p>
              <p className="mt-1 text-sm sm:text-base text-[#d0c4a7]">for 8–9 Figs Ecommerce</p>
            </div>
            <div className="space-y-6 text-lg text-white/70 font-light">
              <p>
                With 5+ years of creative experience, I work as a Creative Director, DTC Video Editor, and AI Automation Specialist, supporting over $1M in ad spend.
              </p>
              <p>
                My background is in UI/UX, design, video editing, motion graphics, and animation, mainly using Adobe After Effects.
              </p>
              <p>
                I specialize in both manual and AI-driven editing, building automations and SOPs to help ecommerce brands, SaaS companies, startups, studios, businesses, and individual creators scale efficiently without compromising quality.
              </p>
            </div>
            
            <div className="mt-12 grid grid-cols-2 gap-y-6 xl:grid-cols-4">
              {[
                { value: "5+", label: "Years Experience" },
                { value: "20+", label: "Global Brands" },
                { value: "$1M+", label: "Ad Spend" },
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
          
          {/* Services and case studies */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6 min-w-0 about-case-area"
            onKeyDown={(event) => {
              if (event.key !== "Escape") return;
              if (caseOpen) closeCase();
              else { cancelHide(); setHoveredFolderId(null); setPinnedFolderId(null); }
            }}
          >
            <div className="about-folder-grid">
              <div className="about-service-stack">
                {folders.map((folder) => (
                  <button
                    key={folder.id}
                    type="button"
                    className={`about-service-button ${activeFolderId === folder.id ? "is-previewing" : ""}`}
                    aria-expanded={activeFolderId === folder.id}
                    aria-controls="about-preview-rail"
                    onMouseEnter={() => showPreview(folder.id)}
                    onMouseLeave={() => hidePreview(folder.id)}
                    onFocus={() => showPreview(folder.id)}
                    onBlur={() => hidePreview(folder.id)}
                    onClick={() => setPinnedFolderId((id) => id === folder.id ? null : folder.id)}
                  >
                    <Folder className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                    <span>{folder.title}</span>
                  </button>
                ))}
                <button
                  type="button"
                  ref={caseFolderRef}
                  className={`about-service-button about-case-folder ${activeFolderId === "case" ? "is-previewing" : ""}`}
                  aria-expanded={activeFolderId === "case"}
                  aria-controls="about-preview-rail"
                  onMouseEnter={() => showPreview("case")}
                  onMouseLeave={() => hidePreview("case")}
                  onFocus={() => showPreview("case")}
                  onBlur={() => hidePreview("case")}
                  onClick={() => setPinnedFolderId((id) => id === "case" ? null : "case")}
                >
                  <Folder className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>Case Study</span>
                  <ChevronRight className="about-case-folder-arrow shrink-0" aria-hidden="true" />
                </button>
              </div>

              {/* The right column is reserved even when empty: no hover reflow. */}
              <div
                id="about-preview-rail"
                className="about-preview-rail"
                onMouseEnter={cancelHide}
                onMouseLeave={() => { if (hoveredFolderId) hidePreview(hoveredFolderId); }}
                onFocusCapture={cancelHide}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget) && hoveredFolderId) hidePreview(hoveredFolderId);
                }}
              >
                <AnimatePresence initial={false}>
                  {activeFolderId && (
                    <motion.div
                      key={activeFolderId}
                      className="about-preview-content"
                      initial={{ opacity: 0, x: 8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 6, pointerEvents: "none" }}
                      transition={{ duration: 0.18 }}
                    >
                      {activeFolderId === "case" ? (
                        <div className="about-case-dock">
                          <button
                            type="button"
                            className="about-case-heading"
                            aria-expanded={caseOpen}
                            aria-controls="about-case-details"
                            onClick={() => selectCase(selectedCase)}
                          >
                            <Folder className="w-5 h-5 shrink-0" aria-hidden="true" />
                            <span>Case Study</span>
                            <ChevronDown className="about-case-chevron shrink-0" aria-hidden="true" />
                          </button>
                          <div className="about-case-thumbs" aria-label="Select a case study">
                            {caseStudies.map((study) => (
                              <button
                                key={study.id}
                                type="button"
                                className="about-case-thumb"
                                aria-pressed={caseOpen && selectedCase === study.id}
                                aria-controls="about-case-details"
                                onClick={() => selectCase(study.id)}
                              >
                                <div className="about-case-thumb-image">
                                  <img src={study.image} alt={`${study.title} production dashboard`} />
                                </div>
                                <span className="about-case-thumb-name">
                                  {study.id === "detective" ? (
                                    <Youtube className="about-case-platform-icon" aria-hidden="true" />
                                  ) : (
                                    <svg className="about-case-platform-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                      <path d="M14 3h3c.35 2.8 2.05 4.4 4.5 4.8v3.1A9.2 9.2 0 0 1 17 9.1v7.1a6 6 0 1 1-6-6v3.1a2.9 2.9 0 1 0 3 2.9V3Z" />
                                    </svg>
                                  )}
                                  <span className="about-case-thumb-title">{study.title}</span>
                                  <ChevronRight className="about-case-thumb-arrow" aria-hidden="true" />
                                </span>
                              </button>
                            ))}
                          </div>
                        </div>
                      ) : activeFolder ? (
                        <>
                          <FolderPreview folder={activeFolder} />
                          {activeFolderId === "automations" && <AutomationOffer />}
                        </>
                      ) : null}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div id="about-case-details" className="about-case-detail-overlay" hidden={!caseOpen}>
              <AnimatePresence mode="wait" initial={false}>
                {caseOpen && (
                  <motion.article
                    key={currentCase.id}
                    className="about-case-detail"
                    role="dialog"
                    aria-label={`${currentCase.title} case study`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 5 }}
                    transition={{ duration: 0.24 }}
                  >
                    <button type="button" ref={closeCaseRef} className="about-case-close" aria-label="Close case study" onClick={closeCase}><X aria-hidden="true" /></button>
                    <div className="about-case-screen">
                      <div className="about-case-screen-label"><span />Production dashboard<time dateTime="2026-12-24">24 Dec 2026</time></div>
                      <img src={currentCase.image} alt={`${currentCase.title} automation dashboard`} loading="lazy" />
                    </div>
                    <div className="about-case-results">
                      <div className="about-case-profile">
                        <div className={`about-case-avatar about-case-avatar-${currentCase.id}`} style={{ backgroundImage: `url(${currentCase.image})` }} aria-hidden="true" />
                        <motion.div className="about-case-profile-text" initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.35 }}>
                          <h4>{currentCase.title}</h4>
                          <a href={currentCase.url} target="_blank" rel="noopener noreferrer">{currentCase.username}<ArrowUpRight aria-hidden="true" /></a>
                        </motion.div>
                      </div>
                      <div className="about-case-metric">
                        <strong>{currentCase.metric}</strong>
                        <span>{currentCase.metricLabel}</span>
                      </div>
                      {currentCase.id === "detective" ? (
                        <p className="about-case-description">
                          <strong>$0</strong> in per-video production fees through a fully code-driven animation workflow.
                          <br /><strong>Pay for only 1 tool = 10+ briefs/day.</strong> Built for consistent quality and cost efficiency.
                        </p>
                      ) : (
                        <p className="about-case-description">
                          Faceless Filipino perfume storytelling, built to scale affiliate marketing and content monetization.{" "}
                          <span className="about-case-revenue">I managed to earn <strong>almost $50</strong> in my first week of posting on this channel, with <strong>$0</strong> in per-video fees using free production features and paying for only <strong>1 tool</strong>.</span>
                        </p>
                      )}
                    </div>
                  </motion.article>
                )}
              </AnimatePresence>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
