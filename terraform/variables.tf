variable "resource_group_name" {
  type        = string
  description = "The name of the resource group to deploy resources into"
  default     = "rg-sachinpatel-portfolio"
}

variable "location" {
  type        = string
  description = "The Azure region to provision resources"
  default     = "eastus2"
}

variable "environment" {
  type        = string
  description = "Application deployment environment"
  default     = "production"
}
