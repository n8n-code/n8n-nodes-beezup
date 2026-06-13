import type { INodeProperties } from 'n8n-workflow';

export const channelCatalogsExportationsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Exportations"
					]
				}
			},
			"options": [
				{
					"name": "Get Channel Catalog Exportation Cache Info",
					"value": "Get Channel Catalog Exportation Cache Info",
					"action": "Get the exportation cache information",
					"description": "Get the exportation cache information",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/channelCatalogs/{{$parameter[\"channelCatalogId\"]}}/exportations/cache"
						}
					}
				},
				{
					"name": "Clear Channel Catalog Exportation Cache",
					"value": "Clear Channel Catalog Exportation Cache",
					"action": "Clear the exportation cache",
					"description": "Clear the exportation cache",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/channelCatalogs/{{$parameter[\"channelCatalogId\"]}}/exportations/cache/clear"
						}
					}
				},
				{
					"name": "Get Channel Catalog Exportation History",
					"value": "Get Channel Catalog Exportation History",
					"action": "Get the exportation history",
					"description": "Get the exportation history",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/channelCatalogs/{{$parameter[\"channelCatalogId\"]}}/exportations/history"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2/user/channelCatalogs/{channelCatalogId}/exportations/cache",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Exportations"
					],
					"operation": [
						"Get Channel Catalog Exportation Cache Info"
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
						"Channel Catalogs Exportations"
					],
					"operation": [
						"Get Channel Catalog Exportation Cache Info"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/channelCatalogs/{channelCatalogId}/exportations/cache/clear",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Exportations"
					],
					"operation": [
						"Clear Channel Catalog Exportation Cache"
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
						"Channel Catalogs Exportations"
					],
					"operation": [
						"Clear Channel Catalog Exportation Cache"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/user/channelCatalogs/{channelCatalogId}/exportations/history",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Exportations"
					],
					"operation": [
						"Get Channel Catalog Exportation History"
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
						"Channel Catalogs Exportations"
					],
					"operation": [
						"Get Channel Catalog Exportation History"
					]
				}
			}
		},
		{
			"displayName": "Page Number",
			"name": "pageNumber",
			"required": true,
			"description": "The page number you want to get",
			"default": "1",
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageNumber",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Exportations"
					],
					"operation": [
						"Get Channel Catalog Exportation History"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"required": true,
			"description": "The entry count you want to get",
			"default": "25",
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Exportations"
					],
					"operation": [
						"Get Channel Catalog Exportation History"
					]
				}
			}
		},
];
