import type { INodeProperties } from 'n8n-workflow';

export const customerAlertsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Alerts"
					]
				}
			},
			"options": [
				{
					"name": "Get Store Alerts",
					"value": "Get Store Alerts",
					"action": "Get store's alerts",
					"description": "Get store's alerts",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/customer/stores/{{$parameter[\"storeId\"]}}/alerts"
						}
					}
				},
				{
					"name": "Save Store Alerts",
					"value": "Save Store Alerts",
					"action": "Save store alerts",
					"description": "You just have to send the alert you want to update, does not need all alerts. (PARTIAL UPDATE ACCEPTED)",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/customer/stores/{{$parameter[\"storeId\"]}}/alerts"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2/user/customer/stores/{storeId}/alerts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Alerts"
					],
					"operation": [
						"Get Store Alerts"
					]
				}
			}
		},
		{
			"displayName": "Store ID",
			"name": "storeId",
			"required": true,
			"description": "Your store identifier",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Alerts"
					],
					"operation": [
						"Get Store Alerts"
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
						"Customer Alerts"
					],
					"operation": [
						"Get Store Alerts"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/customer/stores/{storeId}/alerts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Alerts"
					],
					"operation": [
						"Save Store Alerts"
					]
				}
			}
		},
		{
			"displayName": "Store ID",
			"name": "storeId",
			"required": true,
			"description": "Your store identifier",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Alerts"
					],
					"operation": [
						"Save Store Alerts"
					]
				}
			}
		},
];
