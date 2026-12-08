variable "realm_id" {
  description = "Realm onde ficam a API do serviço e as contas de serviço dos consumidores (na plataforma: realm plataforma)."
  type        = string
}

variable "realm_name" {
  description = "Nome do realm, usado para montar o issuer nas saídas."
  type        = string
}

variable "keycloak_public_url" {
  description = "URL pública do Keycloak, como os outros serviços a enxergam (ex.: http://localhost:8080)."
  type        = string
}

variable "name" {
  description = "Nome do serviço em kebab-case. Gera o client <name>-api, que é também o audience."
  type        = string
}

variable "display_name" {
  description = "Nome do serviço exibido no console."
  type        = string
}

variable "roles" {
  description = "Roles do client da API (nome => descrição), ex.: { read = \"Consulta\" }."
  type        = map(string)
}

variable "consumers" {
  description = "Sistemas que chamam o serviço (nome => roles do serviço). Gera o client <nome>-svc."
  type = map(object({
    roles = list(string)
  }))
  default = {}
}
