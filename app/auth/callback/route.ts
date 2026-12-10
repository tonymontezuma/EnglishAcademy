import { NextResponse, type NextRequest } from 'next/server';
import { serverClient } from '@/lib/supabase/server';
export async function GET(request:NextRequest){const code=request.nextUrl.searchParams.get('code');const supabase=await serverClient();if(code&&supabase){const {error}=await supabase.auth.exchangeCodeForSession(code);if(!error){const destination=request.nextUrl.searchParams.get('next')==='redefinir-senha'?'/redefinir-senha':'/dashboard';return NextResponse.redirect(new URL(destination,request.url))}}return NextResponse.redirect(new URL('/entrar?confirmacao=erro',request.url))}
