import { Suspense, lazy, useEffect, useState } from "react";
import { LoadingScreen } from "./components/LoadingScreen";
import { CustomCursor } from "./components/CustomCursor";
import { ScrollProgress } from "./components/ScrollProgress";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Achievements } from "./components/Achievements";
import { Skills } from "./components/Skills";
import { Experience } from "./components/Experience";
import { Projects } from "./components/Projects";
import { Certificates } from "./components/Certificates";
import { Education } from "./components/Education";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { RecruiterActionBanner } from "./components/RecruiterActionBanner";
import { HireMeModal } from "./components/HireMeModal";

// Lazy-load API-heavy sections to improve initial page load
const CodingJourney = lazy(() =>
  import("./components/CodingJourney").then((m) => ({ default: m.CodingJourney }))
);
const GitHub = lazy(() =>
  import("./components/GitHub").then((m) => ({ default: m.GitHub }))
);

function SectionFallback() {
  return (
    <div className="flex justify-center items-center py-32">
      <div
        className="w-10 h-10 rounded-full border-2 border-t-transparent animate-spin"
        style={{ borderColor: "rgba(37,99,235,0.3)", borderTopColor: "#2563EB" }}
      />
    </div>
  );
}

const THEME_STORAGE_KEY = "preyal-portfolio-theme";

export default function App() {
  const [hireMeOpen, setHireMeOpen] = useState(false);
  const [isLight, setIsLight] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(THEME_STORAGE_KEY) === "light";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("light-theme", isLight);
    root.dataset.theme = isLight ? "light" : "dark";

    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute("content", isLight ? "#FFFFFF" : "#09090B");
    }

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, isLight ? "light" : "dark");
    } catch {
      // Ignore storage errors (private mode, restricted contexts)
    }
  }, [isLight]);

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${isLight ? "light-theme" : ""}`}
      style={{
        background: "var(--surface-page)",
        color: "var(--ink-primary)",
      }}
    >
      {/* Global overlays */}
      <LoadingScreen />
      <CustomCursor />
      <ScrollProgress />
      <RecruiterActionBanner onHireMeClick={() => setHireMeOpen(true)} />
      <HireMeModal isOpen={hireMeOpen} onClose={() => setHireMeOpen(false)} />

      {/* Noise texture overlay */}
      <div
        className="noise-overlay"
        aria-hidden="true"
        style={{ opacity: isLight ? 0.01 : 0.025 }}
      />

      {/* Navigation */}
      <Navbar
        onHireMeClick={() => setHireMeOpen(true)}
        isLight={isLight}
        onToggleTheme={() => setIsLight((prev) => !prev)}
      />

      {/* Main content */}
      <main>
        <Hero onHireMeClick={() => setHireMeOpen(true)} />
        <About />
        <Achievements />
        <Skills />
        <Experience />
        <Projects />
        <Certificates />
        <Education />

        {/* API-heavy sections — lazy loaded */}
        <Suspense fallback={<SectionFallback />}>
          <GitHub />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <CodingJourney />
        </Suspense>

        <Contact />
      </main>

      <Footer />
    </div>
  );
}
