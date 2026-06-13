import type { INodeProperties } from 'n8n-workflow';

export const marketplacesOrdersV3GlobalDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Global"
					]
				}
			},
			"options": [
				{
					"name": "Harvest All v3",
					"value": "Harvest All v3",
					"action": "Send harvest request to all your marketplaces",
					"description": "Send harvest request to all your marketplaces",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/orders/v3/harvest"
						}
					}
				},
				{
					"name": "Get Order Management Ready Marketplace Business Code",
					"value": "Get Order Management Ready Marketplace Business Code",
					"action": "Get Order Management Ready Marketplace Business Code",
					"description": "Get the list of MarketplaceBusinessCode ready for Order Management",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/orders/v3/lov/orderManagementReadyMarketplaceBusinessCode"
						}
					}
				},
				{
					"name": "Get Marketplace Accounts Synchronization v3",
					"value": "Get Marketplace Accounts Synchronization v3",
					"action": "Get Marketplace Accounts Synchronization v3",
					"description": "Get current synchronization status between your marketplaces and BeezUP accounts",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/orders/v3/status"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /orders/v3/harvest",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Global"
					],
					"operation": [
						"Harvest All v3"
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
						"Marketplaces Orders v3 Global"
					],
					"operation": [
						"Harvest All v3"
					]
				}
			}
		},
		{
			"displayName": "GET /orders/v3/lov/orderManagementReadyMarketplaceBusinessCode",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Global"
					],
					"operation": [
						"Get Order Management Ready Marketplace Business Code"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "Accept-Language",
			"description": "Indicates that the client accepts the following languages.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"request": {
					"headers": {
						"Accept-Language": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Global"
					],
					"operation": [
						"Get Order Management Ready Marketplace Business Code"
					]
				}
			}
		},
		{
			"displayName": "Store Ids",
			"name": "storeIds",
			"description": "StoredIds to filter",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "storeIds",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Global"
					],
					"operation": [
						"Get Order Management Ready Marketplace Business Code"
					]
				}
			}
		},
		{
			"displayName": "GET /orders/v3/status",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Global"
					],
					"operation": [
						"Get Marketplace Accounts Synchronization v3"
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
						"Marketplaces Orders v3 Global"
					],
					"operation": [
						"Get Marketplace Accounts Synchronization v3"
					]
				}
			}
		},
		{
			"displayName": "Store Ids",
			"name": "storeIds",
			"description": "StoredIds to filter",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "storeIds",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Global"
					],
					"operation": [
						"Get Marketplace Accounts Synchronization v3"
					]
				}
			}
		},
];
