import type { INodeProperties } from 'n8n-workflow';

export const channelCatalogsProductsOptimisationDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Products Optimisation"
					]
				}
			},
			"options": [
				{
					"name": "Disable Channel Catalog Product",
					"value": "Disable Channel Catalog Product",
					"action": "Disable channel catalog product",
					"description": "By default a all your catalog products are exposed to the channel.\nYou can disable a product by using this operation.\n/!\\ In case of massive optimisation we recommand you to use the analytics api\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/channelCatalogs/{{$parameter[\"channelCatalogId\"]}}/products/{{$parameter[\"productId\"]}}/disable"
						}
					}
				},
				{
					"name": "Reenable Channel Catalog Product",
					"value": "Reenable Channel Catalog Product",
					"action": "Reenable channel catalog product",
					"description": "By default a all your catalog products are exposed to the channel.\nYou can reenable a product by using this operation.\n/!\\ In case of massive optimisation we recommand you to use the analytics api\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/channelCatalogs/{{$parameter[\"channelCatalogId\"]}}/products/{{$parameter[\"productId\"]}}/reenable"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /v2/user/channelCatalogs/{channelCatalogId}/products/{productId}/disable",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Products Optimisation"
					],
					"operation": [
						"Disable Channel Catalog Product"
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
						"Channel Catalogs Products Optimisation"
					],
					"operation": [
						"Disable Channel Catalog Product"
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
						"Channel Catalogs Products Optimisation"
					],
					"operation": [
						"Disable Channel Catalog Product"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/channelCatalogs/{channelCatalogId}/products/{productId}/reenable",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Products Optimisation"
					],
					"operation": [
						"Reenable Channel Catalog Product"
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
						"Channel Catalogs Products Optimisation"
					],
					"operation": [
						"Reenable Channel Catalog Product"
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
						"Channel Catalogs Products Optimisation"
					],
					"operation": [
						"Reenable Channel Catalog Product"
					]
				}
			}
		},
];
