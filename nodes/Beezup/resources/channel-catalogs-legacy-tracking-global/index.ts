import type { INodeProperties } from 'n8n-workflow';

export const channelCatalogsLegacyTrackingGlobalDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Legacy Tracking Global"
					]
				}
			},
			"options": [
				{
					"name": "Get Legacy Tracking Channel Catalogs",
					"value": "Get Legacy Tracking Channel Catalogs",
					"action": "List all your current channel catalogs configured to use legacy tracking format",
					"description": "List all your current channel catalogs configured to use legacy tracking format",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/legacyTracking/channelCatalogs/"
						}
					}
				},
				{
					"name": "Get Legacy Tracking Channel Catalog",
					"value": "Get Legacy Tracking Channel Catalog",
					"action": "Get the channel catalog configured to use legacy tracking format information",
					"description": "Get the channel catalog configured to use legacy tracking format information",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/legacyTracking/channelCatalogs/{{$parameter[\"channelCatalogId\"]}}"
						}
					}
				},
				{
					"name": "Migrate Legacy Tracking Channel Catalog",
					"value": "Migrate Legacy Tracking Channel Catalog",
					"action": "Migrate a channel catalog to current tracking format",
					"description": "Migrate a channel catalog to current tracking format",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/legacyTracking/channelCatalogs/{{$parameter[\"channelCatalogId\"]}}/migrate"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2/user/legacyTracking/channelCatalogs/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Legacy Tracking Global"
					],
					"operation": [
						"Get Legacy Tracking Channel Catalogs"
					]
				}
			}
		},
		{
			"displayName": "Store ID",
			"name": "storeId",
			"description": "The store identifier",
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
						"Channel Catalogs Legacy Tracking Global"
					],
					"operation": [
						"Get Legacy Tracking Channel Catalogs"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/user/legacyTracking/channelCatalogs/{channelCatalogId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Legacy Tracking Global"
					],
					"operation": [
						"Get Legacy Tracking Channel Catalog"
					]
				}
			}
		},
		{
			"displayName": "Channel Catalog ID",
			"name": "channelCatalogId",
			"required": true,
			"description": "The channel catalog identifier",
			"default": "6d6b04de-406b-4539-8e7e-bf3e8da5dfb0",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Legacy Tracking Global"
					],
					"operation": [
						"Get Legacy Tracking Channel Catalog"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/legacyTracking/channelCatalogs/{channelCatalogId}/migrate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Legacy Tracking Global"
					],
					"operation": [
						"Migrate Legacy Tracking Channel Catalog"
					]
				}
			}
		},
		{
			"displayName": "Channel Catalog ID",
			"name": "channelCatalogId",
			"required": true,
			"description": "The channel catalog identifier",
			"default": "6d6b04de-406b-4539-8e7e-bf3e8da5dfb0",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Legacy Tracking Global"
					],
					"operation": [
						"Migrate Legacy Tracking Channel Catalog"
					]
				}
			}
		},
];
