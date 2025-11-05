import { Section } from "@/types";

interface SectionHeaderProps {
  section: Section;
}

// Mapeamento de gradientes para garantir que o Tailwind os inclua no build
const gradientMap: Record<string, string> = {
  "from-blue-600 to-blue-700": "bg-gradient-to-r from-blue-600 to-blue-700",
  "from-indigo-600 to-indigo-700":
    "bg-gradient-to-r from-indigo-600 to-indigo-700",
  "from-purple-600 to-purple-700":
    "bg-gradient-to-r from-purple-600 to-purple-700",
  "from-emerald-600 to-emerald-700":
    "bg-gradient-to-r from-emerald-600 to-emerald-700",
};

export const SectionHeader = ({ section }: SectionHeaderProps) => {
  const Icon = section.icon;
  const gradientClass =
    gradientMap[section.color] || `bg-gradient-to-r ${section.color}`;

  return (
    <div className={`${gradientClass} px-6 sm:px-8 md:px-10 py-8 md:py-10`}>
      <div className="flex items-center gap-4">
        <div className="bg-white/20 backdrop-blur-sm p-3 rounded-xl">
          <Icon className="w-8 h-8 md:w-10 md:h-10 text-white" />
        </div>
        <div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-1">
            {section.title}
          </h2>
          <p className="text-white/80 text-sm md:text-base">
            {section.lessons.length} lições disponíveis
          </p>
        </div>
      </div>
    </div>
  );
};
