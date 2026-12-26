import { jsPDF } from 'jspdf';
import { Download } from 'lucide-react';
import { profile, education, skills, projects, achievements, certifications, experience } from '../data/portfolio.js';

// Builds a PDF resume in the browser from the portfolio data. No file upload needed.
export function generateResume() {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const left = 15;
  const width = 180;
  const pageBottom = 280;
  let y = 20;

  const ensureSpace = (h) => {
    if (y + h > pageBottom) { doc.addPage(); y = 20; }
  };
  const text = (value, { size = 10, bold = false, color = [40, 40, 40], gap = 5 } = {}) => {
    doc.setFont('helvetica', bold ? 'bold' : 'normal');
    doc.setFontSize(size);
    doc.setTextColor(...color);
    const lines = doc.splitTextToSize(String(value), width);
    ensureSpace(lines.length * (size * 0.45) + 2);
    doc.text(lines, left, y);
    y += lines.length * (size * 0.45) + gap / 2;
  };
  const heading = (value) => {
    y += 4;
    ensureSpace(14);
    text(value.toUpperCase(), { size: 12, bold: true, color: [88, 28, 135], gap: 2 });
    doc.setDrawColor(124, 58, 237);
    doc.line(left, y - 1, left + width, y - 1);
    y += 3;
  };

  text(profile.name, { size: 22, bold: true, color: [20, 20, 40], gap: 4 });
  text(profile.title, { size: 11, color: [0, 120, 150], gap: 3 });
  text(`Phone: ${profile.phone}   |   Email: ${profile.email}`, { size: 9, gap: 3 });
  text(`GitHub: ${profile.github}`, { size: 9, gap: 3 });

  heading('Profile');
  text(profile.intro);

  if (education.length) {
    heading('Education');
    education.forEach((e) => {
      text(e.name, { bold: true, gap: 1 });
      text(`${e.level}${e.detail ? ' - ' + e.detail : ''}`, { size: 9 });
    });
  }

  heading('Technical Skills');
  Object.entries(skills).forEach(([group, items]) => text(`${group}: ${items.join(', ')}`));

  if (projects.length) {
    heading('Projects');
    projects.forEach((p) => {
      text(p.name, { bold: true, gap: 1 });
      text(p.description, { size: 9, gap: 1 });
      text(`Technologies: ${p.technologies.join(', ')}`, { size: 9, gap: 1 });
      if (p.liveUrl) text(`Live: ${p.liveUrl}`, { size: 8, color: [0, 90, 160] });
      if (p.githubUrl) text(`GitHub: ${p.githubUrl}`, { size: 8, color: [0, 90, 160] });
    });
  }

  if (achievements.length) {
    heading('Achievements');
    achievements.forEach((a) => text(`${a.title}${a.detail ? ' - ' + a.detail : ''}`));
  }
  if (certifications.length) {
    heading('Certifications');
    certifications.forEach((c) => text(`${c.name} - ${c.organization} (${c.date})`));
  }
  if (experience.length) {
    heading('Experience');
    experience.forEach((x) => {
      text(`${x.title} - ${x.organization} (${x.period})`, { bold: true, gap: 1 });
      text(x.detail, { size: 9 });
    });
  }

  heading('Career Goals');
  text('Become a professional Software Engineer. Build advanced AI-powered applications. Become a Film Director.');

  doc.save(`${profile.name.replace(/\s+/g, '_')}_Resume.pdf`);
}

export default function ResumeButton({ className = 'btn-ghost' }) {
  return (
    <button type="button" onClick={generateResume} className={className}>
      <Download size={18} /> Download Resume
    </button>
  );
}
