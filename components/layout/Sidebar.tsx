import { SidebarProps } from "@/types";
import { NavigationContent } from "./NavigationContent";

export const Sidebar = ({
  sections,
  activeSection,
  completedLessons,
  isOpen,
  onClose,
  changeSection,
}: SidebarProps) => {
  return (
    <>
      {/* Mobile Sidebar */}
      <aside
        className={`${
          isOpen ? "fixed" : "hidden"
        } lg:hidden inset-0 z-40 bg-black/50 backdrop-blur-sm`}
        onClick={onClose}
      >
        <nav
          className="bg-white w-80 h-full overflow-y-auto p-6 shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <NavigationContent
            sections={sections}
            activeSection={activeSection}
            completedLessons={completedLessons}
            changeSection={changeSection}
          />
        </nav>
      </aside>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:block lg:col-span-3">
        <nav className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-slate-200/60 p-6 sticky top-24">
          <NavigationContent
            sections={sections}
            activeSection={activeSection}
            completedLessons={completedLessons}
            changeSection={changeSection}
          />
        </nav>
      </aside>
    </>
  );
};
