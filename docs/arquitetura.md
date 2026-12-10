# Arquitetura e regras do MVP

## Objetivo
O ChatGPT é o professor individual. O portal organiza acesso, progresso e futura experiência social. O site institucional anterior é preservado como conteúdo estático em `public/institucional`, servido na raiz via rewrite; os arquivos originais na raiz permanecem disponíveis para o GitHub Pages.

## Componentes
Next.js App Router e TypeScript; Tailwind para as novas telas; Supabase Auth com cookies e `@supabase/ssr`. A sessão é renovada no proxy e a identidade é verificada no servidor pelo `getUser`. O banco armazena estudantes, aulas, salas privadas, associações, convites, eventos de XP e conquistas. A migração propõe RLS restritivo: cada aluno lê apenas os próprios dados e associações; criação de salas, convites e pontuação está bloqueada até existirem fluxos seguros.

## XP e competição
Cada aula tem no máximo um evento de XP individual (`xp_events.lesson_id` único). O mesmo evento pode ser associado a diferentes salas em `room_xp_events`, uma vez por sala, preservando a propriedade e a associação do estudante. Isso evita duplicar XP individual. A pontuação, elegibilidade, auditoria e período de competição ainda precisam ser definidos e implementados no servidor em uma transação idempotente. A elegibilidade para salas na data da aula deve ser definida antes da implementação; associação atual não é prova histórica. Não aceitar pontos enviados pelo cliente.

A classificação deve medir esforço e consistência em relação a metas individuais, com limites e regras transparentes, sem atribuir vantagem ao nível CEFR ou ao plano do ChatGPT. A fórmula não está decidida e não foi implementada; validar com alunos antes de ativar rankings.

## Segurança e privacidade
Salas são privadas. Convites devem usar tokens aleatórios com hash no banco, expiração, uso controlado e checagem de pertencimento. RLS e grants negam acesso não implementado. Nenhum service role deve chegar ao navegador. Não existe leitura de colegas, ranking nem compartilhamento de aula nesta etapa; essas capacidades precisam de políticas e testes próprios. Tokens de autenticação devem ser validados pelo servidor. Para produção, revisar privacidade, exclusão de conta e abuso.

## Próximas etapas
1. Vincular Supabase dedicado, testar cadastro, confirmação, login, expiração e logout.
2. Aplicar e testar migração em ambiente isolado com dois usuários e verificar RLS.
3. Implementar perfil e aulas com validação e transações de XP idempotentes.
4. Criar salas, convites, participação e placares, com testes de privacidade.
5. Definir fórmula justa e período de competição; criar conquistas.
6. Testar em celulares, validar fluxo completo e configurar preview Vercel antes de produção.

## Registro inicial de aulas
O estudante registra manualmente a data, a duração opcional e um resumo da prática. O dashboard mostra a quantidade total e as dez aulas mais recentes. O portal não importa conversas do ChatGPT nem verifica automaticamente a prática relatada. A inserção utiliza a sessão do usuário e uma política RLS que limita registros ao próprio estudante. Esses registros não geram XP, conquistas ou pontuação nas salas; as regras de competição continuam pendentes.
