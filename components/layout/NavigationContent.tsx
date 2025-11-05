import { BookOpen, ChevronRight } from "lucide-react";
import { NavigationContentProps, SectionKey } from "@/types";

export const NavigationContent = ({
  sections,
  activeSection,
  completedLessons,
  changeSection,
}: NavigationContentProps) => {
  return (
    <>
      <h2 className="text-lg md:text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
        <BookOpen className="w-5 h-5 text-indigo-600" />
        Conteúdo do Curso
      </h2>
      <div className="space-y-3">
        {(
          Object.entries(sections) as [
            SectionKey,
            (typeof sections)[SectionKey],
          ][]
        ).map(([key, section]) => {
          const Icon = section.icon;
          const sectionLessons = section.lessons.map((l) => l.id);
          const completedInSection = sectionLessons.filter((id) =>
            completedLessons.includes(id),
          ).length;
          const totalInSection = sectionLessons.length;
          const progress = (completedInSection / totalInSection) * 100;

          return (
            <button
              key={key}
              onClick={() => changeSection(key)}
              className={`w-full group transition-all duration-300 ${
                activeSection === key ? "scale-105" : "hover:scale-102"
              }`}
            >
              <div
                className={`flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-300 ${
                  activeSection === key
                    ? "bg-gradient-to-r from-indigo-500 to-purple-600 shadow-lg shadow-indigo-200 text-white"
                    : "bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200"
                }`}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                <div className="flex-1 text-left">
                  <div className="font-medium text-sm">{section.title}</div>
                  <div className="text-xs mt-1 opacity-80">
                    {completedInSection}/{totalInSection} completas
                  </div>
                </div>
                {activeSection === key && (
                  <ChevronRight className="w-4 h-4 animate-pulse" />
                )}
              </div>
              {/* Progress Bar */}
              <div className="mt-2 mx-4">
                <div className="h-1.5 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-green-400 to-emerald-500 transition-all duration-500 ease-out"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </>
  );
};
