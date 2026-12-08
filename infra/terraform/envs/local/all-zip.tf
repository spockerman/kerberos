# all-zip (https://github.com/spockerman/all-zip): serviço de endereços da plataforma.
# Chamado por outros sistemas, não por pessoas: cada sistema consumidor tem uma conta de
# serviço no realm plataforma e obtém token por client credentials (ADR 0005).
# Para um consumidor novo, acrescente uma entrada em "consumers".

module "all_zip" {
  source = "../../modules/platform-service"

  realm_id            = module.platform_realm.realm_id
  realm_name          = module.platform_realm.realm_name
  keycloak_public_url = local.keycloak_public_url
  name                = "all-zip"
  display_name        = "all-zip (endereços)"

  roles = {
    read  = "Consulta CEPs, logradouros, geocodificação e pontos"
    write = "Grava pontos confirmados de imóveis e reconcilia CEPs com o ViaCEP"
  }

  consumers = {
    ecitizen = { roles = ["read", "write"], secret = var.ecitizen_all_zip_secret }
  }
}

output "all_zip_env" {
  description = "Variáveis para o .env do all-zip (validação do token)."
  value       = <<-EOT
    ALL_ZIP_JWT_ISSUER=${module.all_zip.issuer}
    ALL_ZIP_JWT_AUDIENCE=${module.all_zip.audience}
  EOT
}

output "ecitizen_all_zip_env" {
  description = "Variáveis para o .env do eCitizen chamar o all-zip. Contém o segredo: SOMENTE ambiente local."
  sensitive   = true
  value       = <<-EOT
    ALL_ZIP_TOKEN_URL=${module.all_zip.token_url}
    ALL_ZIP_CLIENT_ID=${module.all_zip.consumer_client_ids["ecitizen"]}
    ALL_ZIP_CLIENT_SECRET=${var.ecitizen_all_zip_secret}
  EOT
}
