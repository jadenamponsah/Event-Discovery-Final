import json
import boto3
from botocore.exceptions import ClientError

# Environment variable containing the DynamoDB table name
TABLE_NAME = "Users"
dynamodb = boto3.resource("dynamodb")
table = dynamodb.Table(TABLE_NAME)

CORS_HEADERS = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "OPTIONS,GET,POST"
}

def lambda_handler(event, context):
    try:
        # Handle API Gateway events
        if "body" in event:
            body = event["body"]
            if isinstance(body, str):
                body = json.loads(body)
        else:
            body = event

        # Validate required fields
        required_fields = ["net_id"]
        for field in required_fields:
            if field not in body:
                return {
                    "statusCode": 400,
                    "headers": CORS_HEADERS,
                    "body": json.dumps({"error": f"Missing required field: {field}"})
                }

        net_id = body["net_id"]
        classes = body["classes"] if "classes" in body else []
        major = body["major"] if "major" in body else ""
        graduation = body["graduation"] if "graduation" in body else ""
        status = body["status"] if "status" in body else ""
        name = body["name"] if "name" in body else ""

        # Upsert item
        table.update_item(
            Key={
                "net_id": net_id
            },
            UpdateExpression="SET #c = :classes, #m = :major, #g = :graduation, #s = :status, #n = :name",
            ExpressionAttributeNames={
                "#c": "classes",
                "#m": "major",
                "#g": "graduation",
                "#s": "status",
                "#n": "name"
            },
            ExpressionAttributeValues={
                ":classes": classes,
                ":major": major,
                ":graduation": graduation,
                ":status": status,
                ":name": name
            }
        )

        return {
            "statusCode": 200,
            "headers": CORS_HEADERS,
            "body": json.dumps({
                "message": "User saved successfully",
                "net_id": net_id
            })
        }

    except ClientError as e:
        return {
            "statusCode": 500,
            "headers": CORS_HEADERS,
            "body": json.dumps({
                "error": e.response["Error"]["Message"]
            })
        }
    except Exception as e:
        return {
            "statusCode": 500,
            "headers": CORS_HEADERS,
            "body": json.dumps({
                "error": str(e)
            })
        }
