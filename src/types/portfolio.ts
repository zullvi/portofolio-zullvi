export type SkillCategoryKey =
  | "programming"
  | "framework"
  | "database"
  | "tools"
  | "general";

export interface SkillCategory {
  key: SkillCategoryKey;
  title: string;
  subtitle: string;
  items: {
    name: string;
    note?: string;
  }[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  shortDescription: string;
  purpose: string;
  fullDescription: string;
  technologies: string[];
  highlights: string[];
  image: string;
  imageAlt: string;
  demoUrl?: string;
  repoUrl?: string;
}

export interface CredentialPlaceholder {
  id: string;
  title: string;
  issuer: string;
  year: string;
  isPlaceholder?: boolean;
}

export interface EducationItem {
  institution: string;
  program: string;
  degree: string;
  period: string;
  location: string;
  statusNote: string;
  focusAreas: string[];
  certificates: CredentialPlaceholder[];
  trainings: CredentialPlaceholder[];
}

export type ExperienceCategory = "Magang" | "Kerja" | "Organisasi" | "Kepanitiaan";

export interface ExperienceItem {
  id: string;
  category: ExperienceCategory;
  role: string;
  company: string;
  period: string;
  location: string;
  description: string;
  responsibilities: string[];
  documentationUrl?: string;
  documentationNote?: string;
  isTemplate?: boolean;
}

export interface ContactChannel {
  id: "email" | "whatsapp" | "github" | "linkedin";
  label: string;
  value: string;
  href: string;
  helperText: string;
}

export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export interface PortfolioData {
  profile: {
    fullName: string;
    initials: string;
    greeting: string;
    role: string;
    availabilityLabel: string;
    heroDescription: string;
    profileImage: string;
    profileImageAlt: string;
    aboutImage: string;
    aboutImageAlt: string;
    educationBadge: string;
    cvUrl: string;
    cvFileName: string;
    emailUrl: string;
    githubUrl: string;
    linkedinUrl: string;
  };
  about: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    highlights: {
      key: "education" | "interest" | "project" | "goal";
      title: string;
      description: string;
    }[];
  };
  skills: SkillCategory[];
  projects: ProjectItem[];
  education: EducationItem[];
  experience: ExperienceItem[];
  contacts: ContactChannel[];
  navigation: NavItem[];
}
