import fs from 'node:fs';
import path from 'node:path';

// Zero-dependency PDF 1.4 generator for R. Ramana's Resume
const escapePdfText = (str) =>
  str.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');

const lines = [];
let y = 780;

const addLine = (text, size = 10, bold = false, indent = 50, color = '0.12 0.16 0.23') => {
  if (y < 55) return;
  const font = bold ? 'F2' : 'F1';
  lines.push(`BT /${font} ${size} Tf ${color} rg ${indent} ${y} Td (${escapePdfText(text)}) Tj ET`);
  y -= size + 5;
};

const addSection = (title) => {
  y -= 6;
  addLine(title.toUpperCase(), 11, true, 50, '0.31 0.27 0.90');
  lines.push(`0.80 0.84 0.88 RG 0.8 w 50 ${y + 8} m 545 ${y + 8} l S`);
  y -= 4;
};

// Header
addLine('R. RAMANA, M.Tech., MBA, Ph.D. (Pursuing)', 17, true, 50, '0.06 0.09 0.16');
addLine('Assistant Professor - Computer Engineering | IT Professional | Technology Enthusiast', 10.5, false, 50, '0.28 0.33 0.41');
addLine('Location: Chennai, Tamil Nadu, India  |  Email: rambtech1234@gmail.com', 9.5, false, 50, '0.28 0.33 0.41');

addSection('About Me');
addLine('Experienced Computer Engineering Assistant Professor with a strong academic background in Information');
addLine('Technology and Computer Science. Experienced in teaching computer engineering subjects,');
addLine('programming, software development and technical coordination. Passionate about sharing');
addLine('technical knowledge, guiding students and continuously learning emerging technologies.');
addLine('Objective: Contribute knowledge and technical skills to an innovative and progressive organization.');

addSection('Professional Experience');
addLine('• Assistant Professor - Dept. of Computer Engineering | Panimalar Engineering College (Present)', 9.5, true);
addLine('• Assistant Professor - Dept. of Computer Engineering | Panimalar Engineering College, Chennai City Campus (2022 - 2024)', 9.5, true);
addLine('• Lecturer - Dept. of Computer Engineering | Panimalar Polytechnic College (2021 - 2022)', 9.5, true);
addLine('• Lecturer - Dept. of Computer Engineering | Meenakshi Krishnan Polytechnic College (2018 - 2020)', 9.5, true);
addLine('• Assistant Professor - Dept. of Computer Engineering | Meenakshi Ammal Polytechnic College, Uthiramerur (2011 - 2018)', 9.5, true);
addLine('• Technical Coordinator | NCCT, Nungambakkam (2010 - 2011)', 9.5, true);

addSection('Educational Qualifications');
addLine('• Ph.D. (Pursuing)', 9.5);
addLine('• MBA (Master of Business Administration) | 2014 | CGPA: 8.7', 9.5);
addLine('• M.Tech - Computer Science and Engineering | Bharath University, Chennai | 2018 | CGPA: 8.6', 9.5);
addLine('• B.Tech - Information Technology | Karpaga Vinayaga College of Engineering & Tech | 2010 | 67.1%', 9.5);
addLine('• Diploma in Information Technology (DIT) | Meenakshi Ammal Polytechnic College | 2007 | 82.6%', 9.5);
addLine('• HSC | Hindu Higher Secondary School, Madurantakam | 2005 | 65%', 9.5);
addLine('• SSLC | Hindu Higher Secondary School, Madurantakam | 2003 | 70%', 9.5);

addSection('Technical Skills');
addLine('• Programming: C#.NET, ASP.NET, ADO.NET, C++', 9.5);
addLine('• GUI Development: Visual Basic 6.0', 9.5);
addLine('• Database: SQL Server 2008, Database Management', 9.5);
addLine('• Web Technologies: HTML, Adobe Flash, Dreamweaver', 9.5);
addLine('• Operating Systems: Windows XP, Windows Vista, Windows 7, Windows 8', 9.5);

addSection('Areas of Interest');
addLine('Teaching and Learning, Computer Networking, Software Development, Programming, Student Mentoring,', 9.5);
addLine('Emerging Technologies', 9.5);

addSection('Professional Training & Industrial Exposure');
addLine('• Professional Training: .NET Framework 2.0 - DO IT', 9.5);
addLine('• Industrial Exposure: Spiro Solutions, Chennai  |  CMS, Anna Nagar', 9.5);

addSection('Personal Strengths');
addLine('Positive Attitude, Hardworking, Team Collaboration, Communication, Knowledge Sharing, Adaptability', 9.5);

const streamContent = lines.join('\n');
const objects = [
  '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
  '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
  '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj\n',
  `4 0 obj\n<< /Length ${Buffer.byteLength(streamContent, 'utf8')} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
  '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
  '6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
];

let pdf = '%PDF-1.4\n';
const offsets = [0];
for (const obj of objects) {
  offsets.push(Buffer.byteLength(pdf, 'utf8'));
  pdf += obj;
}
const xrefStart = Buffer.byteLength(pdf, 'utf8');
pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
for (let i = 1; i <= objects.length; i++) {
  pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
}
pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;

const publicDir = path.resolve('public');
fs.mkdirSync(publicDir, { recursive: true });
const outPath = path.join(publicDir, 'R_Ramana_Resume.pdf');
fs.writeFileSync(outPath, pdf, 'utf8');
console.log('Generated:', outPath);
