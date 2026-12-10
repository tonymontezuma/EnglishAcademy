'use server';

import {revalidatePath} from 'next/cache';
import {serverClient} from '@/lib/supabase/server';

export type LessonState = {message: string; success: boolean};

export async function registerLesson(_previous: LessonState, formData: FormData): Promise<LessonState> {
  const client = await serverClient();
  if (!client) return {success: false, message: 'O acesso ainda não está configurado.'};
  const {data: {user}, error: authError} = await client.auth.getUser();
  if (authError || !user) return {success: false, message: 'Sua sessão expirou. Entre novamente para registrar a aula.'};

  const date = String(formData.get('date') ?? '');
  const durationText = String(formData.get('duration') ?? '').trim();
  const summary = String(formData.get('summary') ?? '').trim();
  const dateValue = new Date(`${date}T12:00:00.000Z`);
  const today = new Date().toISOString().slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(dateValue.getTime()) || dateValue.toISOString().slice(0, 10) !== date || date > today) return {success: false, message: 'Informe uma data válida que não esteja no futuro.'};
  const duration = durationText === '' ? null : Number(durationText);
  if (duration !== null && (!Number.isInteger(duration) || duration < 1 || duration > 1440)) return {success: false, message: 'Informe uma duração entre 1 e 1440 minutos.'};
  if (!summary || summary.length > 2000) return {success: false, message: 'Descreva sua prática em até 2.000 caracteres.'};

  const {error} = await client.from('lessons').insert({student_id: user.id, completed_at: dateValue.toISOString(), duration_minutes: duration, summary});
  if (error) return {success: false, message: 'Não foi possível registrar a aula. Tente novamente.'};
  revalidatePath('/dashboard');
  return {success: true, message: 'Aula registrada! Seu progresso foi atualizado.'};
}
