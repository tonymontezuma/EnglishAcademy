import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { config } from './config';
export async function serverClient(){const c=config();if(!c)return null;const jar=await cookies();return createServerClient(c.url,c.key,{cookies:{getAll(){return jar.getAll()},setAll(values){try{values.forEach(({name,value,options})=>jar.set(name,value,options))}catch{ /* proxy refreshes cookies for server components */ }}}})}
