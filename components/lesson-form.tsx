'use client';

import {useActionState, useEffect, useRef} from 'react';
import {registerLesson, type LessonState} from '@/app/dashboard/aulas/actions';

const initialState: LessonState = {message: '', success: false};

export default function LessonForm() {
  const [state, action, pending] = useActionState(registerLesson, initialState);
  const form = useRef<HTMLFormElement>(null);
  useEffect(() => {if (state.success) form.current?.reset();}, [state]);
  return <form ref={form} action={action} className="mt-5 grid gap-4">
    <label className="text-sm font-semibold">Data da aula<input type="date" name="date" required className="mt-2 block min-h-12 w-full min-w-0 rounded-xl border border-slate-300 bg-white px-3" /></label>
    <label className="text-sm font-semibold">Duração em minutos <span className="font-normal text-slate-600">(opcional)</span><input type="number" name="duration" min="1" max="1440" inputMode="numeric" className="mt-2 block min-h-12 w-full rounded-xl border border-slate-300 bg-white px-3" /></label>
    <label className="text-sm font-semibold">O que você praticou?<textarea name="summary" required maxLength={2000} rows={4} placeholder="Conte o que estudou, o que aprendeu ou o que quer revisar." className="mt-2 block w-full rounded-xl border border-slate-300 bg-white p-3 font-normal" /></label>
    <button disabled={pending} className="min-h-12 w-full rounded-full bg-emerald-600 px-6 font-bold text-white disabled:opacity-60 sm:w-fit">{pending ? 'Registrando…' : 'Registrar aula'}</button>
    {state.message && <p role="status" className={state.success ? 'text-sm text-emerald-800' : 'text-sm text-red-700'}>{state.message}</p>}
  </form>;
}
