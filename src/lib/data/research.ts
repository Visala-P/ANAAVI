export interface Researcher {
  name: string;
  role: string;
  focus: string;
}

export const RESEARCHERS: Researcher[] = [
  {
    name: "Aarav Mehta",
    role: "Lead Researcher",
    focus: "Multimodal signal fusion & session state design",
  },
  {
    name: "Priya Nair",
    role: "Clinical Advisor",
    focus: "Developmental therapy protocols & phase design",
  },
  {
    name: "Devika Rao",
    role: "ML Engineer",
    focus: "On-device inference & perception pipeline",
  },
  {
    name: "Kabir Shah",
    role: "UX Researcher",
    focus: "Caregiver and clinician dashboard workflows",
  },
  {
    name: "Ishaan Verma",
    role: "Systems Engineer",
    focus: "Privacy architecture & local-first infrastructure",
  },
  {
    name: "Meera Iyer",
    role: "Field Researcher",
    focus: "School and clinic site studies across 12 institutions",
  },
];

export interface GalleryItem {
  title: string;
  caption: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  { title: "Field visit", caption: "Observing session structure at a partner clinic." },
  { title: "Prototype v2", caption: "Early interface tested with clinicians." },
  { title: "Working session", caption: "Reviewing perception-layer accuracy." },
  { title: "Workshop", caption: "Co-design session with parents & therapists." },
  { title: "Lab setup", caption: "Gaze and gesture tracking calibration." },
  { title: "Presentation", caption: "IEEE YESIST26 finalist showcase." },
];
