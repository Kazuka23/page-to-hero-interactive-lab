export interface Module { id: string; order: number; title: string; description: string; competencyId: string; unitIds: string[] }
export interface Unit { id: string; moduleId: string; order: number; title: string; status: 'available' | 'placeholder' }
export const modules: Module[] = [
  {
    "id": "01",
    "order": 1,
    "title": "Website Fundamentals",
    "description": "Kenali browser serta dasar HTML, CSS, dan JavaScript.",
    "competencyId": "C1",
    "unitIds": [
      "1.1",
      "1.2",
      "1.3",
      "1.4",
      "1.5"
    ]
  },
  {
    "id": "02",
    "order": 2,
    "title": "Environment & Tools",
    "description": "Kelola folder proyek dan alur kerja di editor kode.",
    "competencyId": "C2",
    "unitIds": [
      "2.1",
      "2.2",
      "2.3",
      "2.4",
      "2.5"
    ]
  },
  {
    "id": "03",
    "order": 3,
    "title": "Ideation & AI-Assisted Building",
    "description": "Rencanakan dan bangun satu portfolio pribadi dengan bantuan AI.",
    "competencyId": "C3",
    "unitIds": [
      "3.1",
      "3.2",
      "3.3",
      "3.4",
      "3.5",
      "3.6"
    ]
  },
  {
    "id": "04",
    "order": 4,
    "title": "Basic Customization & Maintenance",
    "description": "Ubah teks, gambar, warna, dan tautan serta perbaiki path sederhana tanpa AI.",
    "competencyId": "C4",
    "unitIds": [
      "4.1",
      "4.2",
      "4.3",
      "4.4",
      "4.5",
      "4.6"
    ]
  },
  {
    "id": "05",
    "order": 5,
    "title": "Testing, Deployment & Updates",
    "description": "Uji, publikasikan, dan perbarui portfolio pribadi.",
    "competencyId": "C5",
    "unitIds": [
      "5.1",
      "5.2",
      "5.3",
      "5.4",
      "5.5"
    ]
  }
];
export const units: Unit[] = [
  {
    "id": "1.1",
    "moduleId": "01",
    "order": 1,
    "title": "Website & Browser",
    "status": "available"
  },
  {
    "id": "1.2",
    "moduleId": "01",
    "order": 2,
    "title": "HTML Basics",
    "status": "available"
  },
  {
    "id": "1.3",
    "moduleId": "01",
    "order": 3,
    "title": "CSS Basics",
    "status": "available"
  },
  {
    "id": "1.4",
    "moduleId": "01",
    "order": 4,
    "title": "JavaScript Introduction",
    "status": "available"
  },
  {
    "id": "1.5",
    "moduleId": "01",
    "order": 5,
    "title": "Portfolio Anatomy",
    "status": "available"
  },
  {
    "id": "2.1",
    "moduleId": "02",
    "order": 1,
    "title": "Code Editor",
    "status": "placeholder"
  },
  {
    "id": "2.2",
    "moduleId": "02",
    "order": 2,
    "title": "Project Structure",
    "status": "placeholder"
  },
  {
    "id": "2.3",
    "moduleId": "02",
    "order": 3,
    "title": "Local Preview",
    "status": "placeholder"
  },
  {
    "id": "2.4",
    "moduleId": "02",
    "order": 4,
    "title": "AI Coding Assistant",
    "status": "placeholder"
  },
  {
    "id": "2.5",
    "moduleId": "02",
    "order": 5,
    "title": "Development Workflow",
    "status": "placeholder"
  },
  {
    "id": "3.1",
    "moduleId": "03",
    "order": 1,
    "title": "Portfolio Planning",
    "status": "placeholder"
  },
  {
    "id": "3.2",
    "moduleId": "03",
    "order": 2,
    "title": "Landing Page Anatomy",
    "status": "placeholder"
  },
  {
    "id": "3.3",
    "moduleId": "03",
    "order": 3,
    "title": "UI Design Fundamentals",
    "status": "placeholder"
  },
  {
    "id": "3.4",
    "moduleId": "03",
    "order": 4,
    "title": "Prompting Fundamentals",
    "status": "placeholder"
  },
  {
    "id": "3.5",
    "moduleId": "03",
    "order": 5,
    "title": "AI-Assisted Implementation",
    "status": "placeholder"
  },
  {
    "id": "3.6",
    "moduleId": "03",
    "order": 6,
    "title": "Iteration & Review",
    "status": "placeholder"
  },
  {
    "id": "4.1",
    "moduleId": "04",
    "order": 1,
    "title": "Code Navigation",
    "status": "placeholder"
  },
  {
    "id": "4.2",
    "moduleId": "04",
    "order": 2,
    "title": "Content Editing",
    "status": "placeholder"
  },
  {
    "id": "4.3",
    "moduleId": "04",
    "order": 3,
    "title": "Image Management",
    "status": "placeholder"
  },
  {
    "id": "4.4",
    "moduleId": "04",
    "order": 4,
    "title": "CSS Customization",
    "status": "placeholder"
  },
  {
    "id": "4.5",
    "moduleId": "04",
    "order": 5,
    "title": "Links & Navigation",
    "status": "placeholder"
  },
  {
    "id": "4.6",
    "moduleId": "04",
    "order": 6,
    "title": "Basic Troubleshooting",
    "status": "placeholder"
  },
  {
    "id": "5.1",
    "moduleId": "05",
    "order": 1,
    "title": "Website Testing",
    "status": "placeholder"
  },
  {
    "id": "5.2",
    "moduleId": "05",
    "order": 2,
    "title": "Git & GitHub Basics",
    "status": "placeholder"
  },
  {
    "id": "5.3",
    "moduleId": "05",
    "order": 3,
    "title": "Website Deployment",
    "status": "placeholder"
  },
  {
    "id": "5.4",
    "moduleId": "05",
    "order": 4,
    "title": "Website Updates",
    "status": "placeholder"
  },
  {
    "id": "5.5",
    "moduleId": "05",
    "order": 5,
    "title": "Final Project Handover",
    "status": "placeholder"
  }
];
export const unitPath = (unit: Unit) => '/learn/' + unit.moduleId + '/' + unit.id;
export function validateCurriculum() {
 if (modules.length !== 5 || units.length !== 27 || new Set(units.map(u=>u.id)).size !== 27) throw new Error('Invalid curriculum inventory');
 for (const m of modules) for (const id of m.unitIds) {
 const u = units.find(u=>u.id===id);
 if (!u || u.moduleId!==m.id || !u.title) throw new Error('Invalid unit reference: '+id);
 }
}
validateCurriculum();
