terraform {
  required_providers {
    aws = {
      source = "hashicorp/aws"
    }
  }
  backend "local" {
    path = "./.tfstate"
  }
}

provider "aws" {
  region  = "eu-west-1"
  access_key = "REDACTED"
  secret_key = "REDACTED"
}
