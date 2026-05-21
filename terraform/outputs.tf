output "web_app_url" {
  value       = "https://${azurerm_linux_web_app.app.default_hostname}"
  description = "The primary URL of the hosted portfolio web application"
}

output "key_vault_uri" {
  value       = azurerm_key_vault.kv.vault_uri
  description = "The URI endpoint for the secure SRE secret vault"
}

output "entra_ad_client_id" {
  value       = azuread_application.gh_actions.client_id
  description = "The application client ID for GitHub Actions OIDC authentication federation"
}
