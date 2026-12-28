import { useState } from "react";
import { motion } from "motion/react";
import { SectionHeader } from "./SectionHeader";
import { CertificateModal } from "./CertificateModal";
import {
  ExternalLink, Award, Calendar, Trophy, Eye, Download,
} from "lucide-react";

export interface Certificate {
  title: string;
  issuer: string;
  issuerShort: string;
  date: string;
  type: string;
  description: string;
  skills: string[];
  color: string;
  emoji: string;
  credentialUrl: string | null;
  credentialId?: string | null;
  score: string | null;
  gradient: string;
  imagePath: string | null;
}

export const certificates: Certificate[] = [
  {
    title: "Virtual Internship on Data Analytics",
    issuer: "VOIS × AICTE × Edunet Foundation",
    issuerShort: "VOIS × AICTE",
    date: "Aug 10 – Sep 10, 2026",
    type: "Certificate of Internship · VOIS for Tech",
    description:
      "Completed the AICTE and 'VOIS for Tech University Engagement Program' led Virtual Internship on 'Data Analytics', implemented by Edunet Foundation in partnership with Vodafone Idea Foundation, representing Gujarat Technological University — Institute of Technology and Research.",
    skills: ["Data Analytics", "AICTE", "VOIS for Tech", "Vodafone Idea Foundation", "Edunet Foundation"],
    color: "#E11D48",
    emoji: "📊",
    credentialUrl: null,
    credentialId: "VOIS for Tech University Engagement Program",
    score: null,
    gradient: "from-rose-600 to-red-500",
    imagePath: "/certificates/vois-aicte-data-analytics-internship.jpg",
  },
  {
    title: "Computer Vision",
    issuer: "NPTEL — IIT Kharagpur",
    issuerShort: "NPTEL",
    date: "Jul – Oct 2026",
    type: "12-Week Course · 4 Credits · SWAYAM",
    description:
      "Completed the 12-week NPTEL online certification course (4 credits recommended, funded by MoE, Govt. of India via SWAYAM & Skill India) on Computer Vision offered by IIT Kharagpur, earning a consolidated score of 54% (Online Assignments: 23.75/25, Proctored Exam: 30/75) among 3,599 registered candidates.",
    skills: ["Computer Vision", "IIT Kharagpur", "Assignments 23.75/25", "Proctored Exam 30/75", "3,599 Registered"],
    color: "#7C3AED",
    emoji: "👁️",
    credentialUrl: null,
    credentialId: "Roll No: NPTEL26CS158S1050500642",
    score: "54% · 4 Credits",
    gradient: "from-violet-600 to-purple-600",
    imagePath: "/certificates/nptel-computer-vision.jpg",
  },
  {
    title: "4-Week Internship in Emerging Technologies",
    issuer: "Edunet Foundation × AICTE",
    issuerShort: "Edunet",
    date: "Jun 12 – Jul 10, 2026",
    type: "Internship Certificate",
    description:
      "Completed a 4-week internship in Emerging Technologies covering Agentic AI, Cyber Security, and Quantum Computing using IBM SkillsBuild, IBM Cloud, and IBM BoB — organized by Edunet Foundation in collaboration with AICTE.",
    skills: ["Agentic AI", "Cyber Security", "Quantum Computing", "IBM SkillsBuild", "IBM Cloud"],
    color: "#2563EB",
    emoji: "🤖",
    credentialUrl: null,
    credentialId: "ID: INTERNSHIP_177763906469f49e98e105d",
    score: null,
    gradient: "from-blue-600 to-indigo-600",
    imagePath: "/certificates/edunet-emerging-tech-internship.jpg",
  },
  {
    title: "Business Analytics and Data Mining Modeling using R",
    issuer: "NPTEL — IIT Roorkee",
    issuerShort: "NPTEL",
    date: "Jan – Apr 2026",
    type: "Elite · 12-Week Course · 4 Credits",
    description:
      "Completed the 12-week NPTEL Elite online certification course (4 credits) offered by IIT Roorkee on Business Analytics and Data Mining Modeling using R, achieving a consolidated score of 62%.",
    skills: ["R Programming", "Data Mining", "Business Analytics", "Statistical Modeling", "IIT Roorkee"],
    color: "#F59E0B",
    emoji: "🏆",
    credentialUrl: null,
    credentialId: null,
    score: "62% · Elite",
    gradient: "from-amber-600 to-orange-600",
    imagePath: "/certificates/nptel-business-analytics.jpg",
  },
  {
    title: "Advanced Web Development with Tailwind CSS",
    issuer: "GTU-ITR",
    issuerShort: "GTU-ITR",
    date: "Nov 10 – Nov 14, 2025",
    type: "Workshop & Hands on Training",
    description:
      "Completed the 5-day workshop and hands-on training program on Advanced Web Development with Tailwind CSS conducted at GTU — Institute of Technology and Research, covering responsive modern UI development with HTML5 and Tailwind CSS.",
    skills: ["Tailwind CSS", "Web Development", "HTML5", "Responsive Design", "Frontend Development"],
    color: "#2563EB",
    emoji: "🎨",
    credentialUrl: null,
    credentialId: "Cert No: GTU-ITR/CE/Workshop/2025/49",
    score: null,
    gradient: "from-sky-400 to-blue-500",
    imagePath: "/certificates/gtu-itr-tailwind.jpg",
  },
];

