import {readFile} from 'node:fs/promises';
import path from 'node:path';
import Link from 'next/link';
import {redirect} from 'next/navigation';
import {serverClient} from '@/lib/supabase/server';
import TeacherInstructions from '@/components/teacher-instructions';

export const dynamic = 'force-dynamic';

export default async function Aula() {
  const client = await serverClient();
  if (!client) return <main className="mx-auto max-w-xl p-8"><p>O acesso ainda não está configurado.</p><Link href="/" className="underline">Voltar ao início</Link></main>;
  const {data: {user}, error} = await client.auth.getUser();
  if (error || !user) redirect('/entrar');
  const instructions = await readFile(path.join(process.cwd(), 'public/institucional/instrucoes-professor-v1.1.txt'), 'utf8');

  return <main className="mx-auto max-w-3xl px-5 py-8"><Link href="/dashboard" className="inline-flex min-h-11 items-center font-bold text-emerald-700">← Voltar ao painel</Link><header className="mt-6"><p className="text-xs font-bold uppercase tracking-widest text-emerald-700">Sua jornada</p><h1 className="mt-3 text-3xl font-bold sm:text-4xl">Comece sua aula</h1><p className="mt-4 leading-7 text-slate-600">Leia todas as instruções antes de clicar nos botões. Seu professor particular estará no ChatGPT <strong>Grátis</strong>, conforme os limites de uso disponíveis.</p></header><ol className="mt-8 space-y-4">
    <li className="rounded-2xl border border-emerald-100 bg-white p-6"><h2 className="text-lg font-bold">01 · Abra o ChatGPT</h2><p className="mt-2 text-slate-600">Entre na sua conta e abra a página de projetos.</p><a href="https://chatgpt.com/projects" target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-12 items-center rounded-full bg-emerald-600 px-6 font-bold text-white">Abrir projetos ↗</a></li>
    <li className="rounded-2xl border border-emerald-100 bg-white p-6"><h2 className="text-lg font-bold">02 · Crie o projeto English Academy</h2><p className="mt-2 text-slate-600">No ChatGPT, clique em + Criar, digite English Academy e confirme. Se já criou seu projeto, use o existente.</p></li>
    <li className="rounded-2xl border border-emerald-100 bg-white p-6"><h2 className="text-lg font-bold">03 · Crie um novo chat no projeto</h2><p className="mt-2 text-slate-600">Abra o menu de três pontinhos do projeto e escolha Novo chat. A aparência pode variar.</p></li>
    <li className="rounded-2xl border border-emerald-100 bg-white p-6"><h2 className="text-lg font-bold">04 · Copie as instruções abaixo</h2><p className="mt-2 text-slate-600">Elas explicam a metodologia ao seu professor.</p><TeacherInstructions instructions={instructions}/></li>
    <li className="rounded-2xl border border-emerald-100 bg-white p-6"><h2 className="text-lg font-bold">05 · Cole e comece a estudar</h2><p className="mt-2 text-slate-600">Volte ao novo chat, cole as instruções e envie. Seu professor dará as boas-vindas e perguntará seu objetivo.</p></li>
  </ol><p className="mt-6 rounded-2xl border border-emerald-100 bg-white p-6 leading-7 text-slate-600">Anúncios podem aparecer durante a conversa por texto no ChatGPT. Você é livre para clicar e conhecer outras opções, mas nossas aulas acontecem integralmente nesta conversa.</p></main>;
}
