'use server';
import {redirect} from 'next/navigation';
import {serverClient} from '@/lib/supabase/server';
export async function signOut(){const client=await serverClient();if(client)await client.auth.signOut();redirect('/')}
