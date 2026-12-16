output "client_id" {
  description = "client_id da conta de serviço."
  value       = keycloak_openid_client.this.client_id
}

output "client_secret" {
  description = "Segredo gerado pelo Keycloak. Só em saída sensível, nunca no código."
  sensitive   = true
  value       = keycloak_openid_client.this.client_secret
}

output "token_url" {
  description = "Endpoint de token do realm (client credentials)."
  value       = "${var.keycloak_public_url}/realms/${var.realm_name}/protocol/openid-connect/token"
}

output "admin_api_url" {
  description = "Base da Admin API deste realm."
  value       = "${var.keycloak_public_url}/admin/realms/${var.realm_name}"
}
