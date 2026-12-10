import Link from 'next/link';
import {redirect} from 'next/navigation';
import {serverClient} from '@/lib/supabase/server';
import {signOut} from './actions';

export const dynamic = 'force-dynamic';

export default async function Dashboard() {
  const client = await serverClient();
  if (!client) return <main className="mx-auto max-w-xl p-8"><h1 className="text-2xl font-bold">Seu painel está sendo preparado</h1><p className="mt-4">A conexão de acesso ainda precisa ser configurada.</p><Link className="mt-4 inline-block underline" href="/">Voltar ao início</Link></main>;

  const {data: {user}, error} = await client.auth.getUser();
  if (error || !user) redirect('/entrar');

  const {error: profileError} = await client.from('students').upsert({id: user.id, display_name: 'Estudante'}, {onConflict: 'id', ignoreDuplicates: true});
  const [lessons, rooms, achievements] = await Promise.all([
    client.from('lessons').select('id', {count: 'exact', head: true}).eq('student_id', user.id),
    client.from('rooms').select('id', {count: 'exact', head: true}),
    client.from('student_achievements').select('achievement_id', {count: 'exact', head: true}).eq('student_id', user.id),
  ]);
  const cards = [
    {title: 'Aulas', result: lessons, description: 'O registro de aulas está em preparação.'},
    {title: 'Salas privadas', result: rooms, description: 'A criação de salas estará disponível em breve.'},
    {title: 'Conquistas', result: achievements, description: 'As conquistas estarão disponíveis em breve.'},
  ];

  return <main className="mx-auto max-w-6xl px-5 py-7">
    <header className="flex flex-wrap items-center justify-between gap-4"><Link href="/" className="text-xl font-extrabold">✳ English<span className="text-emerald-600">Academy</span></Link><form action={signOut}><button className="min-h-11 rounded-full border border-slate-300 px-5 text-sm font-bold">Sair</button></form></header>
    <section className="mt-12 rounded-3xl bg-emerald-950 p-7 text-white sm:p-12"><p className="text-xs font-bold uppercase tracking-widest text-emerald-300">Seu espaço de aprendizado</p><h1 className="mt-4 text-3xl font-bold sm:text-5xl">Sua jornada começa aqui.</h1><p className="mt-4 max-w-xl leading-7 text-emerald-100">Bem-vindo! Seu professor particular está no ChatGPT. Aqui você poderá acompanhar sua evolução e aprender com seus amigos.</p><Link href="/dashboard/aula" className="mt-7 inline-flex min-h-12 items-center rounded-full bg-emerald-400 px-6 font-bold text-emerald-950">Começar uma aula →</Link></section>
    {profileError && <p role="status" className="mt-5 rounded-xl bg-amber-50 p-4 text-sm text-amber-900">Não foi possível preparar seu perfil. Tente novamente mais tarde.</p>}
    <section className="mt-10"><h2 className="text-2xl font-bold">Seu painel</h2><p className="mt-2 text-slate-600">Acompanhe suas próximas conquistas em um só lugar.</p><div className="mt-6 grid gap-4 sm:grid-cols-3">{cards.map(({title, result, description}) => <article key={title} className="rounded-2xl border border-emerald-100 bg-white p-6"><h3 className="font-bold">{title}</h3><p className="mt-3 text-2xl font-bold text-emerald-700">{result.error || result.count === null ? 'Indisponível' : result.count}</p><p className="mt-3 text-sm leading-6 text-slate-600">{result.error || result.count === null ? 'Não foi possível carregar os dados. Tente novamente mais tarde.' : description}</p></article>)}</div></section>
  </main>;
}
