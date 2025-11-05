"use client";

import { useState } from "react";
import { Code, Eye } from "lucide-react";
import { Modal } from "@/components/ui/Modal";

interface CodePreviewProps {
  code: string;
  title: string;
}

export const CodePreview = ({ code, title }: CodePreviewProps) => {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  // Função para determinar se o código pode ser renderizado como preview
  const canPreview = () => {
    // Verifica se é HTML (contém tags HTML)
    return code.includes("<") && code.includes(">");
  };

  // Função para preparar o código HTML para preview
  const preparePreviewHTML = () => {
    // Se o código já tem estrutura completa (<!DOCTYPE>, <html>, etc)
    if (code.includes("<!DOCTYPE") || code.includes("<html")) {
      return code;
    }

    // Se tem apenas body
    if (code.includes("<body")) {
      return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Preview</title>
  <style>
    body {
      font-family: system-ui, -apple-system, sans-serif;
      padding: 20px;
      line-height: 1.6;
    }
  </style>
</head>
${code}
</html>`;
    }

    // Caso contrário, é um snippet - envolve em estrutura HTML básica
    return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Preview</title>
  <style>
    body {
      font-family: system-ui, -apple-system, sans-serif;
      padding: 20px;
      line-height: 1.6;
    }
  </style>
</head>
<body>
${code}
</body>
</html>`;
  };

  if (!canPreview()) {
    return null;
  }

  return (
    <>
      <button
        onClick={() => setIsPreviewOpen(true)}
        className="mt-4 px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl font-medium shadow-lg shadow-emerald-200 hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center gap-2"
      >
        <Eye className="w-5 h-5" />
        Ver Resultado
      </button>

      <Modal
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        title={`Resultado: ${title}`}
      >
        <div className="p-6">
          {/* Info Box */}
          <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>💡 Dica:</strong> Este é o resultado visual do código HTML
              acima. É assim que o navegador renderiza o código!
            </p>
          </div>

          {/* Preview Frame */}
          <div className="border-4 border-slate-200 rounded-xl overflow-hidden shadow-inner bg-white">
            <div className="bg-slate-100 px-4 py-2 border-b border-slate-200 flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <span className="text-xs text-slate-600 ml-2">
                Preview do Navegador
              </span>
            </div>
            <iframe
              srcDoc={preparePreviewHTML()}
              className="w-full min-h-[400px] bg-white"
              title="Code Preview"
              sandbox="allow-same-origin"
            />
          </div>

          {/* Code Display */}
          <div className="mt-6">
            <h4 className="text-sm font-semibold text-slate-900 mb-3 flex items-center gap-2">
              <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-1.5 rounded-lg">
                <Code className="w-4 h-4 text-white" />
              </div>
              Código HTML
            </h4>
            <pre className="bg-gradient-to-br from-slate-900 to-slate-800 text-slate-100 p-4 rounded-xl overflow-x-auto text-sm leading-relaxed border border-slate-700">
              <code>{code}</code>
            </pre>
          </div>
        </div>
      </Modal>
    </>
  );
};
