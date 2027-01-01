export interface Project {
  ink: string;
  index: string;
  title: string;
  summary: string;
  role: string;
  year: string;
  /** file in public/assets/ */
  cover: string;
  /** file in public/pdfs/ */
  pdf: string;
  /** external prototype URL */
  prototype: string;
  /** paper-stock colour of the folio */
  stock: string;
  /** resting rotation in degrees */
  rotate: number;
}


// PLACEHOLDERS — swap titles, summaries, links and drop matching files into public/.
export const projects: Project[] = [
  {
    index: '01', title: 'EUILI', summary: 'There is a critical need for an integrated system that offers relaxation through guided meditation and music, emotional connection beyond bots, a safe space to track mental health progress, and tools and plans to cope during emergency situations. Users need a supportive, responsive, and emotionally intelligent dashboard that brings together therapy, routine care, and community support—especially in moments when they feel most vulnerable or alone.', role: 'UI Design · Research', year: '2026', cover: 'pdfs/images/extracted-portfolio-000.jpg', pdf: 'pdfs/IA and Site Map.pdf', prototype: 'https://www.figma.com/proto/alq4biIEkkJ9fMLpEInPMH/Untitled?node-id=1-1835&p=f&viewport=-7566%2C-1343%2C1.66&t=uSWJ7i84FrXqViI2-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=1%3A1835&page-id=0%3A1', stock: '#EFE2CC', rotate: -1.2,
    ink: ""
  },
  {
    index: '02', title: 'Paytm E-Ticket Redesign', summary: 'How might we empower metro commuters to seamlessly modify their journey plans by introducing an "Edit Ticket" functionality that allows real-time changes to entry/exit stations, ensuring that sudden changes of plans are accommodated without the need for cancellation and rebooking?', role: 'UX. Redesigning', year: '2025', cover: 'pdfs/images/image.png', pdf: 'pdfs/Paytm Eticketing reimagined.pdf', prototype: 'https://www.figma.com/proto/b86jcIJkZtPf0TMV1gvB8j/Digi-Locker?node-id=522-719&p=f&viewport=9954%2C-2995%2C0.36&t=mCxHTOSbQBPUt1NW-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=522%3A719&show-proto-sidebar=1&page-id=0%3A1', stock: '#EAD3B2', rotate: 0.9,
    ink: ""
  },
  {
    index: '03', title: 'Loop', summary: 'Homes and buildings consume a lot of resources- water, energy and organic materials- but most of it is used in isolation, leading to waste, higher cost and greater pressure on city’s systems', role: 'Concept Design', year: '2024', cover: 'pdfs/images/image 3.png', pdf: 'pdfs/Slide 16_9 - 1.pdf', prototype: 'https://preview--loopprototype.lovable.app/?__lovable_receipt=mat_5298yw5mdx9ztavvr3fdtbm81a', stock: '#F0D6C2', rotate: -0.8,
    ink: ""
  },
  {
    index: '04', title: 'Vie la Vie', summary: 'Event-based travel exists across disconnected platforms, forcing users and hosts to coordinate discovery, booking, payments, and operations without a unified system layer.', role: 'Enterprise App Design', year: '2023', cover: 'pdfs/images/vive la vie.png', pdf: 'pdfs/Vive la vie Event-Integrated Experiences Platform.pdf', prototype: 'https://loopprototype.lovable.app', stock: '#E4DAC2', rotate: 1.1,
    ink: ""
  },
  {
    index: '05', title: '3D Modelling Projects', summary: 'Blender -  Cabin in the forest- in Detail with processes Explained, Blender - Stormy OCean Night, Unity- VR Living Room ', role: '3D Modelling', year: '2024', cover: 'pdfs/images/Screenshot 2027-01-01 023110.png', pdf: 'pdfs/Blender SEE project report.pptx', prototype: 'https://canva.link/v52hq52o16i7ikw', stock: '#ddd5c2', rotate: 1.1,
    ink: ""
  },
];
