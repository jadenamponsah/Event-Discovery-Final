import json
import boto3
from boto3.dynamodb.conditions import Attr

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

        criteria = None

        def add_filter(new_condition):
            nonlocal criteria
            if criteria:
                criteria = criteria & new_condition
            else:
                criteria = new_condition

        # Exact-match filters
        if body.get("name"):
            add_filter(Attr("name").eq(body["name"]))

        if body.get("owner"):
            add_filter(Attr("owner").eq(body["owner"]))

        if body.get("location"):
            add_filter(Attr("location").eq(body["location"]))

        # Date range filters
        if body.get("after_datetime"):
            add_filter(Attr("start_time").gte(body["after_datetime"]))

        if body.get("before_datetime"):
            add_filter(Attr("start_time").lte(body["before_datetime"]))

        # Execute scan (with or without filter)
        if criteria:
            response = table.scan(FilterExpression=criteria)
        else:
            response = table.scan()

        items = response.get("Items", [])

        # Handle pagination in case results exceed 1MB
        while "LastEvaluatedKey" in response:
            if criteria:
                response = table.scan(
                    FilterExpression=criteria,
                    ExclusiveStartKey=response["LastEvaluatedKey"]
                )
            else:
                response = table.scan(ExclusiveStartKey=response["LastEvaluatedKey"])
            items.extend(response.get("Items", []))

        return {
            "statusCode": 200,
            "body": json.dumps({"events": items}),
            "headers": CORS_HEADERS
        }

    except Exception as e:
        return {
            "statusCode": 500,
            "body": json.dumps({"message": "Error retrieving events", "error": str(e)}),
            "headers": CORS_HEADERS
        }