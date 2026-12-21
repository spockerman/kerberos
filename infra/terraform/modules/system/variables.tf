variable "name" {
  description = "Nome técnico do sistema em kebab-case. Vira o realm <name>, o client <name>-web e o audience <name>-api."
  type        = string
}

variable "display_name" {
  description = "Nome do sistema exibido nas telas de login."
  type        = string
}

variable "login_theme" {
  description = "Tema de login do sistema (nome do tema no JAR do Keycloakify). O padrão é o tema da plataforma; um sistema com identidade própria usa o tema dele (ADR 0007)."
  type        = string
  default     = "kerberos"
}

variable "web_url" {
  description = "URL pública do front-end do sistema (ex.: http://localhost:3002)."
  type        = string
}

variable "extra_roles" {
  description = "Roles de realm além das padrão (admin, gestor, usuario), com a descrição de cada uma."
  type        = map(string)
  default     = {}
}

variable "smtp_host" {
  description = "Servidor SMTP do realm (Mailpit no ambiente local). null desativa o envio."
  type        = string
  default     = null
}

variable "smtp_port" {
  description = "Porta do servidor SMTP."
  type        = number
  default     = 1025
}

variable "tenants" {
  description = "Clientes (tenants) com usuários locais: alias => nome e domínios. O alias vira o claim `organization`. Clientes com IdP ou LDAP próprio usam o módulo tenant direto."
  type = map(object({
    name    = string
    domains = list(string)
  }))
  default = {}
}

variable "test_users" {
  description = "Usuários de teste: username => dados, organizações (aliases de tenants) e roles de realm. Só ambiente local."
  type = map(object({
    first_name = string
    last_name  = string
    email      = string
    tenants    = optional(list(string), [])
    roles      = optional(list(string), [])
  }))
  default = {}
}

variable "test_user_password" {
  description = "Senha dos usuários de teste. SOMENTE ambiente local."
  type        = string
  default     = null
  sensitive   = true
}

variable "keycloak_public_url" {
  description = "URL pública do Keycloak, usada para montar as saídas de configuração (.env) do sistema."
  type        = string
}

variable "user_admin_service" {
  description = "Cria a conta de serviço <name>-user-admin, que deixa o sistema administrar os usuários do próprio realm pela Admin API (ADR 0006)."
  type        = bool
  default     = false
}
