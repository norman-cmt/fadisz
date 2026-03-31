data "aws_iam_policy_document" "presign_trust_policy" {
  statement {
    actions = ["sts:AssumeRole"]
    effect = "Allow"
    principals {
      type = "Service"
      identifiers = ["lambda.amazonaws.com"]
    }
  }
}

resource "aws_iam_role" "presign_execution_role" {
  name = "presign_execution_role"
  assume_role_policy = data.aws_iam_policy_document.presign_trust_policy.json
}

resource "aws_iam_role_policy_attachment" "presign_policy_attachment_1" {
  role = aws_iam_role.presign_execution_role.name
  policy_arn = "arn:aws:iam::aws:policy/service-role/AWSLambdaBasicExecutionRole"
}

resource "aws_iam_policy" "presign_lambda_s3_access_1" {
  name = "presign_lambda_s3_access_policy_1"

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Effect = "Allow"
        Action = [
          "s3:PutObject"
        ]
        Resource = "${aws_s3_bucket.fraud_report_uploads_bucket_1.arn}/*"
      }
    ]
  })
}

resource "aws_iam_role_policy_attachment" "presign_policy_attachment_2" {
  role = aws_iam_role.presign_execution_role.name
  policy_arn = aws_iam_policy.presign_lambda_s3_access_1.arn
}

resource "aws_iam_policy" "presign_lambda_s3_access_2" {
  name = "presign_lambda_s3_access_policy_2"

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Effect = "Allow"
        Action = [
          "s3:PutObject"
        ]
        Resource = "${aws_s3_bucket.fraud_report_uploads_bucket_2.arn}/*"
      }
    ]
  })
}

resource "aws_iam_role_policy_attachment" "presign_policy_attachment_3" {
  role = aws_iam_role.presign_execution_role.name
  policy_arn = aws_iam_policy.presign_lambda_s3_access_2.arn
}
