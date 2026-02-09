import { Award, Calendar, ExternalLink, Download } from "lucide-react";

type CertColor = "cyan" | "green" | "purple";

type Certificate = {
  title: string;
  issuer: string;
  date: string;
  color: CertColor;
  link?: string;
};

const certificates: Certificate[] = [
  
  {
    title: "ChatGPT-4 Prompt Engineering:AI & LLM",
    issuer: "Infosys | Springboard",
    date: "Aug 2025",
    color: "purple",
    link: "https://drive.google.com/file/d/1GDKHem6yvN5tcb08jA4W2ng9aR8hOCzP/view?usp=sharing",
  },
  {
    title: "Introduction to Hardware and Operating Systems",
    issuer: "Coursera",
    date: "Sep 2024",
    color: "cyan",
    link: "https://www.coursera.org/account/accomplishments/certificate/Q9NVWZN1PJOY",
  },
  {
    title: "Computer Communications",
    issuer: "Coursera",
    date: "Oct 2024",
    color: "purple",
    link: "https://www.coursera.org/account/accomplishments/specialization/certificate/GKXXKJLQ6B9C",
  },

  {
    title: "Network & System Configuration Fundamentals",
    issuer: "Lovely Professional University",
    date: "2021-2022",
    color: "green",
    link: "https://drive.google.com/file/d/1BS7G-iSaRbxbNfKSYnzm-iAUA1kTFqqM/view?usp=sharing",
  },
];

/* ---------- Tailwind-safe colors ---------- */
const colorStyles: Record<CertColor, { bg: string; border: string; text: string }> = {
  cyan: {
    bg: "bg-cyber-cyan/10",
    border: "border-cyber-cyan/30",
    text: "text-cyber-cyan",
  },
  green: {
    bg: "bg-cyber-green/10",
    border: "border-cyber-green/30",
    text: "text-cyber-green",
  },
  purple: {
    bg: "bg-cyber-purple/10",
    border: "border-cyber-purple/30",
    text: "text-cyber-purple",
  },
};

/* ---------- Google Drive helpers ---------- */
function getDriveFileId(url: string): string | null {
  const m = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
  return m?.[1] ?? null;
}

function getPreviewLink(url: string) {
  const id = getDriveFileId(url);
  return id ? `https://drive.google.com/file/d/${id}/preview` : url;
}

function getDownloadLink(url: string) {
  const id = getDriveFileId(url);
  return id ? `https://drive.google.com/uc?export=download&id=${id}` : url;
}

/* ---------- Date sorting ---------- */
function parseDate(dateStr: string): number {
  const monthMap: Record<string, number> = {
    Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5,
    Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11,
  };

  const normalized = dateStr.replace(/[–—]/g, "-");

  const range = normalized.match(/^([A-Za-z]{3})-([A-Za-z]{3})\s+(\d{4})$/);
  if (range) {
    return new Date(Number(range[3]), monthMap[range[2]]).getTime();
  }

  const single = normalized.match(/^([A-Za-z]{3})\s+(\d{4})$/);
  if (single) {
    return new Date(Number(single[2]), monthMap[single[1]]).getTime();
  }

  const yearOnly = normalized.match(/^\d{4}-\d{4}$/);
  if (yearOnly) {
    return new Date(Number(yearOnly[2]), 0).getTime();
  }

  return 0;
}

const sortedCertificates = [...certificates].sort(
  (a, b) => parseDate(b.date) - parseDate(a.date)
);

/* ---------- Component ---------- */
export default function Certificates() {
  return (
    <section id="certificates" className="py-20 px-6 bg-cyber-dark/30">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <span className="inline-block px-4 py-2 glass rounded-full text-cyber-purple text-sm font-semibold uppercase tracking-wider mb-4">
            Certificates
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
            Certifications & Achievements
          </h2>
          <p className="text-gray-400 text-lg">
            Latest certifications displayed first
          </p>
        </div>

        {/* Grid */}
       <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">

          {sortedCertificates.map((cert, index) => {
            const styles = colorStyles[cert.color];

            return (
              <div
                key={cert.title}
                className="glass rounded-xl p-6 hover:border-cyber-cyan hover:shadow-lg hover:shadow-cyber-cyan/10 transition-all duration-300 hover:-translate-y-2 reveal flex flex-col"
                style={{ animationDelay: `${index * 0.08}s` }}
              >
                {/* Icon */}
                <div
                  className={`p-3 rounded-lg border w-fit mb-4 ${styles.bg} ${styles.border}`}
                >
                  <Award className={`w-6 h-6 ${styles.text}`} />
                </div>

                {/* Title */}
                <h3 className="text-white font-semibold mb-2">{cert.title}</h3>

                {/* Issuer */}
                <p className="text-cyber-green text-sm">{cert.issuer}</p>

                {/* Date */}
                <div className="flex items-center gap-2 text-gray-400 text-sm mb-4">
                  <Calendar size={14} />
                  {cert.date}
                </div>

                {/* Buttons */}
                {cert.link && (
                  <div className="mt-auto flex gap-3">
                    <a
                      href={getPreviewLink(cert.link)}
                      target="_blank"
                      className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-cyber-black/40 border border-white/10 hover:border-cyber-cyan transition"
                    >
                      View <ExternalLink size={14} />
                    </a>

                    <a
                      href={getDownloadLink(cert.link)}
                      target="_blank"
                      className="flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-cyber-black/40 border border-white/10 hover:border-cyber-green transition"
                    >
                      <Download size={14} />
                    </a>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
