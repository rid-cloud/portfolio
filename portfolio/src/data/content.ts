// Everything marked PLACEHOLDER is meant to be swapped for your own words.
export const site = {
  name: 'Riddhima Pradhanani',
  monogram: 'RP',
  email: 'riddhimapradhnani@gmail.com',
  linkedin: 'https://www.linkedin.com/in/riddhima-p-236175250?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  resumePdf: 'pdfs/resume.pdf',
  closingLine: 'Every good collaboration starts somewhere, why not here?',
};

export const about = {
  headline: 'I design the quiet parts of software.',
  paragraphs: [
    'UX Designer with a Bachelor’s degree in Design, driven by experimentation and iterative thinking. Skilled in transforming ideas into intuitive, user-centered experiences through research, prototyping, and continuous refinement.',
  ],
  meta: [
    ['Now', '[Fresher]'],
    ['Based', '[Bengaluru, India]'],
    ['Open to', '[Internships / Full-time]'],
  ] as [string, string][],
};

export interface LedgerEntry { year: string; event: string; context: string }
export const ledger: LedgerEntry[] = [
  { year: '2026', event: 'HWWE International Conference, UPES Dehradun', context: 'Presented and published a research paper "Instagram Usage, Perceived Control, and Intention–Behaviour Gaps among College Students: A Mixed-Methods Investigation".' },
  { year: '2026', event: 'Global Summer Exchange Program in United Kingdom', context: 'A month long exchange program in Teeside University, UK, we were guided through a studio project, used various machinearies, studios, methodology and facilities to shape a great outcome.' },
  { year: '2025', event: 'GramaOne Card Redesign Competition by govt of Karnataka', context: 'Got selected for the top 09 For Bengaluru GramaONe competition.' },
  { year: '2025', event: 'Envision Design Competition', context: '48 hour design marathon event, wherein we were given 4 topics to choose from and design a concept on spot.' },
  { year: '2025', event: 'Global Arts & Design Expo (Zista Events)', context: 'The event consisted of various talks pertaining to the Design industry with a networking event side by side of representatives from Universities Aboroad to give glimpse of vsrious courses that are offered in the Design Field.' },
  { year: '2024', event: 'NCC Thal Sainik Camp (TSC)', context: 'Participated and went till State level in a month-long military training camp, gaining leadership and team-building skills.' },
];

export const skills: { title: string; items: string[] }[] = [
  { title: 'Product & UX Strategy', items: ['Discovery & user research', 'Problem framing', 'Journey & service mapping', 'Usability testing'] },
  { title: 'Interface & Systems', items: ['Visual & interaction design', 'Design systems', 'Responsive layout'] },
  { title: 'Prototyping & Motion', items: ['Interactive prototypes', 'Micro-interaction design', 'Motion specs', 'Design-to-dev handoff'] },
  { title: 'Tools', items: ['Figma', 'Adobe Photoshop', 'Blender', 'HTML · CSS Basics','Vibe Coding Tools','Canva', 'Unity'] },
];
