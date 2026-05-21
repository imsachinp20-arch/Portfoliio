# Terraform configuration to host the portfolio website in Azure Web Apps
# Powered by OIDC identity federation and secure key rotation.

terraform {
  required_version = ">= 1.5.0"
  required_providers {
    azurerm = {
      source  = "hashicorp/azurerm"
      version = "~> 3.90.0"
    }
    azuread = {
      source  = "hashicorp/azuread"
      version = "~> 2.47.0"
    }
  }
  backend "azurerm" {
    resource_group_name  = "rg-sachinpatel-tfstate"
    storage_account_name = "stsachinpateltfstate"
    container_name       = "tfstate"
    key                  = "portfolio.terraform.tfstate"
  }
}

provider "azurerm" {
  features {}
}

provider "azuread" {}

# Resource Group for Portfolio Infrastructure
resource "azurerm_resource_group" "rg" {
  name     = var.resource_group_name
  location = var.location
  tags = {
    Environment = var.environment
    Project     = "DevOps-Portfolio"
    Owner       = "Sachin Patel"
  }
}

# App Service Plan (Linux, Free/B1 tier for portfolio hosting)
resource "azurerm_service_plan" "asp" {
  name                = "asp-sachinpatel-portfolio"
  resource_group_name = azurerm_resource_group.rg.name
  location            = azurerm_resource_group.rg.location
  os_type             = "Linux"
  sku_name            = "B1"
}

# Linux Web App running Next.js (Node.js 20 environment)
resource "azurerm_linux_web_app" "app" {
  name                = "app-sachinpatel-portfolio"
  resource_group_name = azurerm_resource_group.rg.name
  location            = azurerm_resource_group.rg.location
  service_plan_id     = azurerm_service_plan.asp.id

  site_config {
    application_stack {
      node_version = "20-lts"
    }
    always_on         = false
    ftps_state        = "Disabled"
    http2_enabled     = true
    use_32_bit_worker = true
  }

  app_settings = {
    "WEBSITE_RUN_FROM_PACKAGE" = "1"
    "NODE_ENV"                 = "production"
    "PORT"                     = "8080"
  }
}

# Secure Key Vault for Secrets Management
resource "azurerm_key_vault" "kv" {
  name                        = "kv-sachinpatel-portfolio"
  resource_group_name         = azurerm_resource_group.rg.name
  location                    = azurerm_resource_group.rg.location
  enabled_for_disk_encryption = true
  tenant_id                   = data.azurerm_client_config.current.tenant_id
  soft_delete_retention_days  = 7
  purge_protection_enabled    = false
  sku_name                    = "standard"

  network_acls {
    bypass         = "AzureServices"
    default_action = "Deny"
  }
}

# Data client config to obtain tenant details
data "azurerm_client_config" "current" {}

# OIDC Setup: Entra ID App for GitHub Actions Federation (No secrets needed)
resource "azuread_application" "gh_actions" {
  display_name = "app-github-actions-portfolio"
}

resource "azuread_service_principal" "gh_actions_sp" {
  client_id = azuread_application.gh_actions.client_id
}

# Federated Credential linking Github Repo branch to Entra ID
resource "azuread_application_federated_credential" "github_main" {
  application_id = azuread_application.gh_actions.id
  display_name   = "github-actions-main-branch"
  description    = "Allows GitHub Actions runner to authenticate via OIDC for main branch deployments"
  audiences      = ["api://AzureADTokenExchange"]
  issuer         = "https://token.actions.githubusercontent.com"
  subject        = "repo:sachinpatel/portfolio:ref:refs/heads/main"
}
