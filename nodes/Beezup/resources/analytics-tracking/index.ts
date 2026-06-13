import type { INodeProperties } from 'n8n-workflow';

export const analyticsTrackingDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Tracking"
					]
				}
			},
			"options": [
				{
					"name": "Get Tracking Status",
					"value": "Get Tracking Status",
					"action": "Get the global synchronization status of clicks and orders",
					"description": "Clicks and orders are eventually consistent. \\\nThis operation gets the current global state of projections.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/analytics/tracking/status"
						}
					}
				},
				{
					"name": "Get Store Tracked Clicks",
					"value": "Get Store Tracked Clicks",
					"action": "Get the latest tracked clicks",
					"description": "Get the latest tracked clicks",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/analytics/{{$parameter[\"storeId\"]}}/tracking/clicks"
						}
					}
				},
				{
					"name": "Get Store Tracked External Orders",
					"value": "Get Store Tracked External Orders",
					"action": "Get the latest tracked external orders",
					"description": "Get the latest tracked external orders",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/analytics/{{$parameter[\"storeId\"]}}/tracking/externalorders"
						}
					}
				},
				{
					"name": "Get Store Tracked Orders",
					"value": "Get Store Tracked Orders",
					"action": "Get the latest tracked orders",
					"description": "Get the latest tracked orders",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/analytics/{{$parameter[\"storeId\"]}}/tracking/orders"
						}
					}
				},
				{
					"name": "Get Store Tracking Status",
					"value": "Get Store Tracking Status",
					"action": "Get the synchronization status of clicks and orders of a store",
					"description": "Clicks and orders are eventually consistent. \\\nThis operation gets the current state of projections for a store.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/analytics/{{$parameter[\"storeId\"]}}/tracking/status"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2/user/analytics/tracking/status",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Tracking"
					],
					"operation": [
						"Get Tracking Status"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/user/analytics/{storeId}/tracking/clicks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Tracking"
					],
					"operation": [
						"Get Store Tracked Clicks"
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
						"Analytics Tracking"
					],
					"operation": [
						"Get Store Tracked Clicks"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "count",
			"description": "The amount of clicks to retrieve",
			"default": "100",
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
						"Analytics Tracking"
					],
					"operation": [
						"Get Store Tracked Clicks"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/user/analytics/{storeId}/tracking/externalorders",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Tracking"
					],
					"operation": [
						"Get Store Tracked External Orders"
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
						"Analytics Tracking"
					],
					"operation": [
						"Get Store Tracked External Orders"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "count",
			"description": "The amount of external orders to retrieve",
			"default": "100",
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
						"Analytics Tracking"
					],
					"operation": [
						"Get Store Tracked External Orders"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/user/analytics/{storeId}/tracking/orders",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Tracking"
					],
					"operation": [
						"Get Store Tracked Orders"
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
						"Analytics Tracking"
					],
					"operation": [
						"Get Store Tracked Orders"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "count",
			"description": "The amount of orders to retrieve",
			"default": "100",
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
						"Analytics Tracking"
					],
					"operation": [
						"Get Store Tracked Orders"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/user/analytics/{storeId}/tracking/status",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Tracking"
					],
					"operation": [
						"Get Store Tracking Status"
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
						"Analytics Tracking"
					],
					"operation": [
						"Get Store Tracking Status"
					]
				}
			}
		},
];
