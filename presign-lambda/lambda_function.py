import json
import boto3
import os
import uuid

BUCKET_NAME = os.environ["BUCKET_NAME"]
REGION = os.environ.get("AWS_REGION", "us-east-1")

s3 = boto3.client("s3", region_name=REGION, endpoint_url=f'https://s3.{REGION}.amazonaws.com')


def handler(event, context):
    try:
        body = json.loads(event.get("body", "{}"))

        content_type = body.get("contentType", "image/jpeg")
        extension = content_type.split("/")[-1]

        folder_name = body.get("directory", "").strip().strip("/")
        file_name = body.get("filename", f"{uuid.uuid4()}")

        key = f"{folder_name}/{file_name}.{extension}"

        url = s3.generate_presigned_url(
            ClientMethod="put_object",
            Params={
                "Bucket": BUCKET_NAME,
                "Key": key,
                "ContentType": content_type,
            },
            ExpiresIn=60,
        )

        file_url = f"https://{BUCKET_NAME}.s3.{REGION}.amazonaws.com/{key}"

        return {
            "statusCode": 200,
            "headers": {
                "Content-Type": "application/json",
            },
            "body": json.dumps({
                "uploadUrl": url,
                "fileUrl": file_url,
            })
        }

    except Exception as e:
        print("ERROR:", str(e))
        return {
            "statusCode": 500,
            "body": json.dumps({"error": "Failed to generate URL"}),
        }
