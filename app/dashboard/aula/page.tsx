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
    <li className="rounded-2xl border border-emerald-100 bg-white p-6"><h2 className="text-lg font-bold">01 · Como você quer acessar o ChatGPT?</h2><div className="mt-4 grid gap-3 sm:grid-cols-3"><details className="rounded-xl border border-emerald-100 bg-emerald-50 p-4"><summary className="cursor-pointer font-bold">Já tenho o aplicativo</summary><p className="mt-2 text-slate-600">Copie as instruções no passo 02 e abra o aplicativo no celular. Se já estiver conectado, não precisa entrar pelo navegador.</p></details><details className="rounded-xl border border-emerald-100 bg-emerald-50 p-4"><summary className="cursor-pointer font-bold">Prefiro baixar o aplicativo</summary><p className="mt-2 text-slate-600">Baixe o aplicativo oficial, entre ou crie sua conta ChatGPT <strong>Grátis</strong> e volte a esta página.</p><div className="mt-3 flex flex-wrap gap-2"><a className="inline-flex min-h-11 items-center rounded-lg border border-emerald-600 px-3 text-sm font-bold text-emerald-700" href="https://play.google.com/store/apps/details?id=com.openai.chatgpt" target="_blank" rel="noopener noreferrer">Android · Google Play ↗</a><a className="inline-flex min-h-11 items-center rounded-lg border border-emerald-600 px-3 text-sm font-bold text-emerald-700" href="https://apps.apple.com/app/chatgpt/id6448311069" target="_blank" rel="noopener noreferrer">iOS · App Store ↗</a></div></details><details className="rounded-xl border border-emerald-100 bg-emerald-50 p-4"><summary className="cursor-pointer font-bold">Prefiro o navegador</summary><p className="mt-2 text-slate-600">Copie as instruções no passo 02 e use o botão Abrir projetos no passo 03. Entre ou crie sua conta se necessário.</p></details></div></li>
    <li id="copiar-instrucoes" className="rounded-2xl border border-emerald-100 bg-white p-6"><h2 className="text-lg font-bold">02 · Copie as instruções</h2><p className="mt-2 text-slate-600">Elas estarão prontas para colar no novo chat.</p><TeacherInstructions instructions={instructions}/></li>
    <li className="rounded-2xl border border-emerald-100 bg-white p-6"><h2 className="text-lg font-bold">03 · Abra o ChatGPT e crie seu projeto</h2><p className="mt-2 text-slate-600">No aplicativo, procure Projetos no menu. No navegador, use o botão abaixo. Em Projetos, toque em + e crie English Academy.</p><a href="https://chatgpt.com/projects" target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-12 items-center rounded-full bg-emerald-600 px-6 font-bold text-white">Abrir projetos no navegador ↗</a></li>
    <li className="rounded-2xl border border-emerald-100 bg-white p-6"><h2 className="text-lg font-bold">04 · Crie um chat e comece a estudar</h2><p className="mt-2 text-slate-600">No projeto English Academy, inicie um novo chat. Cole as instruções e envie. Seu professor dará as boas-vindas e perguntará seu objetivo.</p></li>
  </ol><p className="mt-6 rounded-2xl border border-emerald-100 bg-white p-6 leading-7 text-slate-600">Anúncios podem aparecer durante a conversa por texto no ChatGPT. Você é livre para clicar e conhecer outras opções, mas nossas aulas acontecem integralmente nesta conversa.</p></main>;
}
