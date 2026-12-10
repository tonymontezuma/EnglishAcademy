import { createBrowserClient } from '@supabase/ssr';
import { config } from './config';
export function browserClient(){const c=config();return c?createBrowserClient(c.url,c.key):null}
