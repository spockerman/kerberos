# Um sistema completo no Keycloak central: realm golden, client da SPA (PKCE + audience da API),
# clientes (tenants) com usuários locais e usuários de teste.
# Para cadastrar um sistema novo, basta um bloco deste módulo no ambiente.

module "realm" {
  source = "../realm-golden"

  realm_name   = var.name
  display_name = var.display_name
  login_theme  = var.login_theme
  realm_roles = merge({
    admin   = "Administra o sistema e os usuários da organização"
    gestor  = "Gerencia dados e operações da organização"
    usuario = "Acesso básico ao sistema"
  }, var.extra_roles)

  smtp = var.smtp_host == null ? null : {
    host              = var.smtp_host
    port              = var.smtp_port
    from              = "nao-responda@${var.name}.local"
    from_display_name = var.display_name
  }
}

module "web" {
  source = "../spa-app"

  realm_id                = module.realm.realm_id
  app_name                = var.name
  display_name            = var.display_name
  base_url                = var.web_url
  api_audience            = "${var.name}-api"
  organization_scope_name = module.realm.organization_scope_name
}

module "tenant" {
  source   = "../tenant"
  for_each = var.tenants

  realm_id   = module.realm.realm_id
  realm_name = module.realm.realm_name
  alias      = each.key
  name       = each.value.name
  domains    = each.value.domains
}

resource "keycloak_user" "test" {
  for_each = var.test_users

  realm_id       = module.realm.realm_id
  username       = each.key
  enabled        = true
  email          = each.value.email
  email_verified = true
  first_name     = each.value.first_name
  last_name      = each.value.last_name

  initial_password {
    value     = var.test_user_password
    temporary = false
  }

  lifecycle {
    precondition {
      condition     = var.test_user_password != null
      error_message = "Informe test_user_password para criar usuários de teste."
    }
  }
}

resource "keycloak_user_roles" "test" {
  for_each = { for k, u in var.test_users : k => u if length(u.roles) > 0 }

  realm_id   = module.realm.realm_id
  user_id    = keycloak_user.test[each.key].id
  exhaustive = false
  role_ids   = [for r in each.value.roles : module.realm.role_ids[r]]
}

# Autoritativo: só para tenants de usuários locais (IdP/LDAP ficam fora deste módulo).
resource "keycloak_organization_memberships" "test" {
  for_each = module.tenant

  realm_id        = module.realm.realm_id
  organization_id = each.value.organization_id
  members         = [for username, u in var.test_users : keycloak_user.test[username].username if contains(u.tenants, each.key)]
}

module "user_admin" {
  source = "../realm-user-admin"
  count  = var.user_admin_service ? 1 : 0

  realm_id            = module.realm.realm_id
  realm_name          = module.realm.realm_name
  name                = var.name
  keycloak_public_url = var.keycloak_public_url
}
