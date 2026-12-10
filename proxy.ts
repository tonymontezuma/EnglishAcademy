import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';
import { config as supabaseConfig } from './lib/supabase/config';
export async function proxy(request:NextRequest){const c=supabaseConfig();if(!c)return NextResponse.next();let response=NextResponse.next({request});const client=createServerClient(c.url,c.key,{cookies:{getAll(){return request.cookies.getAll()},setAll(values){values.forEach(({name,value})=>request.cookies.set(name,value));response=NextResponse.next({request});values.forEach(({name,value,options})=>response.cookies.set(name,value,options))}}});await client.auth.getClaims();return response}
export const config={matcher:['/dashboard/:path*','/entrar','/cadastro','/recuperar-senha','/redefinir-senha','/auth/:path*']};
