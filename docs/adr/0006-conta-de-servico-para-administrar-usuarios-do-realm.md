# 0006 — Um sistema administra os usuários do próprio realm por conta de serviço

- Status: aceita (2026-12-16) — pedido do Sandro: tarefa K3 do eCitizen (administrador cria usuários, troca vínculos e reinicia senhas dentro do sistema)

## Contexto
No eCitizen o Administrador de uma Entidade cadastra atendentes e supervisores. A conta (login e senha) mora
no Keycloak; o vínculo com Entidades e perfis mora no eCitizen. Para o fluxo funcionar sem o console, o
eCitizen precisa, na Admin API do realm `ecitizen`: criar o usuário, vinculá-lo à Organization (tenant) da
prefeitura, desativá-lo e reiniciar a senha. O ADR 0005 resolveu outro caso (um sistema chamando um serviço
da plataforma, no realm `plataforma`); este é o sistema administrando o **próprio** realm.

## Decisão
- Módulo Terraform `realm-user-admin`: client confidencial **`<sistema>-user-admin`** no realm do sistema,
  só com service account (nenhum fluxo de login) e o escopo `kc-admin-api` (obrigatório na 26.8+).
- O módulo `system` o cria com `user_admin_service = true`. O segredo é gerado pelo Keycloak e sai só na
  saída sensível `<sistema>_user_admin_env` do Terraform, nunca no código.
- Roles de `realm-management`, **medidas na 26.8.2** (testado contra o Keycloak local):
  - `manage-users`: criar, consultar, atualizar (inclusive desativar), reiniciar senha e definir ações obrigatórias.
  - `manage-realm`: **só por causa das Organizations**. Listar organizações e vincular membro dão 403 com
    `view-realm`, `view-users`, `query-users` e `manage-users` juntos; passam com `manage-realm`.
- O nome não é `ecitizen-svc` porque esse client já existe no realm `plataforma` (ADR 0005, chamada ao all-zip).

## Consequências
- **O poder é do realm inteiro, não de um tenant.** A conta alcança usuários de todas as Organizations do
  realm; o Keycloak não restringe por Organization. Medido: ela consegue conceder qualquer role de realm
  (inclusive `plataforma-admin`) e excluir usuários. Quem usa a conta é responsável por: (1) só mexer em
  usuário que pertence ao tenant atual; (2) nunca conceder role de realm; (3) nunca excluir (desativar);
  (4) nunca registrar nem devolver o segredo. No eCitizen isso é regra do adapter `IdentityProviderPort`.
- `manage-realm` também permite alterar configurações do realm (política de senha, tokens, eventos). Foi o
  menor conjunto que atende às Organizations na 26.8.2; revisar quando o Keycloak permitir permissão
  de Organization mais fina (permissões granulares) e então reduzir.
- Desativar o usuário no Keycloak vale para todos os tenants do realm. O "inativo" por tenant fica no sistema.
- Escopo restrito ao realm do sistema: a conta não alcança outros realms nem o `master` (coberto no teste de fumaça).
- Reset de senha usa senha temporária + ação obrigatória `UPDATE_PASSWORD`. Sem senha padrão compartilhada.
- Os sistemas criados pelo portal não ganham essa conta automaticamente: é uma linha `user_admin_service = true`
  no bloco do sistema, até o portal oferecer a opção.
