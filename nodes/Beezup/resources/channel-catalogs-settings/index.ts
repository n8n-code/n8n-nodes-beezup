import type { INodeProperties } from 'n8n-workflow';

export const channelCatalogsSettingsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Settings"
					]
				}
			},
			"options": [
				{
					"name": "Disable Channel Catalog",
					"value": "Disable Channel Catalog",
					"action": "Disable a channel catalog",
					"description": "Disable a channel catalog",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/channelCatalogs/{{$parameter[\"channelCatalogId\"]}}/disable"
						}
					}
				},
				{
					"name": "Enable Channel Catalog",
					"value": "Enable Channel Catalog",
					"action": "Enable a channel catalog",
					"description": "Enable a channel catalog",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/channelCatalogs/{{$parameter[\"channelCatalogId\"]}}/enable"
						}
					}
				},
				{
					"name": "Configure Channel Catalog Cost Settings",
					"value": "Configure Channel Catalog Cost Settings",
					"action": "Configure channel catalog cost settings",
					"description": "Configure channel catalog cost settings",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2/user/channelCatalogs/{{$parameter[\"channelCatalogId\"]}}/settings/cost"
						}
					}
				},
				{
					"name": "Configure Channel Catalog General Settings",
					"value": "Configure Channel Catalog General Settings",
					"action": "Configure channel catalog general settings",
					"description": "Configure channel catalog general settings",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2/user/channelCatalogs/{{$parameter[\"channelCatalogId\"]}}/settings/general"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /v2/user/channelCatalogs/{channelCatalogId}/disable",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Settings"
					],
					"operation": [
						"Disable Channel Catalog"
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
						"Channel Catalogs Settings"
					],
					"operation": [
						"Disable Channel Catalog"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/channelCatalogs/{channelCatalogId}/enable",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Settings"
					],
					"operation": [
						"Enable Channel Catalog"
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
						"Channel Catalogs Settings"
					],
					"operation": [
						"Enable Channel Catalog"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2/user/channelCatalogs/{channelCatalogId}/settings/cost",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Settings"
					],
					"operation": [
						"Configure Channel Catalog Cost Settings"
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
						"Channel Catalogs Settings"
					],
					"operation": [
						"Configure Channel Catalog Cost Settings"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Cost Type",
			"name": "costType",
			"type": "options",
			"default": "Fixed_Global",
			"description": "CPC means cost per click.\nCPA means cost per action.\nYou can have CPC/CPA with a global cost value.\nYou can have CPC/CPA by category the cost value MUST be null\nYou can have global fixed price.\n",
			"options": [
				{
					"name": "CPC Global",
					"value": "CPC_Global"
				},
				{
					"name": "CPA Global",
					"value": "CPA_Global"
				},
				{
					"name": "CPC By Category",
					"value": "CPC_ByCategory"
				},
				{
					"name": "CPA By Category",
					"value": "CPA_ByCategory"
				},
				{
					"name": "Fixed Global",
					"value": "Fixed_Global"
				}
			],
			"routing": {
				"send": {
					"property": "costType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Settings"
					],
					"operation": [
						"Configure Channel Catalog Cost Settings"
					]
				}
			}
		},
		{
			"displayName": "Global Cost Value",
			"name": "globalCostValue",
			"type": "number",
			"default": "10.21",
			"description": "In case of global cost type, you have to indicate the cost value.",
			"routing": {
				"send": {
					"property": "globalCostValue",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Settings"
					],
					"operation": [
						"Configure Channel Catalog Cost Settings"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2/user/channelCatalogs/{channelCatalogId}/settings/general",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Settings"
					],
					"operation": [
						"Configure Channel Catalog General Settings"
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
						"Channel Catalogs Settings"
					],
					"operation": [
						"Configure Channel Catalog General Settings"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Accept To Publish Info",
			"name": "acceptToPublishInfo",
			"type": "boolean",
			"default": "true",
			"description": "If true then you authorize disclosure of my statistics generated from clicks and sales",
			"routing": {
				"send": {
					"property": "acceptToPublishInfo",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Settings"
					],
					"operation": [
						"Configure Channel Catalog General Settings"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Active Beez UP Tracking",
			"name": "activeBeezUPTracking",
			"type": "boolean",
			"default": "true",
			"description": "Activate BeezUP tracking for my statistics (checked by default)",
			"routing": {
				"send": {
					"property": "activeBeezUPTracking",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Settings"
					],
					"operation": [
						"Configure Channel Catalog General Settings"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Do Not Export Out Of Stock Products",
			"name": "doNotExportOutOfStockProducts",
			"type": "boolean",
			"default": "true",
			"description": "Do not export \"out of stock\" products. Note: this option is not taken into account by the counter.\n",
			"routing": {
				"send": {
					"property": "doNotExportOutOfStockProducts",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Settings"
					],
					"operation": [
						"Configure Channel Catalog General Settings"
					]
				}
			}
		},
];
