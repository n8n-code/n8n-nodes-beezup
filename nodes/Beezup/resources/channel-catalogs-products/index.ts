import type { INodeProperties } from 'n8n-workflow';

export const channelCatalogsProductsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Products"
					]
				}
			},
			"options": [
				{
					"name": "Get Channel Catalog Product By Channel Catalog",
					"value": "Get Channel Catalog Product By Channel Catalog",
					"action": "Get channel catalog products related to these channel catalogs",
					"description": "Get channel catalog products related to these channel catalogs",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/channelCatalogs/products"
						}
					}
				},
				{
					"name": "Get Channel Catalog Product Info List",
					"value": "Get Channel Catalog Product Info List",
					"action": "Get channel catalog product information list",
					"description": "Get channel catalog product information list",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/channelCatalogs/{{$parameter[\"channelCatalogId\"]}}/products"
						}
					}
				},
				{
					"name": "Get Channel Catalog Products Counters",
					"value": "Get Channel Catalog Products Counters",
					"action": "Get channel catalog products' counters",
					"description": "Get channel catalog products' counters",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/channelCatalogs/{{$parameter[\"channelCatalogId\"]}}/products/counters"
						}
					}
				},
				{
					"name": "Export Channel Catalog Product Info List",
					"value": "Export Channel Catalog Product Info List",
					"action": "Export channel catalog product information list",
					"description": "Export channel catalog product information list",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/channelCatalogs/{{$parameter[\"channelCatalogId\"]}}/products/export"
						}
					}
				},
				{
					"name": "Get Channel Catalog Product Info",
					"value": "Get Channel Catalog Product Info",
					"action": "Get channel catalog product information",
					"description": "Get channel catalog product information",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/channelCatalogs/{{$parameter[\"channelCatalogId\"]}}/products/{{$parameter[\"productId\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /v2/user/channelCatalogs/products",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Products"
					],
					"operation": [
						"Get Channel Catalog Product By Channel Catalog"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Channel Catalog Ids",
			"name": "channelCatalogIds",
			"type": "json",
			"default": "[\n  \"6d6b04de-406b-4539-8e7e-bf3e8da5dfb0\"\n]",
			"description": "The list of channel catalog identifier",
			"routing": {
				"send": {
					"property": "channelCatalogIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Products"
					],
					"operation": [
						"Get Channel Catalog Product By Channel Catalog"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Product ID",
			"name": "productId",
			"type": "string",
			"default": "578419df-1bbf-41a6-96fa-862e42182b67",
			"description": "The product identifier",
			"routing": {
				"send": {
					"property": "productId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Products"
					],
					"operation": [
						"Get Channel Catalog Product By Channel Catalog"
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
						"Channel Catalogs Products"
					],
					"operation": [
						"Get Channel Catalog Product By Channel Catalog"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/channelCatalogs/{channelCatalogId}/products",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Products"
					],
					"operation": [
						"Get Channel Catalog Product Info List"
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
						"Channel Catalogs Products"
					],
					"operation": [
						"Get Channel Catalog Product Info List"
					]
				}
			}
		},
		{
			"displayName": "Catalog Category Filter",
			"name": "catalogCategoryFilter",
			"type": "json",
			"default": "{\n  \"categoryPath\": [\n    \"Maison\",\n    \"Chambre\"\n  ]\n}",
			"routing": {
				"send": {
					"property": "catalogCategoryFilter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Products"
					],
					"operation": [
						"Get Channel Catalog Product Info List"
					]
				}
			}
		},
		{
			"displayName": "Channel Category Filter",
			"name": "channelCategoryFilter",
			"type": "json",
			"default": "{\n  \"categoryPath\": [\n    \"Home\",\n    \"Bedroom\"\n  ]\n}",
			"routing": {
				"send": {
					"property": "channelCategoryFilter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Products"
					],
					"operation": [
						"Get Channel Catalog Product Info List"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Criteria",
			"name": "criteria",
			"type": "json",
			"default": "{\n  \"disabled\": \"false\",\n  \"excluded\": \"false\",\n  \"exist\": \"true\",\n  \"uncategorized\": \"false\"\n}",
			"routing": {
				"send": {
					"property": "criteria",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Products"
					],
					"operation": [
						"Get Channel Catalog Product Info List"
					]
				}
			}
		},
		{
			"displayName": "Overridden",
			"name": "overridden",
			"type": "boolean",
			"default": "true",
			"description": "Search overridden products. If null the filter will not be taken in account.",
			"routing": {
				"send": {
					"property": "overridden",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Products"
					],
					"operation": [
						"Get Channel Catalog Product Info List"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Page Number",
			"name": "pageNumber",
			"type": "number",
			"default": "1",
			"routing": {
				"send": {
					"property": "pageNumber",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Products"
					],
					"operation": [
						"Get Channel Catalog Product Info List"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Page Size",
			"name": "pageSize",
			"type": "number",
			"default": "100",
			"routing": {
				"send": {
					"property": "pageSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Products"
					],
					"operation": [
						"Get Channel Catalog Product Info List"
					]
				}
			}
		},
		{
			"displayName": "Product Filters",
			"name": "productFilters",
			"type": "json",
			"default": "{\n  \"catalogEans\": [\n    null\n  ],\n  \"catalogMpns\": [\n    null\n  ],\n  \"catalogSkus\": [\n    null\n  ],\n  \"channelEans\": [\n    null\n  ],\n  \"channelMpns\": [\n    null\n  ],\n  \"channelSkus\": [\n    null\n  ],\n  \"title\": \"Refrigérateur\"\n}",
			"routing": {
				"send": {
					"property": "productFilters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Products"
					],
					"operation": [
						"Get Channel Catalog Product Info List"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/user/channelCatalogs/{channelCatalogId}/products/counters",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Products"
					],
					"operation": [
						"Get Channel Catalog Products Counters"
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
						"Channel Catalogs Products"
					],
					"operation": [
						"Get Channel Catalog Products Counters"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/channelCatalogs/{channelCatalogId}/products/export",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Products"
					],
					"operation": [
						"Export Channel Catalog Product Info List"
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
						"Channel Catalogs Products"
					],
					"operation": [
						"Export Channel Catalog Product Info List"
					]
				}
			}
		},
		{
			"displayName": "Format",
			"name": "format",
			"required": true,
			"description": "The file type of the exportation",
			"default": "xlsx",
			"type": "options",
			"options": [
				{
					"name": "Xlsx",
					"value": "xlsx"
				},
				{
					"name": "CSV",
					"value": "csv"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "format",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Products"
					],
					"operation": [
						"Export Channel Catalog Product Info List"
					]
				}
			}
		},
		{
			"displayName": "Catalog Category Filter",
			"name": "catalogCategoryFilter",
			"type": "json",
			"default": "{\n  \"categoryPath\": [\n    \"Maison\",\n    \"Chambre\"\n  ]\n}",
			"routing": {
				"send": {
					"property": "catalogCategoryFilter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Products"
					],
					"operation": [
						"Export Channel Catalog Product Info List"
					]
				}
			}
		},
		{
			"displayName": "Channel Category Filter",
			"name": "channelCategoryFilter",
			"type": "json",
			"default": "{\n  \"categoryPath\": [\n    \"Home\",\n    \"Bedroom\"\n  ]\n}",
			"routing": {
				"send": {
					"property": "channelCategoryFilter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Products"
					],
					"operation": [
						"Export Channel Catalog Product Info List"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Criteria",
			"name": "criteria",
			"type": "json",
			"default": "{\n  \"disabled\": \"false\",\n  \"excluded\": \"false\",\n  \"exist\": \"true\",\n  \"uncategorized\": \"false\"\n}",
			"routing": {
				"send": {
					"property": "criteria",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Products"
					],
					"operation": [
						"Export Channel Catalog Product Info List"
					]
				}
			}
		},
		{
			"displayName": "Overridden",
			"name": "overridden",
			"type": "boolean",
			"default": "true",
			"description": "Search overridden products. If null the filter will not be taken in account.",
			"routing": {
				"send": {
					"property": "overridden",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Products"
					],
					"operation": [
						"Export Channel Catalog Product Info List"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Page Number",
			"name": "pageNumber",
			"type": "number",
			"default": "1",
			"routing": {
				"send": {
					"property": "pageNumber",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Products"
					],
					"operation": [
						"Export Channel Catalog Product Info List"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Page Size",
			"name": "pageSize",
			"type": "number",
			"default": "100",
			"routing": {
				"send": {
					"property": "pageSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Products"
					],
					"operation": [
						"Export Channel Catalog Product Info List"
					]
				}
			}
		},
		{
			"displayName": "Product Filters",
			"name": "productFilters",
			"type": "json",
			"default": "{\n  \"catalogEans\": [\n    null\n  ],\n  \"catalogMpns\": [\n    null\n  ],\n  \"catalogSkus\": [\n    null\n  ],\n  \"channelEans\": [\n    null\n  ],\n  \"channelMpns\": [\n    null\n  ],\n  \"channelSkus\": [\n    null\n  ],\n  \"title\": \"Refrigérateur\"\n}",
			"routing": {
				"send": {
					"property": "productFilters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Products"
					],
					"operation": [
						"Export Channel Catalog Product Info List"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/user/channelCatalogs/{channelCatalogId}/products/{productId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Products"
					],
					"operation": [
						"Get Channel Catalog Product Info"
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
						"Channel Catalogs Products"
					],
					"operation": [
						"Get Channel Catalog Product Info"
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
						"Channel Catalogs Products"
					],
					"operation": [
						"Get Channel Catalog Product Info"
					]
				}
			}
		},
];
