import type { INodeProperties } from 'n8n-workflow';

export const analyticsOptimisationsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Optimisations"
					]
				}
			},
			"options": [
				{
					"name": "Optimise All",
					"value": "Optimise All",
					"action": "Optimise all products",
					"description": "/!\\ WARNING /!\\ \\\nApply the operation on every product related to this request. \\\nThis operation is used at the bottom of the analytics page result.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/analytics/{{$parameter[\"storeId\"]}}/optimisations/all/{{$parameter[\"actionName\"]}}"
						}
					}
				},
				{
					"name": "Optimise By Category",
					"value": "Optimise By Category",
					"action": "Optimise products by category",
					"description": "/!\\ WARNING /!\\ \\\nThis operation will reenable or disable products's category for every channel indicated in the body.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/analytics/{{$parameter[\"storeId\"]}}/optimisations/bycategory/{{$parameter[\"catalogCategoryId\"]}}/{{$parameter[\"actionName\"]}}"
						}
					}
				},
				{
					"name": "Optimise By Channel",
					"value": "Optimise By Channel",
					"action": "Optimise products by channel",
					"description": "/!\\ WARNING /!\\ \\\nApply the operation on every product on this channel.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/analytics/{{$parameter[\"storeId\"]}}/optimisations/bychannel/{{$parameter[\"channelId\"]}}/{{$parameter[\"actionName\"]}}"
						}
					}
				},
				{
					"name": "Optimise By Product",
					"value": "Optimise By Product",
					"action": "Optimise product",
					"description": "/!\\ WARNING /!\\ \\\nThis operation will reenable or disable this product for every channel indicated in the body.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/analytics/{{$parameter[\"storeId\"]}}/optimisations/byproduct/{{$parameter[\"productId\"]}}/{{$parameter[\"actionName\"]}}"
						}
					}
				},
				{
					"name": "Copy Optimisation",
					"value": "Copy Optimisation",
					"action": "Copy product optimisations between 2 channels",
					"description": "Copy product optimisations between 2 channels",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/analytics/{{$parameter[\"storeId\"]}}/optimisations/copy"
						}
					}
				},
				{
					"name": "Optimise",
					"value": "Optimise",
					"action": "Optimise products by page",
					"description": "/!\\ WARNING /!\\ \\\nApply the operation on every product related to this request. \\\nThis operation is used at the bottom of the analytics page result.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/analytics/{{$parameter[\"storeId\"]}}/optimisations/{{$parameter[\"actionName\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /v2/user/analytics/{storeId}/optimisations/all/{actionName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Optimisations"
					],
					"operation": [
						"Optimise All"
					]
				}
			}
		},
		{
			"displayName": "Store ID",
			"name": "storeId",
			"required": true,
			"description": "Your store identifier",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Optimisations"
					],
					"operation": [
						"Optimise All"
					]
				}
			}
		},
		{
			"displayName": "Action Name",
			"name": "actionName",
			"required": true,
			"default": "reenable",
			"type": "options",
			"options": [
				{
					"name": "Reenable",
					"value": "reenable"
				},
				{
					"name": "Disable",
					"value": "disable"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Optimisations"
					],
					"operation": [
						"Optimise All"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/analytics/{storeId}/optimisations/all/{actionName}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Optimisations"
					],
					"operation": [
						"Optimise All"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/analytics/{storeId}/optimisations/bycategory/{catalogCategoryId}/{actionName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Optimisations"
					],
					"operation": [
						"Optimise By Category"
					]
				}
			}
		},
		{
			"displayName": "Store ID",
			"name": "storeId",
			"required": true,
			"description": "Your store identifier",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Optimisations"
					],
					"operation": [
						"Optimise By Category"
					]
				}
			}
		},
		{
			"displayName": "Catalog Category ID",
			"name": "catalogCategoryId",
			"required": true,
			"description": "The category identifier concerned by this optimisation",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Optimisations"
					],
					"operation": [
						"Optimise By Category"
					]
				}
			}
		},
		{
			"displayName": "Action Name",
			"name": "actionName",
			"required": true,
			"default": "reenable",
			"type": "options",
			"options": [
				{
					"name": "Reenable",
					"value": "reenable"
				},
				{
					"name": "Disable",
					"value": "disable"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Optimisations"
					],
					"operation": [
						"Optimise By Category"
					]
				}
			}
		},
		{
			"displayName": "Body",
			"name": "body",
			"type": "string",
			"default": "",
			"routing": {
				"request": {
					"body": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Optimisations"
					],
					"operation": [
						"Optimise By Category"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/analytics/{storeId}/optimisations/bychannel/{channelId}/{actionName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Optimisations"
					],
					"operation": [
						"Optimise By Channel"
					]
				}
			}
		},
		{
			"displayName": "Store ID",
			"name": "storeId",
			"required": true,
			"description": "Your store identifier",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Optimisations"
					],
					"operation": [
						"Optimise By Channel"
					]
				}
			}
		},
		{
			"displayName": "Channel ID",
			"name": "channelId",
			"required": true,
			"description": "The channel identifier concerned by this optimisation",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Optimisations"
					],
					"operation": [
						"Optimise By Channel"
					]
				}
			}
		},
		{
			"displayName": "Action Name",
			"name": "actionName",
			"required": true,
			"default": "reenable",
			"type": "options",
			"options": [
				{
					"name": "Reenable",
					"value": "reenable"
				},
				{
					"name": "Disable",
					"value": "disable"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Optimisations"
					],
					"operation": [
						"Optimise By Channel"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/analytics/{storeId}/optimisations/byproduct/{productId}/{actionName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Optimisations"
					],
					"operation": [
						"Optimise By Product"
					]
				}
			}
		},
		{
			"displayName": "Store ID",
			"name": "storeId",
			"required": true,
			"description": "Your store identifier",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Optimisations"
					],
					"operation": [
						"Optimise By Product"
					]
				}
			}
		},
		{
			"displayName": "Product ID",
			"name": "productId",
			"required": true,
			"description": "The product identifier concerned by this optimisation",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Optimisations"
					],
					"operation": [
						"Optimise By Product"
					]
				}
			}
		},
		{
			"displayName": "Action Name",
			"name": "actionName",
			"required": true,
			"default": "reenable",
			"type": "options",
			"options": [
				{
					"name": "Reenable",
					"value": "reenable"
				},
				{
					"name": "Disable",
					"value": "disable"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Optimisations"
					],
					"operation": [
						"Optimise By Product"
					]
				}
			}
		},
		{
			"displayName": "Body",
			"name": "body",
			"type": "string",
			"default": "",
			"routing": {
				"request": {
					"body": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Optimisations"
					],
					"operation": [
						"Optimise By Product"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/analytics/{storeId}/optimisations/copy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Optimisations"
					],
					"operation": [
						"Copy Optimisation"
					]
				}
			}
		},
		{
			"displayName": "Store ID",
			"name": "storeId",
			"required": true,
			"description": "Your store identifier",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Optimisations"
					],
					"operation": [
						"Copy Optimisation"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Channel ID Source",
			"name": "channelIdSource",
			"type": "string",
			"default": "2dc136a7-0d3d-4cc9-a825-a28a42c53e28",
			"description": "The channel identifier",
			"routing": {
				"send": {
					"property": "channelIdSource",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Optimisations"
					],
					"operation": [
						"Copy Optimisation"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Channel ID Target",
			"name": "channelIdTarget",
			"type": "string",
			"default": "2dc136a7-0d3d-4cc9-a825-a28a42c53e28",
			"description": "The channel identifier",
			"routing": {
				"send": {
					"property": "channelIdTarget",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Optimisations"
					],
					"operation": [
						"Copy Optimisation"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Keep Existing Optimisation",
			"name": "keepExistingOptimisation",
			"type": "boolean",
			"default": "false",
			"description": "If true the existing optimisation will be kept",
			"routing": {
				"send": {
					"property": "keepExistingOptimisation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Optimisations"
					],
					"operation": [
						"Copy Optimisation"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/analytics/{storeId}/optimisations/{actionName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Optimisations"
					],
					"operation": [
						"Optimise"
					]
				}
			}
		},
		{
			"displayName": "Store ID",
			"name": "storeId",
			"required": true,
			"description": "Your store identifier",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Optimisations"
					],
					"operation": [
						"Optimise"
					]
				}
			}
		},
		{
			"displayName": "Action Name",
			"name": "actionName",
			"required": true,
			"default": "reenable",
			"type": "options",
			"options": [
				{
					"name": "Reenable",
					"value": "reenable"
				},
				{
					"name": "Disable",
					"value": "disable"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Optimisations"
					],
					"operation": [
						"Optimise"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/analytics/{storeId}/optimisations/{actionName}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Optimisations"
					],
					"operation": [
						"Optimise"
					]
				}
			}
		},
];
