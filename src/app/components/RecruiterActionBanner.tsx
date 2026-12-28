import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Download, Linkedin, Copy, Check, X } from "lucide-react";
import { PROFILE } from "../data/profile";

interface RecruiterActionBannerProps {
  onHireMeClick: () => void;
}

export function RecruiterActionBanner({ onHireMeClick }: RecruiterActionBannerProps) {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (dismissed) {
        setVisible(false);
        return;
      }
      const pastHero = window.scrollY > 700;
      const footerEl = document.querySelector("footer");
      const nearFooter = footerEl
        ? footerEl.getBoundingClientRect().top < window.innerHeight + 40
        : false;
      setVisible(pastHero && !nearFooter);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [dismissed]);

  const copyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 22 }}
          className="fixed bottom-5 left-4 right-4 sm:left-auto sm:right-6 z-40 sm:w-[300px]"
        >
          <div
            className="glass-card theme-banner relative rounded-2xl p-3.5 flex flex-col gap-2.5 shadow-2xl"
            style={{
              background: "var(--surface-chip)",
              border: "1px solid rgba(37, 99, 235, 0.24)",
              backdropFilter: "blur(20px)",
              boxShadow: "0 10px 36px rgba(0, 0, 0, 0.28), 0 0 18px rgba(37, 99, 235, 0.1)",
            }}
          >
            {/* Dismiss button */}
            <button
              type="button"
              onClick={() => setDismissed(true)}
              aria-label="Dismiss quick recruiter bar"
              className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center transition-transform hover:scale-110"
              style={{
                background: "var(--surface-elevated)",
                border: "1px solid var(--border-strong)",
                color: "var(--ink-secondary)",
              }}
            >
              <X className="w-3 h-3" />
            </button>

            {/* Header info */}
            <button
              onClick={onHireMeClick}
              className="flex items-center gap-2.5 w-full text-left transition-opacity duration-200 hover:opacity-85 group/banner-header"
            >
              <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0 border border-blue-500/25">
                <img
                  src="/profile.png"
                  alt={PROFILE.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p
                  className="text-white text-xs font-semibold truncate"
                  style={{ fontFamily: "Poppins, sans-serif" }}
                >
                  {PROFILE.name}
                </p>
                <p
                  className="text-[10px] font-bold uppercase tracking-wider truncate"
                  style={{ color: "var(--badge-blue-ink)" }}
                >
                  Open to Internships &amp; Jobs
                </p>
              </div>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse flex-shrink-0" />
            </button>

            {/* Quick CTAs */}
            <div className="grid grid-cols-3 gap-1.5">
              <a
                href="/resume.pdf"
                download
                className="flex flex-col items-center justify-center py-2 rounded-xl text-center group transition-colors duration-200 hover:bg-blue-500/10"
                style={{
                  background: "var(--surface-subtle)",
                  border: "1px solid var(--border-subtle)",
                }}
              >
                <Download className="w-3.5 h-3.5 text-blue-500 mb-1 group-hover:scale-110 transition-transform" />
                <span className="text-[10px] text-white font-medium">Resume</span>
              </a>

              <button
                onClick={copyEmail}
                className="flex flex-col items-center justify-center py-2 rounded-xl text-center group transition-colors duration-200 hover:bg-violet-500/10"
                style={{
                  background: "var(--surface-subtle)",
                  border: "1px solid var(--border-subtle)",
                }}
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-emerald-500 mb-1" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-violet-500 mb-1 group-hover:scale-110 transition-transform" />
                )}
                <span className="text-[10px] text-white font-medium">
                  {copied ? "Copied!" : "Copy Email"}
                </span>
              </button>

              <a
                href={PROFILE.urls.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center py-2 rounded-xl text-center group transition-colors duration-200 hover:bg-sky-500/10"
                style={{
                  background: "var(--surface-subtle)",
                  border: "1px solid var(--border-subtle)",
                }}
              >
                <Linkedin className="w-3.5 h-3.5 text-sky-500 mb-1 group-hover:scale-110 transition-transform" />
                <span className="text-[10px] text-white font-medium">LinkedIn</span>
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
