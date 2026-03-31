# resource "aws_lambda_layer_version" "presign_lambda_layer_deps" {
#   filename = "../presign_lambda/lambda_output/deps.zip"
#   source_code_hash = filebase64sha256("../presign_lambda/lambda_output/deps.zip")
#   layer_name = "presign_lambda_layer_deps"
# }

resource "aws_lambda_function" "presign_lambda_function_1" {
  function_name = "presign_1"
  role = aws_iam_role.presign_execution_role.arn
  filename = "../presign-lambda/lambda_output/function.zip"
  code_sha256 = filebase64sha256("../presign-lambda/lambda_output/function.zip")
  handler = "lambda_function.handler"
  runtime = "python3.12"
  memory_size = 1024
  timeout = 30
  layers = [
  #  aws_lambda_layer_version.presign_lambda_layer_deps.arn,
  ]
  environment {
    variables = {
      BUCKET_NAME = aws_s3_bucket.fraud_report_uploads_bucket_1.bucket
    }
  }
}

resource "aws_lambda_permission" "presign_lambda_permission_1" {
  statement_id = "AllowExecutionForPublic"
  action = "lambda:InvokeFunctionUrl"
  function_name = aws_lambda_function.presign_lambda_function_1.function_name
  function_url_auth_type = "NONE"
  principal = "*"
}

resource "aws_lambda_function_url" "presign_lambda_url_1" {
  function_name = aws_lambda_function.presign_lambda_function_1.function_name
  authorization_type = "NONE"
  cors {
    allow_origins = ["*"]
    allow_methods = ["*"]
    allow_headers = ["*"]
    expose_headers = ["*"]
    max_age = 86400
  }
}

resource "aws_lambda_function" "presign_lambda_function_2" {
  function_name = "presign_2"
  role = aws_iam_role.presign_execution_role.arn
  filename = "../presign-lambda/lambda_output/function.zip"
  code_sha256 = filebase64sha256("../presign-lambda/lambda_output/function.zip")
  handler = "lambda_function.handler"
  runtime = "python3.12"
  memory_size = 1024
  timeout = 30
  layers = [
  #  aws_lambda_layer_version.presign_lambda_layer_deps.arn,
  ]
  environment {
    variables = {
      BUCKET_NAME = aws_s3_bucket.fraud_report_uploads_bucket_2.bucket
    }
  }
}

resource "aws_lambda_permission" "presign_lambda_permission_2" {
  statement_id = "AllowExecutionForPublic"
  action = "lambda:InvokeFunctionUrl"
  function_name = aws_lambda_function.presign_lambda_function_2.function_name
  function_url_auth_type = "NONE"
  principal = "*"
}

resource "aws_lambda_function_url" "presign_lambda_url_2" {
  function_name = aws_lambda_function.presign_lambda_function_2.function_name
  authorization_type = "NONE"
  cors {
    allow_origins = ["*"]
    allow_methods = ["*"]
    allow_headers = ["*"]
    expose_headers = ["*"]
    max_age = 86400
  }
}
