# Serviço compartilhado da plataforma (ex.: all-zip) chamado por outros sistemas, sem usuário
# humano: client da API com as roles de acesso e uma conta de serviço por sistema consumidor
# (client credentials). A API do serviço valida o audience <name>-api e as roles do client.

# Client que representa a API. Nenhum fluxo de login: só dá nome ao audience e guarda as roles.
resource "keycloak_openid_client" "api" {
  realm_id    = var.realm_id
  client_id   = "${var.name}-api"
  name        = var.display_name
  access_type = "CONFIDENTIAL"

  standard_flow_enabled        = false
  implicit_flow_enabled        = false
  direct_access_grants_enabled = false
  service_accounts_enabled     = false
}

resource "keycloak_role" "api" {
  for_each = var.roles

  realm_id    = var.realm_id
  client_id   = keycloak_openid_client.api.id
  name        = each.key
  description = each.value
}

# Conta de serviço de cada sistema consumidor: <sistema>-svc. O segredo é gerado pelo Keycloak
# (nunca escrito no código) e sai na saída sensível consumer_secrets.
resource "keycloak_openid_client" "consumer" {
  for_each = var.consumers

  realm_id    = var.realm_id
  client_id   = "${each.key}-svc"
  name        = "${each.key} → ${var.display_name} (conta de serviço)"
  access_type = "CONFIDENTIAL"

  standard_flow_enabled        = false
  implicit_flow_enabled        = false
  direct_access_grants_enabled = false
  service_accounts_enabled     = true
}

# Só o necessário no token: "roles" leva resource_access com as roles da API.
resource "keycloak_client_scope_assignments" "consumer" {
  for_each = var.consumers

  realm_id        = var.realm_id
  client_id       = keycloak_openid_client.consumer[each.key].id
  default_scopes  = ["basic", "roles"]
  optional_scopes = []
}

resource "keycloak_openid_audience_protocol_mapper" "consumer" {
  for_each = var.consumers

  realm_id                 = var.realm_id
  client_id                = keycloak_openid_client.consumer[each.key].id
  name                     = "audience-${var.name}-api"
  included_client_audience = keycloak_openid_client.api.client_id
  add_to_id_token          = false
  add_to_access_token      = true
}

resource "keycloak_openid_client_service_account_role" "consumer" {
  for_each = merge([
    for consumer, c in var.consumers : {
      for role in c.roles : "${consumer}/${role}" => { consumer = consumer, role = role }
    }
  ]...)

  realm_id                = var.realm_id
  service_account_user_id = keycloak_openid_client.consumer[each.value.consumer].service_account_user_id
  client_id               = keycloak_openid_client.api.id
  role                    = keycloak_role.api[each.value.role].name
}
