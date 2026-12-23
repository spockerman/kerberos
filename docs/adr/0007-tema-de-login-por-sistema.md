# 0007 — Tema de login por sistema, escolhido por variável do módulo

- Status: aceita (2026-12-21) — complementa a 0002 (tema aplicado pelo realm golden)

## Contexto
Até aqui um único tema (`kerberos`) valia para todo realm. O primeiro sistema de produção, a Central 156
(realm `ecitizen`), precisa da própria identidade no login (azul-escuro, marca "CENTRAL 156"), com a plataforma
Kerberos discreta. O CLAUDE.md previa só "marca Kerberos + nome do sistema na mesma tela", que não atende.

## Decisão
- O módulo `realm-golden` já recebe `login_theme`; o módulo `system` passa a repassá-lo (variável `login_theme`,
  padrão `kerberos`). O bloco do sistema escolhe: `envs/local/ecitizen.tf` usa `login_theme = "central156"`.
  Os demais sistemas continuam com `kerberos`.
- O projeto `theme/` gera **um JAR com vários temas** (Keycloakify: `themeName: [...]`). O JAR continua
  `kerberos-theme.jar`; o Keycloak informa o tema ativo em `kcContext.themeName` e `theme/src/login/KcPage.tsx`
  carrega, sob demanda, o código e o CSS daquele tema (sem vazamento de estilo entre temas).
- Estrutura: `theme/src/login/<tema>/` (páginas, Template, CSS). Marca do sistema em
  `design-system/brand/systems/<sistema>/` (`brand.json`, `logo.svg`, `logo-inverse.svg`, `app-icon.svg`); tokens
  próprios do sistema em `design-system/systems/<sistema>.css`, sobre os tokens da plataforma. Nome e logo continuam
  só em `design-system/brand/`; sem hex solto nos componentes.
- O rodapé mantém "Autenticação pela plataforma Kerberos": a plataforma fica discreta, mas identificável.
- A escolha da prefeitura (Organization) acontece **depois** do login, dentro do app. O tema não implementa seleção.

## Consequências
- Cada sistema novo com identidade própria exige: um tema Keycloakify novo, marca e tokens em `design-system/`,
  e nova versão do JAR e tag da imagem Docker. Sem identidade própria, o padrão `kerberos` vale.
- Mudar o tema de um sistema existente é `terraform apply` (atualiza `login_theme` do realm) depois de publicar a
  imagem com o JAR novo; sem a imagem nova o Keycloak cai no tema padrão do servidor.
- O `display_name` do realm do 156 passa a "Central 156" (também nome do client e remetente do e-mail).
- Os dois temas compartilham o mesmo JAR: mexer em um exige rebuild e nova tag para ambos.
