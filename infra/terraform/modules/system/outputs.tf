output "realm_id" {
  description = "ID do realm, para recursos extras do sistema (ex.: um tenant com IdP próprio)."
  value       = module.realm.realm_id
}

output "realm_name" {
  description = "Nome do realm do sistema."
  value       = module.realm.realm_name
}

output "web_client_id" {
  description = "client_id público da SPA."
  value       = module.web.client_id
}

output "env" {
  description = "Configuração para o .env do projeto (só dados públicos), no mesmo formato que o portal gera."
  value = {
    KEYCLOAK_URL         = var.keycloak_public_url
    KEYCLOAK_REALM       = module.realm.realm_name
    KEYCLOAK_CLIENT_ID   = module.web.client_id
    KEYCLOAK_SCOPE       = "openid profile email organization"
    KEYCLOAK_ISSUER      = "${var.keycloak_public_url}/realms/${module.realm.realm_name}"
    KEYCLOAK_JWK_SET_URI = "${var.keycloak_public_url}/realms/${module.realm.realm_name}/protocol/openid-connect/certs"
    API_AUDIENCE         = "${var.name}-api"
    CORS_ALLOWED_ORIGINS = var.web_url
  }
}
