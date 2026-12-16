variable "realm_id" {
  description = "Realm do sistema cujos usuários a conta administra."
  type        = string
}

variable "realm_name" {
  description = "Nome do realm, usado para montar as saídas."
  type        = string
}

variable "name" {
  description = "Nome técnico do sistema (kebab-case). Gera o client <name>-user-admin."
  type        = string
}

variable "keycloak_public_url" {
  description = "URL pública do Keycloak, como o sistema a enxerga (ex.: http://localhost:8080)."
  type        = string
}

variable "realm_management_roles" {
  description = "Roles do client realm-management dadas à conta. Mínimo medido no Keycloak 26.8.2: manage-users (criar, consultar, desativar, reiniciar senha) e manage-realm (só as Organizations exigem; ver ADR 0006)."
  type        = set(string)
  default     = ["manage-users", "manage-realm"]
}
