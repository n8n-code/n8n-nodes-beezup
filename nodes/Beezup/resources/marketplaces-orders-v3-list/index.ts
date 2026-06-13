import type { INodeProperties } from 'n8n-workflow';

export const marketplacesOrdersV3ListDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 List"
					]
				}
			},
			"options": [
				{
					"name": "Get Order List Full v3",
					"value": "Get Order List Full v3",
					"action": "Get a paginated list of all Orders with all Order and Order Item(s) properties",
					"description": "The purpose of this operation is to reduce the amount of request to the API.\\\n\\\nPrevious implmentation of this feature only returned a partial (light) version of the Orders. The purpose of this API is to reduce the number of incoming requests by returning the complete (full) Order and Order Item(s) properties.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/orders/v3/list/full"
						}
					}
				},
				{
					"name": "Get Order List Light v3",
					"value": "Get Order List Light v3",
					"action": "Get a paginated list of all Orders without details",
					"description": "Get a paginated list of all Orders without details",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/orders/v3/list/light"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /orders/v3/list/full",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 List"
					],
					"operation": [
						"Get Order List Full v3"
					]
				}
			}
		},
		{
			"displayName": "Accept Encoding",
			"name": "Accept-Encoding",
			"required": true,
			"description": "Allows the client to indicate wether it accepts a compressed encoding to reduce traffic size",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Accept-Encoding": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 List"
					],
					"operation": [
						"Get Order List Full v3"
					]
				}
			}
		},
		{
			"displayName": "POST /orders/v3/list/full<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 List"
					],
					"operation": [
						"Get Order List Full v3"
					]
				}
			}
		},
		{
			"displayName": "POST /orders/v3/list/light",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 List"
					],
					"operation": [
						"Get Order List Light v3"
					]
				}
			}
		},
		{
			"displayName": "POST /orders/v3/list/light<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 List"
					],
					"operation": [
						"Get Order List Light v3"
					]
				}
			}
		},
];
