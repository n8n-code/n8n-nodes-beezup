import type { INodeProperties } from 'n8n-workflow';

export const analyticsGlobalDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Global"
					]
				}
			},
			"options": [
				{
					"name": "Analytics Index",
					"value": "Analytics Index",
					"action": "Get the Analytics API operation index",
					"description": "Get the Analytics API operation index",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/analytics/"
						}
					}
				},
				{
					"name": "Analytics Store Index",
					"value": "Analytics Store Index",
					"action": "Get the Analytics API operation index for one store",
					"description": "Get the Analytics API operation index for one store",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/analytics/{{$parameter[\"storeId\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2/user/analytics/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Global"
					],
					"operation": [
						"Analytics Index"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/user/analytics/{storeId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Global"
					],
					"operation": [
						"Analytics Store Index"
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
						"Analytics Global"
					],
					"operation": [
						"Analytics Store Index"
					]
				}
			}
		},
];
