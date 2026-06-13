import type { INodeProperties } from 'n8n-workflow';

export const channelCatalogsGlobalDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Global"
					]
				}
			},
			"options": [
				{
					"name": "Get Channel Catalogs",
					"value": "Get Channel Catalogs",
					"action": "List all your current channel catalogs",
					"description": "List all your current channel catalogs",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/channelCatalogs/"
						}
					}
				},
				{
					"name": "Add Channel Catalog",
					"value": "Add Channel Catalog",
					"action": "Add a new channel catalog",
					"description": "Add a new channel catalog",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/channelCatalogs/"
						}
					}
				},
				{
					"name": "Get Channel Catalog Filter Operators",
					"value": "Get Channel Catalog Filter Operators",
					"action": "Get channel catalog filter operators",
					"description": "Get channel catalog filter operators",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/channelCatalogs/filterOperators"
						}
					}
				},
				{
					"name": "Delete Channel Catalog",
					"value": "Delete Channel Catalog",
					"action": "Delete the channel catalog",
					"description": "Delete the channel catalog",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2/user/channelCatalogs/{{$parameter[\"channelCatalogId\"]}}"
						}
					}
				},
				{
					"name": "Get Channel Catalog",
					"value": "Get Channel Catalog",
					"action": "Get the channel catalog information",
					"description": "Get the channel catalog information",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/channelCatalogs/{{$parameter[\"channelCatalogId\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2/user/channelCatalogs/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Global"
					],
					"operation": [
						"Get Channel Catalogs"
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
						"Channel Catalogs Global"
					],
					"operation": [
						"Get Channel Catalogs"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/channelCatalogs/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Global"
					],
					"operation": [
						"Add Channel Catalog"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Channel ID",
			"name": "channelId",
			"type": "string",
			"default": "2dc136a7-0d3d-4cc9-a825-a28a42c53e28",
			"description": "The channel identifier",
			"routing": {
				"send": {
					"property": "channelId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Global"
					],
					"operation": [
						"Add Channel Catalog"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Store ID",
			"name": "storeId",
			"type": "string",
			"default": "64f43358-63a1-47f7-97ec-0301fc39956b",
			"description": "The store identifier",
			"routing": {
				"send": {
					"property": "storeId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Global"
					],
					"operation": [
						"Add Channel Catalog"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/user/channelCatalogs/filterOperators",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Global"
					],
					"operation": [
						"Get Channel Catalog Filter Operators"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v2/user/channelCatalogs/{channelCatalogId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Global"
					],
					"operation": [
						"Delete Channel Catalog"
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
						"Channel Catalogs Global"
					],
					"operation": [
						"Delete Channel Catalog"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/user/channelCatalogs/{channelCatalogId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Global"
					],
					"operation": [
						"Get Channel Catalog"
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
						"Channel Catalogs Global"
					],
					"operation": [
						"Get Channel Catalog"
					]
				}
			}
		},
];
