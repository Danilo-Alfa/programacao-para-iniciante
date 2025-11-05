import { useState } from "react";
import { SectionKey } from "@/types";

export const useSection = (initialSection: SectionKey = "intro") => {
  const [activeSection, setActiveSection] =
    useState<SectionKey>(initialSection);

  const changeSection = (sectionKey: SectionKey) => {
    setActiveSection(sectionKey);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return {
    activeSection,
    changeSection,
  };
};
