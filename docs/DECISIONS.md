# Architecture decisions

## 1. Tailwind CSS 4

### Contexto
A interface precisava de uma base de estilos moderna, integrada ao ecossistema Next.js e adequada à construção incremental dos componentes.

### Decisão
Adotar Tailwind CSS 4 como sistema de estilos utilitários, com configuração CSS-first e integração PostCSS.

### Consequência
Os estilos ficam próximos da aplicação e podem ser evoluídos sem introduzir um sistema paralelo de CSS. A equipe deve manter compatibilidade com a sintaxe e o modelo de configuração da versão 4.

## 2. Modelagem de preferences

### Contexto
O perfil possui preferências centrais necessárias à aplicação e poderá receber opções adicionais ao longo das fases.

### Decisão
Manter locale, timezone e preferred_currency como colunas tipadas e explícitas em `profiles`; armazenar preferências adicionais e evolutivas em `preferences jsonb not null default '{}'::jsonb`.

### Consequência
Campos essenciais permanecem fáceis de validar e consultar. Preferências menos estruturais podem evoluir sem migration para cada nova chave. Dados que se tornarem críticos para consulta, integridade ou filtros devem ser promovidos a colunas ou tabelas próprias.

## 3. Estratégia de RLS

### Contexto
Os dados do LIFE OS são pessoais e cada usuário deve acessar apenas os próprios registros.

### Decisão
Habilitar RLS nas tabelas pessoais e definir políticas de ownership com `auth.uid() = id` em `profiles`. No bucket privado `avatars`, restringir select, insert, update e delete ao primeiro segmento do caminho, que deve corresponder ao UID autenticado.

### Consequência
A autorização é aplicada no banco/Storage e não depende apenas da interface. Novas tabelas pessoais e novos buckets devem receber políticas explícitas e testes de isolamento entre usuários antes de serem considerados concluídos.

## 4. Estratégia de sessão no middleware

### Contexto
A aplicação precisa renovar sessões Supabase em requisições e proteger rotas privadas sem confiar em identidade fornecida pelo cliente.

### Decisão
Usar o cliente server-side de `@supabase/ssr` no middleware, chamar `auth.getUser()` para validar o usuário e propagar cookies atualizados para a requisição e a resposta. Redirecionar usuários não autenticados nas rotas protegidas.

### Consequência
A sessão é renovada no fluxo de requisições e as páginas protegidas têm uma verificação centralizada. Server Actions e serviços continuam responsáveis por validar a identidade no servidor; o middleware não substitui autorização por recurso nem RLS.

## 5. Estratégia do service worker

### Contexto
A aplicação deve oferecer uma resposta offline básica sem armazenar dados pessoais ou páginas autenticadas em cache persistente.

### Decisão
Usar um service worker mínimo que pré-armazena apenas `/offline.html`, intercepta somente requisições GET de navegação e tenta a rede primeiro. Em falha de rede, retorna a página offline. Não aplicar cache-first ou runtime cache às rotas autenticadas.

### Consequência
O fallback offline é limitado à navegação e não transforma dados privados em conteúdo persistido no cache do navegador. Funcionalidades offline completas exigiriam uma estratégia separada, com escopo e controles de segurança próprios.
