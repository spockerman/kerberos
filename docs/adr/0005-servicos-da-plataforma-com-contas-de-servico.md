# 0005 — Serviços da plataforma autenticam sistemas por conta de serviço no realm `plataforma`

- Status: aceita (2026-12-08) — pedido do Sandro: autenticar o all-zip pelo kerberos

## Contexto
O all-zip (endereços) é o primeiro **serviço compartilhado** da plataforma: quem o chama são outros
sistemas (eCitizen, depois all-shop), não pessoas. Cada sistema tem o próprio realm, com os usuários
dele. O all-zip precisa saber qual sistema chamou e o que ele pode fazer (consultar ou gravar),
sem depender do realm de cada um.

## Decisão
- Serviços da plataforma e as contas de serviço que os chamam ficam no realm **`plataforma`**.
  Não se cria um realm por serviço.
- Cada serviço tem um client `<serviço>-api`, sem nenhum fluxo de login, que define o **audience** e as
  **roles de acesso** (no all-zip: `read` e `write`).
- Cada sistema consumidor recebe uma conta de serviço **`<sistema>-svc`** (client confidencial,
  client credentials), com as roles do serviço de que precisa e um mapper que coloca `<serviço>-api` no audience.
- O serviço valida o token como resource server: issuer do realm `plataforma`, audience `<serviço>-api`
  e roles em `resource_access.<serviço>-api.roles`.
- Tudo pelo módulo Terraform `platform-service` (um bloco por serviço, uma linha por consumidor).
  O segredo de cada conta é gerado pelo Keycloak e sai só em saída sensível do Terraform,
  nunca no código.

## Consequências
- Um único issuer para todos os serviços, independente do realm do sistema que chama.
- O token do usuário final não chega ao serviço; o sistema consumidor continua responsável pelo
  isolamento de tenant dos próprios dados. O all-zip não tem tenant (base nacional).
- Os sistemas criados pelo portal ainda não ganham conta de serviço automaticamente: enquanto o portal não
  oferecer isso, um consumidor novo é uma linha em `envs/local/all-zip.tf` (ou no ambiente correspondente).
