import { Check, Code } from "lucide-react";
import { LessonCardProps } from "@/types";
import { CodePreview } from "./CodePreview";

export const LessonCard = ({
  lesson,
  index,
  isCompleted,
  onToggleComplete,
}: LessonCardProps) => {
  return (
    <div className="border-2 border-slate-200 rounded-2xl overflow-hidden hover:border-indigo-300 hover:shadow-lg transition-all duration-300 bg-white">
      <div
        className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-5 md:p-6 bg-gradient-to-r from-slate-50 to-slate-100/50 cursor-pointer gap-4"
        onClick={() => onToggleComplete(lesson.id)}
      >
        <div className="flex items-center gap-4 flex-1">
          <div
            className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
              isCompleted
                ? "bg-gradient-to-br from-green-400 to-emerald-500 shadow-lg shadow-green-200"
                : "bg-gradient-to-br from-slate-200 to-slate-300"
            }`}
          >
            {isCompleted ? (
              <Check className="w-5 h-5 md:w-6 md:h-6 text-white" />
            ) : (
              <span className="text-base md:text-lg font-bold text-slate-600">
                {index + 1}
              </span>
            )}
          </div>
          <h3 className="text-lg md:text-xl font-semibold text-slate-900">
            {lesson.title}
          </h3>
        </div>
        <button
          className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 whitespace-nowrap ${
            isCompleted
              ? "bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg shadow-green-200 hover:shadow-xl"
              : "bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-200 hover:shadow-xl hover:scale-105"
          }`}
        >
          {isCompleted ? "✓ Concluído" : "Marcar como lido"}
        </button>
      </div>

      <div className="px-6 py-6 md:px-8 md:py-8 space-y-6">
        <div className="prose prose-slate max-w-none">
          <div className="text-slate-700 leading-relaxed whitespace-pre-line text-base md:text-lg">
            {lesson.content}
          </div>
        </div>

        {lesson.example && (
          <div className="mt-6 md:mt-8">
            <h4 className="text-sm md:text-base font-semibold text-slate-900 mb-3 flex items-center gap-2">
              <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-1.5 rounded-lg">
                <Code className="w-4 h-4 text-white" />
              </div>
              Exemplo de Código
            </h4>
            <div className="relative">
              <pre className="bg-gradient-to-br from-slate-900 to-slate-800 text-slate-100 p-5 md:p-6 rounded-xl overflow-x-auto text-sm md:text-base leading-relaxed border border-slate-700 shadow-2xl">
                <code>{lesson.example}</code>
              </pre>
              <div className="absolute top-3 right-3 flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
            </div>
            <CodePreview code={lesson.example} title={lesson.title} />
          </div>
        )}
      </div>
    </div>
  );
};
