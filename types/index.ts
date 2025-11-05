import { LucideIcon } from "lucide-react";

export interface Lesson {
  id: string;
  title: string;
  content: string;
  example: string | null;
}

export interface Section {
  title: string;
  icon: LucideIcon;
  color: string;
  lessons: Lesson[];
}

export type SectionKey = "intro" | "html" | "css" | "practice";

export type Sections = Record<SectionKey, Section>;

export interface NavigationContentProps {
  sections: Sections;
  activeSection: SectionKey;
  completedLessons: string[];
  changeSection: (sectionKey: SectionKey) => void;
}

export interface LessonCardProps {
  lesson: Lesson;
  index: number;
  isCompleted: boolean;
  onToggleComplete: (lessonId: string) => void;
}

export interface HeaderProps {
  completedCount: number;
  isSidebarOpen: boolean;
  onToggleSidebar: () => void;
}

export interface SidebarProps {
  sections: Sections;
  activeSection: SectionKey;
  completedLessons: string[];
  isOpen: boolean;
  onClose: () => void;
  changeSection: (sectionKey: SectionKey) => void;
}
