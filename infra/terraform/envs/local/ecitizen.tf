# eCitizen (https://github.com/spockerman/ecitizen): atendimento ao cidadão, uma organização por prefeitura.
# Para outro sistema, copie este arquivo e troque nome, URL, roles, tenants e usuários.

module "ecitizen" {
  source = "../../modules/system"

  name                = "ecitizen"
  display_name        = "Central 156"
  login_theme         = "central156" # marca do 156 no login, com o Kerberos discreto no rodapé (ADR 0007)
  web_url             = var.ecitizen_web_url
  smtp_host           = var.smtp_host
  keycloak_public_url = local.keycloak_public_url

  # O eCitizen cria usuários, desativa e força a troca de senha pela Admin API (ADR 0006).
  user_admin_service = true

  extra_roles = {
    "plataforma-admin" = "Administra os tenants do eCitizen"
  }

  # O alias é o tenant.code no eCitizen. Duas prefeituras para testar o isolamento.
  tenants = {
    osasco  = { name = "Prefeitura de Osasco", domains = ["osasco.test"] }
    barueri = { name = "Prefeitura de Barueri", domains = ["barueri.test"] }
  }

  test_user_password = var.demo_user_password
  test_users = {
    "atendente.osasco"  = { first_name = "Otávio", last_name = "Atendente", email = "atendente@osasco.test", tenants = ["osasco"] }
    "admin.osasco"      = { first_name = "Olga", last_name = "Admin", email = "admin@osasco.test", tenants = ["osasco"], roles = ["admin"] }
    "atendente.barueri" = { first_name = "Bia", last_name = "Atendente", email = "atendente@barueri.test", tenants = ["barueri"] }
    "plataforma"        = { first_name = "Paula", last_name = "Plataforma", email = "plataforma@ecitizen.test", tenants = ["osasco", "barueri"], roles = ["plataforma-admin"] }
  }
}

output "ecitizen_env" {
  description = "Variáveis para o .env do eCitizen."
  value       = module.ecitizen.env
}

output "ecitizen_user_admin_env" {
  description = "Variáveis para o .env do eCitizen administrar usuários no Keycloak. Contém o segredo gerado pelo Keycloak."
  sensitive   = true
  value       = join("\n", [for k, v in module.ecitizen.user_admin_env : "${k}=${v}"])
}
