import json
import boto3
import uuid

CORS_HEADERS = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "OPTIONS,GET,POST"
}

dynamodb = boto3.resource("dynamodb")
table = dynamodb.Table("Events")

def lambda_handler(event, context):
    try:
        body = json.loads(event["body"]) if isinstance(event.get("body"), str) else event.get("body", {})

        if "name" not in body or not body["name"]:
            return {
                "statusCode": 400,
                "body": json.dumps({"message": "Missing required field: name"}),
                "headers": CORS_HEADERS 
            }
	    if "start_time" in body and body["start_time"]:
            body["start_time"] = str(body["start_time"])

        # Use event name as the primary key, same idea as NetID for users
        body["id"] = str(uuid.uuid4())

        table.put_item(Item=body)

        return {
            "statusCode": 200,
            "body": json.dumps({"message": "Event saved successfully", "id": body["id"]}),
            "headers": CORS_HEADERS
        }

    except Exception as e:
        return {
            "statusCode": 500,
            "body": json.dumps({"message": "Error saving event", "error": str(e)}),
            "headers": CORS_HEADERS
        }