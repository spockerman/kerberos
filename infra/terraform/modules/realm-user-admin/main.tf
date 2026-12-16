# Conta de serviço que deixa um sistema administrar os usuários do PRÓPRIO realm pela Admin API
# (criar, desativar, forçar a troca de senha), sem passar pelo console (ADR 0006).
# Escopo: um realm só, e só as roles de realm-management listadas. Nunca o realm master.

data "keycloak_openid_client" "realm_management" {
  realm_id  = var.realm_id
  client_id = "realm-management"
}

resource "keycloak_openid_client" "this" {
  realm_id    = var.realm_id
  client_id   = "${var.name}-user-admin"
  name        = "${var.name} (conta de serviço: administração de usuários)"
  access_type = "CONFIDENTIAL"

  standard_flow_enabled        = false
  implicit_flow_enabled        = false
  direct_access_grants_enabled = false
  service_accounts_enabled     = true
}

# Keycloak 26.8+: a Admin API só aceita tokens com o escopo kc-admin-api.
resource "keycloak_client_scope_assignments" "this" {
  realm_id        = var.realm_id
  client_id       = keycloak_openid_client.this.id
  default_scopes  = ["basic", "roles", "kc-admin-api"]
  optional_scopes = []
}

resource "keycloak_openid_client_service_account_role" "this" {
  for_each = var.realm_management_roles

  realm_id                = var.realm_id
  service_account_user_id = keycloak_openid_client.this.service_account_user_id
  client_id               = data.keycloak_openid_client.realm_management.id
  role                    = each.value
}
