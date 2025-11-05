"use client";

import { sections } from "@/data/sections";
import { useLessons, useSection, useSidebar } from "@/hooks";
import { Header, Sidebar } from "@/components/layout";
import { LessonCard, SectionHeader } from "@/components/lessons";
import { Footer } from "@/components/ui";

export default function Home() {
  const { activeSection, changeSection } = useSection();
  const { completedLessons, toggleLesson } = useLessons();
  const { isSidebarOpen, toggleSidebar, closeSidebar } = useSidebar();

  const currentSection = sections[activeSection];

  const handleChangeSection = (sectionKey: typeof activeSection) => {
    changeSection(sectionKey);
    closeSidebar();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <Header
        completedCount={completedLessons.length}
        isSidebarOpen={isSidebarOpen}
        onToggleSidebar={toggleSidebar}
      />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8 lg:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          <Sidebar
            sections={sections}
            activeSection={activeSection}
            completedLessons={completedLessons}
            isOpen={isSidebarOpen}
            onClose={closeSidebar}
            changeSection={handleChangeSection}
          />

          <main className="lg:col-span-9">
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-slate-200/60 overflow-hidden">
              <SectionHeader section={currentSection} />

              <div className="p-6 sm:p-8 md:p-10 space-y-6">
                {currentSection.lessons.map((lesson, index) => (
                  <LessonCard
                    key={lesson.id}
                    lesson={lesson}
                    index={index}
                    isCompleted={completedLessons.includes(lesson.id)}
                    onToggleComplete={toggleLesson}
                  />
                ))}
              </div>
            </div>

            <Footer />
          </main>
        </div>
      </div>
    </div>
  );
}
