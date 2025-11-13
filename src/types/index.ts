// Common types for the portfolio application

export interface NavigationItem {
  name: string;
  id: string;
}

export interface SocialLink {
  icon: React.ReactNode;
  href: string;
  label: string;
  color: string;
}

export interface Project {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  image: string;
  demoLink?: string;
  githubLink?: string;
}

export interface Experience {
  title: string;
  company: string;
  duration: string;
  delay: number;
}

export interface TechCategory {
  category: string;
  icon: string;
  technologies: Technology[];
}

export interface Technology {
  name: string;
  icon?: string;
  proficiency?: number;
}

export interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  message: string;
}

export interface ContactFormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  message?: string;
  network?: string;
}

export interface ScrollPosition {
  x: number;
  y: number;
}

export interface MousePosition {
  x: number;
  y: number;
}

export interface CanvasSymbol {
  x: number;
  y: number;
  originalX: number;
  originalY: number;
  opacity: number;
  speedY: number;
  speedX: number;
  life: number;
  createdAt: number;
  size: number;
  rotationSpeed: number;
  rotation: number;
  pulsePhase: number;
  mouseOffset: { x: number; y: number };
}

// Animation variants
export interface AnimationVariants {
  hidden: {
    opacity?: number;
    y?: number;
    x?: number;
    scale?: number;
  };
  visible: {
    opacity?: number;
    y?: number;
    x?: number;
    scale?: number;
    transition?: {
      type?: string;
      damping?: number;
      stiffness?: number;
      duration?: number;
      staggerChildren?: number;
      delayChildren?: number;
    };
  };
}
