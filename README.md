# English Academy

Fundação do portal para acompanhamento do aprendizado individual no ChatGPT. O site institucional existente permanece em `public/institucional/` e o conteúdo original permanece na raiz para o GitHub Pages.

## Execução

Requisitos: Node.js 20.9+ e npm. Execute `npm ci`, copie `.env.example` para `.env.local` e configure a URL e chave publicável de um projeto Supabase dedicado. Cadastre a URL `/auth/callback` nas URLs de redirecionamento do Supabase; para preview, use o domínio da prévia autorizado. Execute `npm run dev` e abra `http://localhost:3000`. `npm run build` valida a compilação.

O cadastro usa e-mail e senha. Se a confirmação de e-mail estiver ativa, o usuário deve confirmar antes de entrar. Sem configuração do Supabase, o site institucional permanece acessível e o formulário informa que o acesso não está configurado. Não inclua chaves secretas ou de serviço na aplicação.

A migração em `supabase/migrations` foi aplicada ao projeto Supabase dedicado de desenvolvimento; não execute contra outro projeto sem confirmar o ambiente. Salas, convites, pontuação e conquistas ainda não possuem fluxos de usuário. Ver [arquitetura](docs/arquitetura.md).
