output "issuer" {
  description = "Issuer que a API do serviço deve aceitar."
  value       = "${var.keycloak_public_url}/realms/${var.realm_name}"
}

output "audience" {
  description = "Audience que a API do serviço deve exigir."
  value       = keycloak_openid_client.api.client_id
}

output "token_url" {
  description = "Endpoint de token para os consumidores (client credentials)."
  value       = "${var.keycloak_public_url}/realms/${var.realm_name}/protocol/openid-connect/token"
}

output "consumer_client_ids" {
  description = "client_id da conta de serviço de cada consumidor."
  value       = { for k, c in keycloak_openid_client.consumer : k => c.client_id }
}

output "consumer_secrets" {
  description = "Segredo gerado pelo Keycloak para cada conta de serviço."
  sensitive   = true
  value       = { for k, c in keycloak_openid_client.consumer : k => c.client_secret }
}
