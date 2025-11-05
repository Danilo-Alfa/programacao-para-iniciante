import { Code, Menu, X } from "lucide-react";
import { HeaderProps } from "@/types";

export const Header = ({
  completedCount,
  isSidebarOpen,
  onToggleSidebar,
}: HeaderProps) => {
  return (
    <header className="bg-white/80 backdrop-blur-lg border-b border-slate-200/60 sticky top-0 z-50 shadow-sm">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <div className="flex items-center gap-3 md:gap-4">
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-2 md:p-2.5 rounded-xl shadow-lg">
              <Code className="w-6 h-6 md:w-7 md:h-7 text-white" />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Aprenda a Programar
              </h1>
              <p className="text-xs md:text-sm text-slate-500 hidden sm:block">
                Sua jornada no desenvolvimento web
              </p>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={onToggleSidebar}
            className="lg:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors"
            aria-label={isSidebarOpen ? "Fechar menu" : "Abrir menu"}
          >
            {isSidebarOpen ? (
              <X className="w-6 h-6 text-slate-700" />
            ) : (
              <Menu className="w-6 h-6 text-slate-700" />
            )}
          </button>

          {/* Desktop Progress Counter */}
          <div className="hidden lg:flex items-center gap-3 bg-indigo-50 px-5 py-2.5 rounded-full border border-indigo-100">
            <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse" />
            <span className="text-sm font-medium text-indigo-700">
              {completedCount} lições concluídas
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};
