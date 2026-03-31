resource "aws_s3_bucket" "fraud_report_uploads_bucket_1" {
  bucket = "fraud-report-uploads"
}

resource "aws_s3_bucket_cors_configuration" "uploads_cors" {
  bucket = aws_s3_bucket.fraud_report_uploads_bucket_1.id
  cors_rule {
    allowed_methods = ["PUT", "GET", "HEAD"]
    allowed_origins = ["*"]
    allowed_headers = ["*"]
    expose_headers  = ["ETag"]
    max_age_seconds = 3000
  }
}

resource "aws_s3_bucket" "fraud_report_uploads_bucket_2" {
  bucket = "fraud-report-uploads-2"
}

resource "aws_s3_bucket_cors_configuration" "uploads_cors_2" {
  bucket = aws_s3_bucket.fraud_report_uploads_bucket_2.id
  cors_rule {
    allowed_methods = ["PUT", "GET", "HEAD"]
    allowed_origins = ["*"]
    allowed_headers = ["*"]
    expose_headers  = ["ETag"]
    max_age_seconds = 3000
  }
}
