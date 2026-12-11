'use client';

import { useState } from 'react';

export default function BotaoCopiarCitacao({ texto }: { texto: string }) {
  const [copiado, setCopiado] = useState(false);

  async function handleCopiar() {
    try {
      await navigator.clipboard.writeText(texto);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2500);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = texto;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2500);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopiar}
      className="px-3.5 py-1.5 rounded-lg border border-primary text-primary hover:bg-primary hover:text-white transition text-xs font-medium shrink-0 cursor-pointer"
    >
      {copiado ? 'Citação copiada!' : 'Copiar citação'}
    </button>
  );
}
