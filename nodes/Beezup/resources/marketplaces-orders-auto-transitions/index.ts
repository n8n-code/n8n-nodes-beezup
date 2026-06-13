import type { INodeProperties } from 'n8n-workflow';

export const marketplacesOrdersAutoTransitionsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders Auto Transitions"
					]
				}
			},
			"options": [
				{
					"name": "Get Automatic Transitions",
					"value": "Get Automatic Transitions",
					"action": "Get list of configured automatic Order status transitions",
					"description": "Get list of configured automatic Order status transitions",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/marketplaces/orders/automaticTransitions"
						}
					}
				},
				{
					"name": "Configure Automatic Transitions",
					"value": "Configure Automatic Transitions",
					"action": "Configure new or existing automatic Order status transition",
					"description": "Configure new or existing automatic Order status transition",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/marketplaces/orders/automaticTransitions"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2/user/marketplaces/orders/automaticTransitions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders Auto Transitions"
					],
					"operation": [
						"Get Automatic Transitions"
					]
				}
			}
		},
		{
			"displayName": "Store ID",
			"name": "storeId",
			"description": "The StoreId to filter by",
			"default": "04730364-9826-4ff3-92e4-51fccd02bf10",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "storeId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders Auto Transitions"
					],
					"operation": [
						"Get Automatic Transitions"
					]
				}
			}
		},
		{
			"displayName": "If None Match",
			"name": "If-None-Match",
			"description": "ETag value to identify the last known version of requested resource.\\\nTo avoid useless exchange, we recommend you to indicate the ETag you previously got from this operation.\\\nIf the ETag value does not match the response will be 200 to give you a new content, otherwise the response will be: 304 Not Modified, without any content.\\\nFor more details go to this link: http://tools.ietf.org/html/rfc7232#section-2.3\n",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-None-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders Auto Transitions"
					],
					"operation": [
						"Get Automatic Transitions"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/marketplaces/orders/automaticTransitions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders Auto Transitions"
					],
					"operation": [
						"Configure Automatic Transitions"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Automatic Transitions",
			"name": "automaticTransitions",
			"type": "json",
			"default": "[\n  {\n    \"accountId\": \"1234\",\n    \"enabled\": \"false\",\n    \"marketplaceTechnicalCode\": \"Amazon\",\n    \"orderStatusTransitionId\": \"1234\"\n  }\n]",
			"routing": {
				"send": {
					"property": "automaticTransitions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders Auto Transitions"
					],
					"operation": [
						"Configure Automatic Transitions"
					]
				}
			}
		},
];
