import type { INodeProperties } from 'n8n-workflow';

export const channelCatalogsCategoriesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Categories"
					]
				}
			},
			"options": [
				{
					"name": "Get Channel Catalog Categories",
					"value": "Get Channel Catalog Categories",
					"action": "Get channel catalog categories",
					"description": "Get channel catalog categories",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/channelCatalogs/{{$parameter[\"channelCatalogId\"]}}/categories"
						}
					}
				},
				{
					"name": "Configure Channel Catalog Category",
					"value": "Configure Channel Catalog Category",
					"action": "Configure channel catalog category",
					"description": "Configure channel catalog category",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/channelCatalogs/{{$parameter[\"channelCatalogId\"]}}/categories/configure"
						}
					}
				},
				{
					"name": "Disable Channel Catalog Category Mapping",
					"value": "Disable Channel Catalog Category Mapping",
					"action": "Disable a channel catalog category mapping",
					"description": "Disable a channel catalog category mapping",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/channelCatalogs/{{$parameter[\"channelCatalogId\"]}}/categories/disableMapping"
						}
					}
				},
				{
					"name": "Reenable Channel Catalog Category Mapping",
					"value": "Reenable Channel Catalog Category Mapping",
					"action": "Reenable a channel catalog category mapping",
					"description": "Reenable a channel catalog category mapping",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/channelCatalogs/{{$parameter[\"channelCatalogId\"]}}/categories/reenableMapping"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2/user/channelCatalogs/{channelCatalogId}/categories",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Categories"
					],
					"operation": [
						"Get Channel Catalog Categories"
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
						"Channel Catalogs Categories"
					],
					"operation": [
						"Get Channel Catalog Categories"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/channelCatalogs/{channelCatalogId}/categories/configure",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Categories"
					],
					"operation": [
						"Configure Channel Catalog Category"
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
						"Channel Catalogs Categories"
					],
					"operation": [
						"Configure Channel Catalog Category"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Channel Catalog Categories",
			"name": "channelCatalogCategories",
			"type": "json",
			"default": "[\n  {\n    \"autoMapNewSubCategories\": \"true\",\n    \"catalogCategoryPath\": [\n      \"Vêtements\",\n      \"Femmes\",\n      \"Chaussures\"\n    ],\n    \"channelCategoryPath\": [\n      \"Clothing\",\n      \"Women\",\n      \"Shoes\"\n    ],\n    \"costValue\": \"10.21\"\n  }\n]",
			"routing": {
				"send": {
					"property": "channelCatalogCategories",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Categories"
					],
					"operation": [
						"Configure Channel Catalog Category"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Override Sub Category Mappings",
			"name": "overrideSubCategoryMappings",
			"type": "boolean",
			"default": "true",
			"description": "Great feature! In case of mapping to parent channel category, you can ask to override the mapping of all sub channel category to this catalog category path",
			"routing": {
				"send": {
					"property": "overrideSubCategoryMappings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Categories"
					],
					"operation": [
						"Configure Channel Catalog Category"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/channelCatalogs/{channelCatalogId}/categories/disableMapping",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Categories"
					],
					"operation": [
						"Disable Channel Catalog Category Mapping"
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
						"Channel Catalogs Categories"
					],
					"operation": [
						"Disable Channel Catalog Category Mapping"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/channelCatalogs/{channelCatalogId}/categories/reenableMapping",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Categories"
					],
					"operation": [
						"Reenable Channel Catalog Category Mapping"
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
						"Channel Catalogs Categories"
					],
					"operation": [
						"Reenable Channel Catalog Category Mapping"
					]
				}
			}
		},
];