export function Certificates() {
  const [selected, setSelected] = useState<Certificate | null>(null);

  return (
    <section
      id="certificates"
      className="relative section-padding overflow-hidden portfolio-section"
      style={{ background: "var(--surface-page)" }}
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute right-[-100px] top-1/3 w-[400px] h-[400px] rounded-full opacity-[0.06]"
          style={{ background: "radial-gradient(circle, #2563EB, transparent 70%)", filter: "blur(80px)" }}
        />
        <div className="absolute inset-0 grid-pattern opacity-15" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <SectionHeader
          badge="Credentials"
          title="Verified"
          highlight="Certifications (30+)"
          subtitle="Featured internship and course credentials from VOIS × AICTE × Edunet Foundation, NPTEL (IIT Kharagpur & IIT Roorkee), and GTU-ITR."
        />

        {/* Drive Link Banner */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 p-4 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{
            background: "linear-gradient(135deg, rgba(37,99,235,0.08), rgba(124,58,237,0.08))",
            border: "1px solid rgba(37,99,235,0.25)",
          }}
        >
          <div className="flex items-center gap-3 text-center sm:text-left">
            <span className="text-2xl flex-shrink-0">📂</span>
            <div>
              <h4 className="text-white font-bold text-sm" style={{ fontFamily: "Poppins,sans-serif" }}>
                Full Certificate Repository (30+ Credentials)
              </h4>
              <p className="text-[#A1A1AA] text-xs">
                View all original certificates, course completion letters, and badges stored on Google Drive.
              </p>
            </div>
          </div>
          <a
            href="https://drive.google.com/drive/u/2/folders/13RzKm24o8PFo9S9sfnpyM99dtJg9AWXt"
            target="_blank"
            rel="noopener noreferrer"
            className="keep-white inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white transition-all duration-300 hover:scale-105 whitespace-nowrap shadow-lg"
            style={{
              background: "linear-gradient(135deg, #2563EB, #7C3AED)",
              boxShadow: "0 4px 14px rgba(37,99,235,0.3)",
            }}
          >
            <ExternalLink className="w-3.5 h-3.5" />
            View 30+ Certs on Google Drive
          </a>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              whileHover={{ y: -6 }}
              className="glass-card rounded-2xl overflow-hidden group relative cursor-default flex flex-col"
              style={{ border: `1px solid ${cert.color}20` }}
            >
              {/* Gradient top bar */}
              <div className={`h-1 w-full bg-gradient-to-r ${cert.gradient}`} />

              {/* Hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: `radial-gradient(circle at top, ${cert.color}08, transparent 60%)` }}
              />

              <div className="p-5 relative z-10 flex flex-col flex-1">
                {/* Issuer + icon */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 flex-wrap">
                    <div
                      className="flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] font-bold"
                      style={{
                        background: `${cert.color}15`,
                        border: `1px solid ${cert.color}25`,
                        color: cert.color,
                        fontFamily: "Poppins,sans-serif",
                      }}
                    >
                      <Award className="w-3.5 h-3.5" />
                      {cert.issuer}
                    </div>
                    {cert.credentialUrl && (
                      <span
                        className="flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold"
                        style={{
                          background: "rgba(34,197,94,0.12)",
                          border: "1px solid rgba(34,197,94,0.25)",
                          color: "#34D399",
                          fontFamily: "JetBrains Mono,monospace",
                        }}
                      >
                        ✓ Verified Badge
                      </span>
                    )}
                  </div>
                  <span className="text-3xl">{cert.emoji}</span>
                </div>

                {/* Title */}
                <h3
                  className="text-white font-bold text-base leading-snug mb-2"
                  style={{ fontFamily: "Poppins,sans-serif" }}
                >
                  {cert.title}
                </h3>

                {/* Type & Date */}
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-3 text-xs text-[#A1A1AA]">
                  <span className="flex items-center gap-1.5">
                    <Trophy className="w-3.5 h-3.5" style={{ color: cert.color }} />
                    {cert.type}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" style={{ color: cert.color }} />
                    {cert.date}
                  </span>
                </div>

                {/* Description */}
                <p
                  className="text-[#A1A1AA] text-xs leading-relaxed mb-4 flex-1"
                  style={{ fontFamily: "Inter,sans-serif" }}
                >
                  {cert.description}
                </p>

                {/* Extra Meta information (score / credential ID) */}
                {(cert.score || cert.credentialId) && (
                  <div className="mb-4 flex flex-wrap gap-1.5">
                    {cert.score && (
                      <span
                        className="inline-block px-3 py-1 rounded-full text-xs font-semibold"
                        style={{
                          background: "var(--surface-subtle)",
                          border: "1px solid var(--border-subtle)",
                          color: "var(--ink-primary)",
                          fontFamily: "JetBrains Mono,monospace",
                        }}
                      >
                        Result: {cert.score}
                      </span>
                    )}
                    {cert.credentialId && (
                      <span
                        className="inline-block px-3 py-1 rounded-full text-[11px] font-medium max-w-full truncate"
                        style={{
                          background: "var(--surface-subtle)",
                          border: "1px solid var(--border-subtle)",
                          color: "var(--ink-secondary)",
                          fontFamily: "JetBrains Mono,monospace",
                        }}
                        title={cert.credentialId}
                      >
                        {cert.credentialId}
                      </span>
                    )}
                  </div>
                )}

                {/* Skills gained */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {cert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-0.5 rounded-md text-[10px] font-medium"
                      style={{
                        background: `${cert.color}10`,
                        border: `1px solid ${cert.color}18`,
                        color: cert.color,
                        fontFamily: "JetBrains Mono,monospace",
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col gap-2 mt-auto">
                  <div className="flex gap-2">
                    {/* View Certificate */}
                    <button
                      onClick={() => setSelected(cert)}
                      className="keep-white flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-semibold text-white transition-all duration-300 hover:-translate-y-0.5"
                      style={{
                        background: `linear-gradient(135deg, ${cert.color}, ${cert.color}cc)`,
                        boxShadow: `0 4px 12px ${cert.color}20`,
                      }}
                    >
                      <Eye className="w-4 h-4" />
                      View Certificate
                    </button>

                    {/* Download */}
                    {cert.imagePath && (
                      <a
                        href={cert.imagePath}
                        download
                        onClick={(e) => e.stopPropagation()}
                        className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5"
                        style={{
                          background: "rgba(255,255,255,0.04)",
                          border: "1px solid rgba(255,255,255,0.08)",
                          color: "#A1A1AA",
                        }}
                        title="Download Certificate"
                      >
                        <Download className="w-4 h-4" />
                      </a>
                    )}
                  </div>

                  {/* Blockchain Verify Badge button */}
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 py-2 rounded-xl text-xs font-semibold transition-all duration-300 hover:-translate-y-0.5"
                      style={{
                        background: "linear-gradient(135deg, rgba(37,99,235,0.1), rgba(124,58,237,0.1))",
                        border: "1px solid rgba(37,99,235,0.22)",
                        color: "#93C5FD",
                      }}
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Verify Badge on Credly
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Summary row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-10 flex flex-wrap justify-center gap-6 text-center"
        >
          {[
            { emoji: "🏆", label: "Total Certifications", count: "30+ Verified Badges" },
            { emoji: "🏢", label: "Internships Done", count: "4 Completed Internships" },
            { emoji: "🎓", label: "NPTEL & Universities", count: "IIT Kharagpur, IIT Roorkee & GTU" },
          ].map(({ emoji, label, count }) => (
            <div
              key={label}
              className="glass-card px-5 py-3 rounded-xl flex items-center gap-3"
              style={{ border: "1px solid rgba(255,255,255,0.06)" }}
            >
              <span className="text-xl">{emoji}</span>
              <div className="text-left">
                <p className="text-white text-sm font-semibold" style={{ fontFamily: "Poppins,sans-serif" }}>
                  {label}
                </p>
                <p
                  className="text-[#A1A1AA] text-xs font-medium"
                  style={{ fontFamily: "JetBrains Mono,monospace" }}
                >
                  {count}
                </p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Modal */}
      <CertificateModal
        cert={selected}
        allCerts={certificates}
        onClose={() => setSelected(null)}
        onNavigate={(cert) => setSelected(cert)}
      />
    </section>
  );
}
