terraform {
  backend "s3" {
    bucket         = "chatbot-ui-devops-project"
    region         = "ap-south-2"
    key            = "devops/chatbot/terraform.tfstate" // do not let Dev, Stage, and Prod share the same Terraform state file path in S3.
    use_lockfile = true 
    dynamodb_table = "Lock_Files" //prevents 2 people/pipelines from updating the same state at the same time.
    encrypt        = true
  }
  required_version = ">=0.13.0"
  required_providers {
    aws = {
      version = ">= 2.7.0"
      source  = "hashicorp/aws"
    }
  }
}
