import type { INodeProperties } from 'n8n-workflow';

export const channelCatalogsProductsOverridesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Products Overrides"
					]
				}
			},
			"options": [
				{
					"name": "Override Channel Catalog Product Values",
					"value": "Override Channel Catalog Product Values",
					"action": "Override channel catalog product values",
					"description": "Override channel catalog product values",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2/user/channelCatalogs/{{$parameter[\"channelCatalogId\"]}}/products/{{$parameter[\"productId\"]}}/overrides"
						}
					}
				},
				{
					"name": "Get Channel Catalog Product Value Override Copy",
					"value": "Get Channel Catalog Product Value Override Copy",
					"action": "Get channel catalog product value override compatibilities status",
					"description": "Get channel catalog product value override compatibilities status",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/channelCatalogs/{{$parameter[\"channelCatalogId\"]}}/products/{{$parameter[\"productId\"]}}/overrides/copy"
						}
					}
				},
				{
					"name": "Configure Channel Catalog Product Value Override Copy",
					"value": "Configure Channel Catalog Product Value Override Copy",
					"action": "Copy channel catalog product value override",
					"description": "Copy channel catalog product value override",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/channelCatalogs/{{$parameter[\"channelCatalogId\"]}}/products/{{$parameter[\"productId\"]}}/overrides/copy"
						}
					}
				},
				{
					"name": "Delete Channel Catalog Product Value Override",
					"value": "Delete Channel Catalog Product Value Override",
					"action": "Delete a specific channel catalog product value override",
					"description": "Delete a specific channel catalog product value override",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2/user/channelCatalogs/{{$parameter[\"channelCatalogId\"]}}/products/{{$parameter[\"productId\"]}}/overrides/{{$parameter[\"channelColumnId\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "PUT /v2/user/channelCatalogs/{channelCatalogId}/products/{productId}/overrides",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Products Overrides"
					],
					"operation": [
						"Override Channel Catalog Product Values"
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
						"Channel Catalogs Products Overrides"
					],
					"operation": [
						"Override Channel Catalog Product Values"
					]
				}
			}
		},
		{
			"displayName": "Product ID",
			"name": "productId",
			"required": true,
			"description": "The product identifier",
			"default": "578419df-1bbf-41a6-96fa-862e42182b67",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Products Overrides"
					],
					"operation": [
						"Override Channel Catalog Product Values"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/user/channelCatalogs/{channelCatalogId}/products/{productId}/overrides/copy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Products Overrides"
					],
					"operation": [
						"Get Channel Catalog Product Value Override Copy"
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
						"Channel Catalogs Products Overrides"
					],
					"operation": [
						"Get Channel Catalog Product Value Override Copy"
					]
				}
			}
		},
		{
			"displayName": "Product ID",
			"name": "productId",
			"required": true,
			"description": "The product identifier",
			"default": "578419df-1bbf-41a6-96fa-862e42182b67",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Products Overrides"
					],
					"operation": [
						"Get Channel Catalog Product Value Override Copy"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/channelCatalogs/{channelCatalogId}/products/{productId}/overrides/copy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Products Overrides"
					],
					"operation": [
						"Configure Channel Catalog Product Value Override Copy"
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
						"Channel Catalogs Products Overrides"
					],
					"operation": [
						"Configure Channel Catalog Product Value Override Copy"
					]
				}
			}
		},
		{
			"displayName": "Product ID",
			"name": "productId",
			"required": true,
			"description": "The product identifier",
			"default": "578419df-1bbf-41a6-96fa-862e42182b67",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Products Overrides"
					],
					"operation": [
						"Configure Channel Catalog Product Value Override Copy"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v2/user/channelCatalogs/{channelCatalogId}/products/{productId}/overrides/{channelColumnId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Products Overrides"
					],
					"operation": [
						"Delete Channel Catalog Product Value Override"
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
						"Channel Catalogs Products Overrides"
					],
					"operation": [
						"Delete Channel Catalog Product Value Override"
					]
				}
			}
		},
		{
			"displayName": "Product ID",
			"name": "productId",
			"required": true,
			"description": "The product identifier",
			"default": "578419df-1bbf-41a6-96fa-862e42182b67",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Products Overrides"
					],
					"operation": [
						"Delete Channel Catalog Product Value Override"
					]
				}
			}
		},
		{
			"displayName": "Channel Column ID",
			"name": "channelColumnId",
			"required": true,
			"description": "The channel column identifier",
			"default": "8a76f06a-fefc-4c0d-bcfe-b210f1482977",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Products Overrides"
					],
					"operation": [
						"Delete Channel Catalog Product Value Override"
					]
				}
			}
		},
];
