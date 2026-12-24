export type SkillCategoryKey =
  | "webdev"
  | "database"
  | "office"
  | "content"
  | "softskills";

export interface SkillCategory {
  key: SkillCategoryKey;
  title: string;
  subtitle: string;
  items: {
    name: string;
    note?: string;
  }[];
}

export interface ProjectGalleryItem {
  src: string;
  label: string;
  alt: string;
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
  gallery?: ProjectGalleryItem[];
  demoUrl?: string;
  repoUrl?: string;
}

export interface EducationItem {
  institution: string;
  program: string;
  degree: string;
  gpa: string;
  period: string;
  location: string;
  statusNote: string;
  focusAreas: string[];
}

export interface CertificationItem {
  id: string;
  issuer: string;
  badge: string;
  title: string;
  description: string;
}

export type ExperienceCategory = "Magang" | "Organisasi" | "Kepanitiaan" | "Internship" | "Organization" | "Committee";

export interface ExperienceItem {
  id: string;
  category: ExperienceCategory;
  role: string;
  company: string;
  period?: string;
  location?: string;
  description: string;
  responsibilities: string[];
}

export interface ContactChannel {
  id: "email" | "whatsapp" | "location";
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
    brandName: string;
    initials?: string;
    greeting: string;
    role: string;
    heroDescription: string;
    profileImage: string;
    profileImageAlt: string;
    aboutImage: string;
    aboutImageAlt: string;
    educationLabel: string;
    educationBadge: string;
    quickContactLabel: string;
    contactCta: string;
    portfolioCta: string;
    emailUrl: string;
    whatsappUrl: string;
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
  sections: {
    portfolio: {
      eyebrow: string;
      title: string;
      description: string;
      detailButton: string;
      modalPurposeTitle: string;
      modalFeaturesTitle: string;
      modalTechTitle: string;
      modalNoDemo: string;
      modalDemoButton: string;
      modalRepoButton: string;
      modalCloseButton: string;
    };
    education: {
      eyebrow: string;
      title: string;
      description: string;
      programPrefix: string;
    };
    experience: {
      eyebrow: string;
      title: string;
      description: string;
    };
    skills: {
      eyebrow: string;
      title: string;
      description: string;
    };
    contact: {
      eyebrow: string;
      title: string;
      description: string;
      formTitle: string;
      formSubtitle: string;
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      submitButton: string;
      submittedMessage: string;
      mailSubjectPrefix: string;
    };
  };
  skills: SkillCategory[];
  projects: ProjectItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
  experience: ExperienceItem[];
  contacts: ContactChannel[];
  navigation: NavItem[];
}
