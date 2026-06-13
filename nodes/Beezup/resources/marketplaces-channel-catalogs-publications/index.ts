import type { INodeProperties } from 'n8n-workflow';

export const marketplacesChannelCatalogsPublicationsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Channel Catalogs Publications"
					]
				}
			},
			"options": [
				{
					"name": "Get Publications",
					"value": "Get Publications",
					"action": "Fetch the publication history for an account, sorted by descending start date",
					"description": "Fetch the publication history for an account, sorted by descending start date",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/marketplaces/channelcatalogs/publications/{{$parameter[\"marketplaceTechnicalCode\"]}}/{{$parameter[\"accountId\"]}}/history"
						}
					}
				},
				{
					"name": "Publish Catalog To Marketplace",
					"value": "Publish Catalog To Marketplace",
					"action": "[PREVIEW] Launch a publication of the catalog to the marketplace",
					"description": "[PREVIEW] Launch a publication of the catalog to the marketplace",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/marketplaces/channelcatalogs/publications/{{$parameter[\"marketplaceTechnicalCode\"]}}/{{$parameter[\"accountId\"]}}/publish"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2/user/marketplaces/channelcatalogs/publications/{marketplaceTechnicalCode}/{accountId}/history",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Channel Catalogs Publications"
					],
					"operation": [
						"Get Publications"
					]
				}
			}
		},
		{
			"displayName": "Marketplace Technical Code",
			"name": "marketplaceTechnicalCode",
			"required": true,
			"description": "Marketplace Technical Code to query (required)",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Channel Catalogs Publications"
					],
					"operation": [
						"Get Publications"
					]
				}
			}
		},
		{
			"displayName": "Account ID",
			"name": "accountId",
			"required": true,
			"description": "Account Id to query (required)",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Channel Catalogs Publications"
					],
					"operation": [
						"Get Publications"
					]
				}
			}
		},
		{
			"displayName": "Channel Catalog ID",
			"name": "channelCatalogId",
			"description": "Channel Catalog Id by which to filter (optional)",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "channelCatalogId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Channel Catalogs Publications"
					],
					"operation": [
						"Get Publications"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "count",
			"description": "Amount of entries to fetch (optional, default set to 10)",
			"default": "10",
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Channel Catalogs Publications"
					],
					"operation": [
						"Get Publications"
					]
				}
			}
		},
		{
			"displayName": "Publication Types",
			"name": "publicationTypes",
			"required": true,
			"description": "Publication types by which to filter (optional)",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "publicationTypes",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Channel Catalogs Publications"
					],
					"operation": [
						"Get Publications"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/marketplaces/channelcatalogs/publications/{marketplaceTechnicalCode}/{accountId}/publish",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Channel Catalogs Publications"
					],
					"operation": [
						"Publish Catalog To Marketplace"
					]
				}
			}
		},
		{
			"displayName": "Marketplace Technical Code",
			"name": "marketplaceTechnicalCode",
			"required": true,
			"description": "Marketplace Technical Code to query (required)",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Channel Catalogs Publications"
					],
					"operation": [
						"Publish Catalog To Marketplace"
					]
				}
			}
		},
		{
			"displayName": "Account ID",
			"name": "accountId",
			"required": true,
			"description": "Account Id to query (required)",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Channel Catalogs Publications"
					],
					"operation": [
						"Publish Catalog To Marketplace"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Feed Type",
			"name": "feedType",
			"type": "options",
			"default": "Offers",
			"description": "The Feed Type",
			"options": [
				{
					"name": "Products",
					"value": "Products"
				},
				{
					"name": "Inventory",
					"value": "Inventory"
				},
				{
					"name": "Pricing",
					"value": "Pricing"
				},
				{
					"name": "Images",
					"value": "Images"
				},
				{
					"name": "Relationships",
					"value": "Relationships"
				},
				{
					"name": "Unpublish",
					"value": "Unpublish"
				},
				{
					"name": "Offers",
					"value": "Offers"
				}
			],
			"routing": {
				"send": {
					"property": "feedType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Channel Catalogs Publications"
					],
					"operation": [
						"Publish Catalog To Marketplace"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Publication Strategy Kind",
			"name": "publicationStrategyKind",
			"type": "options",
			"default": "Delta",
			"description": "Define the publication strategy kind, for that you have 2 choices \n* Delta - This is the recommanded publication strategy kind, this strategy will push to the marketplace only the difference between your catalog and the previous published feeds done by BeezUP. \n* Full - If you want to force the publication of all your catalog feeds to the marketplace. \n      !WARNING! Depending to the marketplace this operation will purge the existing offers on the marketplace that are not in the catalog or unknown from the publication feed referential.\n",
			"options": [
				{
					"name": "Delta",
					"value": "Delta"
				},
				{
					"name": "Full",
					"value": "Full"
				}
			],
			"routing": {
				"send": {
					"property": "publicationStrategyKind",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Channel Catalogs Publications"
					],
					"operation": [
						"Publish Catalog To Marketplace"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "With Unpublish",
			"name": "withUnpublish",
			"type": "boolean",
			"default": true,
			"description": "In full publication strategy kind, for some marktetplace, you can ask to unpublish or not your existing feeds on the markeptlace absent from your exported catalog.",
			"routing": {
				"send": {
					"property": "withUnpublish",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Channel Catalogs Publications"
					],
					"operation": [
						"Publish Catalog To Marketplace"
					]
				}
			}
		},
];
