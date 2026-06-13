import type { INodeProperties } from 'n8n-workflow';

export const customerRightsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Rights"
					]
				}
			},
			"options": [
				{
					"name": "Get Rights",
					"value": "Get Rights",
					"action": "Get store's rights",
					"description": "Get store's rights",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/customer/stores/{{$parameter[\"storeId\"]}}/rights"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2/user/customer/stores/{storeId}/rights",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Rights"
					],
					"operation": [
						"Get Rights"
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
						"Customer Rights"
					],
					"operation": [
						"Get Rights"
					]
				}
			}
		},
];
