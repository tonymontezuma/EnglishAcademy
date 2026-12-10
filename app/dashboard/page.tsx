import Link from 'next/link';
import {redirect} from 'next/navigation';
import {serverClient} from '@/lib/supabase/server';
import {signOut} from './actions';
import LessonForm from '@/components/lesson-form';

export const dynamic = 'force-dynamic';

export default async function Dashboard() {
  const client = await serverClient();
  if (!client) return <main className="mx-auto max-w-xl p-8"><h1 className="text-2xl font-bold">Seu painel está sendo preparado</h1><p className="mt-4">A conexão de acesso ainda precisa ser configurada.</p><Link className="mt-4 inline-block underline" href="/">Voltar ao início</Link></main>;

  const {data: {user}, error} = await client.auth.getUser();
  if (error || !user) redirect('/entrar');

  const {error: profileError} = await client.from('students').upsert({id: user.id, display_name: 'Estudante'}, {onConflict: 'id', ignoreDuplicates: true});
  const [lessons, rooms, achievements] = await Promise.all([
    client.from('lessons').select('id, completed_at, duration_minutes, summary', {count: 'exact'}).eq('student_id', user.id).order('completed_at', {ascending: false}).order('created_at', {ascending: false}).limit(10),
    client.from('rooms').select('id', {count: 'exact', head: true}),
    client.from('student_achievements').select('achievement_id', {count: 'exact', head: true}).eq('student_id', user.id),
  ]);
  const cards = [
    {title: 'Aulas registradas', result: lessons, description: 'Aulas que você registrou no portal.'},
    {title: 'Salas privadas', result: rooms, description: 'A criação de salas estará disponível em breve.'},
    {title: 'Conquistas', result: achievements, description: 'As conquistas estarão disponíveis em breve.'},
  ];

  return <main className="mx-auto max-w-6xl px-5 py-7">
    <header className="flex flex-wrap items-center justify-between gap-4"><Link href="/" className="text-xl font-extrabold">✳ English<span className="text-emerald-600">Academy</span></Link><form action={signOut}><button className="min-h-11 rounded-full border border-slate-300 px-5 text-sm font-bold">Sair</button></form></header>
    <section className="mt-12 rounded-3xl bg-emerald-950 p-7 text-white sm:p-12"><p className="text-xs font-bold uppercase tracking-widest text-emerald-300">Seu espaço de aprendizado</p><h1 className="mt-4 text-3xl font-bold sm:text-5xl">Sua jornada começa aqui.</h1><p className="mt-4 max-w-xl leading-7 text-emerald-100">Bem-vindo! Seu professor particular está no ChatGPT. Aqui você poderá acompanhar sua evolução e aprender com seus amigos.</p><Link href="/dashboard/aula" className="mt-7 inline-flex min-h-12 items-center rounded-full bg-emerald-400 px-6 font-bold text-emerald-950">Começar uma aula →</Link></section>
    {profileError && <p role="status" className="mt-5 rounded-xl bg-amber-50 p-4 text-sm text-amber-900">Não foi possível preparar seu perfil. Tente novamente mais tarde.</p>}
    <section className="mt-10"><h2 className="text-2xl font-bold">Seu painel</h2><p className="mt-2 text-slate-600">Acompanhe sua jornada em um só lugar.</p><div className="mt-6 grid gap-4 sm:grid-cols-3">{cards.map(({title, result, description}) => <article key={title} className="rounded-2xl border border-emerald-100 bg-white p-6"><h3 className="font-bold">{title}</h3><p className="mt-3 text-2xl font-bold text-emerald-700">{result.error || result.count === null ? 'Indisponível' : result.count}</p><p className="mt-3 text-sm leading-6 text-slate-600">{result.error || result.count === null ? 'Não foi possível carregar os dados. Tente novamente mais tarde.' : description}</p></article>)}</div></section>
    <section className="mt-10 grid gap-5 lg:grid-cols-2"><div className="rounded-2xl border border-emerald-100 bg-white p-6"><h2 className="text-xl font-bold">Registre sua aula</h2><p className="mt-2 text-sm leading-6 text-slate-600">Depois de estudar no ChatGPT, registre sua prática aqui. O registro é feito por você e não é importado automaticamente.</p><LessonForm /></div>
    <div className="rounded-2xl border border-emerald-100 bg-white p-6"><h2 className="text-xl font-bold">Seu histórico recente</h2><p className="mt-2 text-sm text-slate-600">Suas últimas 10 aulas registradas.</p>{lessons.error ? <p role="status" className="mt-5 text-sm text-red-700">Não foi possível carregar seu histórico.</p> : !lessons.data?.length ? <p className="mt-5 text-sm text-slate-600">Sua jornada começa com o primeiro registro.</p> : <ol className="mt-5 space-y-4">{lessons.data.map(lesson => <li key={lesson.id} className="rounded-xl bg-emerald-50 p-4"><p className="text-sm font-bold text-emerald-900">{new Intl.DateTimeFormat('pt-BR', {dateStyle: 'medium', timeZone: 'UTC'}).format(new Date(lesson.completed_at))}{lesson.duration_minutes ? ` · ${lesson.duration_minutes} min` : ''}</p><p className="mt-2 whitespace-pre-wrap break-words text-sm leading-6 text-slate-700">{lesson.summary}</p></li>)}</ol>}</div></section>
  </main>;
}
