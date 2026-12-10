'use client';

import {useState} from 'react';

export default function TeacherInstructions({instructions}: {instructions: string}) {
  const [message, setMessage] = useState('');
  async function copy() {
    try {
      await navigator.clipboard.writeText(instructions);
      setMessage('Instruções copiadas. Cole no novo chat do projeto.');
    } catch {
      setMessage('Não foi possível copiar automaticamente. Selecione e copie o texto abaixo.');
    }
  }
  return <div className="mt-4"><button type="button" onClick={copy} className="min-h-12 rounded-full bg-emerald-600 px-6 font-bold text-white">Copiar instruções</button><p role="status" className="mt-3 text-sm text-emerald-800">{message}</p><label htmlFor="teacher-instructions" className="mt-4 block text-sm font-semibold">Instruções do professor — selecione e copie se precisar</label><textarea id="teacher-instructions" readOnly value={instructions} rows={8} className="mt-2 w-full rounded-xl border border-slate-300 p-3 text-sm leading-6" /></div>;
}
