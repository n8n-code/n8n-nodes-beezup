import type { INodeProperties } from 'n8n-workflow';

export const marketplacesChannelCatalogsGlobalDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Channel Catalogs Global"
					]
				}
			},
			"options": [
				{
					"name": "Get Marketplace Channel Catalogs",
					"value": "Get Marketplace Channel Catalogs",
					"action": "Get your marketplace channel catalog list",
					"description": "Get your marketplace channel catalog list",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/marketplaces/channelcatalogs/"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2/user/marketplaces/channelcatalogs/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Channel Catalogs Global"
					],
					"operation": [
						"Get Marketplace Channel Catalogs"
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
						"Marketplaces Channel Catalogs Global"
					],
					"operation": [
						"Get Marketplace Channel Catalogs"
					]
				}
			}
		},
];
