import type { INodeProperties } from 'n8n-workflow';

export const marketplacesChannelCatalogsSettingsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Channel Catalogs Settings"
					]
				}
			},
			"options": [
				{
					"name": "Get Channel Catalog Marketplace Properties",
					"value": "Get Channel Catalog Marketplace Properties",
					"action": "Get the marketplace properties for a channel catalog",
					"description": "Get the marketplace properties for a channel catalog",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/marketplaces/channelcatalogs/{{$parameter[\"channelCatalogId\"]}}/properties"
						}
					}
				},
				{
					"name": "Get Channel Catalog Marketplace Settings",
					"value": "Get Channel Catalog Marketplace Settings",
					"action": "Get the marketplace settings for a channel catalog",
					"description": "Get the marketplace settings for a channel catalog",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/marketplaces/channelcatalogs/{{$parameter[\"channelCatalogId\"]}}/settings"
						}
					}
				},
				{
					"name": "Set Channel Catalog Marketplace Settings",
					"value": "Set Channel Catalog Marketplace Settings",
					"action": "Save new marketplace settings for a channel catalog",
					"description": "Allow you to configure your marketplace settings.\nPartial update accepted.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/marketplaces/channelcatalogs/{{$parameter[\"channelCatalogId\"]}}/settings"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2/user/marketplaces/channelcatalogs/{channelCatalogId}/properties",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Channel Catalogs Settings"
					],
					"operation": [
						"Get Channel Catalog Marketplace Properties"
					]
				}
			}
		},
		{
			"displayName": "Channel Catalog ID",
			"name": "channelCatalogId",
			"required": true,
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Channel Catalogs Settings"
					],
					"operation": [
						"Get Channel Catalog Marketplace Properties"
					]
				}
			}
		},
		{
			"displayName": "Redirection Page URL",
			"name": "redirectionPageUrl",
			"required": true,
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "redirectionPageUrl",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Channel Catalogs Settings"
					],
					"operation": [
						"Get Channel Catalog Marketplace Properties"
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
						"Marketplaces Channel Catalogs Settings"
					],
					"operation": [
						"Get Channel Catalog Marketplace Properties"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/user/marketplaces/channelcatalogs/{channelCatalogId}/settings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Channel Catalogs Settings"
					],
					"operation": [
						"Get Channel Catalog Marketplace Settings"
					]
				}
			}
		},
		{
			"displayName": "Channel Catalog ID",
			"name": "channelCatalogId",
			"required": true,
			"description": "Channel Catalog Id to query (required)",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Channel Catalogs Settings"
					],
					"operation": [
						"Get Channel Catalog Marketplace Settings"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/marketplaces/channelcatalogs/{channelCatalogId}/settings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Channel Catalogs Settings"
					],
					"operation": [
						"Set Channel Catalog Marketplace Settings"
					]
				}
			}
		},
		{
			"displayName": "Channel Catalog ID",
			"name": "channelCatalogId",
			"required": true,
			"description": "Channel Catalog Id to query",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Channel Catalogs Settings"
					],
					"operation": [
						"Set Channel Catalog Marketplace Settings"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Settings",
			"name": "settings",
			"type": "json",
			"default": "[\n  {\n    \"name\": \"Country\",\n    \"values\": [\n      \"FR\"\n    ]\n  },\n  {\n    \"name\": \"Currency\",\n    \"values\": [\n      \"EUR\"\n    ]\n  },\n  {\n    \"name\": \"ListingDuration\",\n    \"values\": [\n      \"GTC\"\n    ]\n  },\n  {\n    \"name\": \"PaymentMethods\",\n    \"values\": [\n      \"CCAccepted\"\n    ]\n  },\n  {\n    \"name\": \"PayPalEmailAddress\",\n    \"values\": [\n      \"pascal@ixeoline.com\"\n    ]\n  },\n  {\n    \"name\": \"PostalCode\",\n    \"values\": [\n      \"69630\"\n    ]\n  },\n  {\n    \"name\": \"RefundOption\",\n    \"values\": [\n      \"MoneyBackOrExchange\"\n    ]\n  },\n  {\n    \"name\": \"ReturnsAcceptedOption\",\n    \"values\": [\n      \"ReturnsAccepted\"\n    ]\n  },\n  {\n    \"name\": \"ReturnsWithinOption\",\n    \"values\": [\n      \"Days_10\"\n    ]\n  },\n  {\n    \"name\": \"ShippingCostPaidByOption\",\n    \"values\": [\n      \"Buyer\"\n    ]\n  },\n  {\n    \"name\": \"ShippingService\",\n    \"values\": [\n      \"FR_ColiposteColissimo\"\n    ]\n  }\n]",
			"routing": {
				"send": {
					"property": "settings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Channel Catalogs Settings"
					],
					"operation": [
						"Set Channel Catalog Marketplace Settings"
					]
				}
			}
		},
];
