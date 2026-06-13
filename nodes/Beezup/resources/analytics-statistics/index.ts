import type { INodeProperties } from 'n8n-workflow';

export const analyticsStatisticsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Statistics"
					]
				}
			},
			"options": [
				{
					"name": "Get Store Report By Day Per Store",
					"value": "Get Store Report By Day Per Store",
					"action": "Get the report by day for a StoreId",
					"description": "Get the report by day for a StoreId",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/analytics/reports/byday"
						}
					}
				},
				{
					"name": "Get Store Report By Category",
					"value": "Get Store Report By Category",
					"action": "Get the report by category",
					"description": "Get the report by category",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/analytics/{{$parameter[\"storeId\"]}}/reports/bycategory"
						}
					}
				},
				{
					"name": "Get Store Report By Channel",
					"value": "Get Store Report By Channel",
					"action": "Get the report by channel",
					"description": "Get the report by channel",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/analytics/{{$parameter[\"storeId\"]}}/reports/bychannel"
						}
					}
				},
				{
					"name": "Get Store Report By Day",
					"value": "Get Store Report By Day",
					"action": "Get the report by day for a StoreId",
					"description": "Get the report by day for a StoreId",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/analytics/{{$parameter[\"storeId\"]}}/reports/byday"
						}
					}
				},
				{
					"name": "Get Store Report By Product",
					"value": "Get Store Report By Product",
					"action": "Get the report by product",
					"description": "Get the report by product",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/analytics/{{$parameter[\"storeId\"]}}/reports/byproduct"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /v2/user/analytics/reports/byday",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Statistics"
					],
					"operation": [
						"Get Store Report By Day Per Store"
					]
				}
			}
		},
		{
			"displayName": "Advanced Filters",
			"name": "advancedFilters",
			"type": "json",
			"default": "{\n  \"globalMarginPercent\": \"10\",\n  \"linkClickToOrderMaxDay\": \"5\",\n  \"linkClickToOrderType\": \"OnClickDate\",\n  \"marginType\": \"Global\",\n  \"onlyDirectSales\": \"true\",\n  \"onlyPaymentValidatedOrders\": \"true\",\n  \"performanceIndicatorFormula\": {\n    \"firstParameter\": \"Cost\",\n    \"operatorName\": \"Multiply\",\n    \"secondParamter\": \"ROI\",\n    \"thirdParameter\": \"100\"\n  }\n}",
			"routing": {
				"send": {
					"property": "advancedFilters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Statistics"
					],
					"operation": [
						"Get Store Report By Day Per Store"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Begin Period Utc Date",
			"name": "beginPeriodUtcDate",
			"type": "string",
			"default": "2006-11-20T00:00:00Z",
			"description": "The begin date of the period for the report",
			"routing": {
				"send": {
					"property": "beginPeriodUtcDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Statistics"
					],
					"operation": [
						"Get Store Report By Day Per Store"
					]
				}
			}
		},
		{
			"displayName": "Catalog Category ID",
			"name": "catalogCategoryId",
			"type": "string",
			"default": "81a058a6-0451-4b79-84ef-94c58d0ed4ac",
			"description": "The catalog category identifier",
			"routing": {
				"send": {
					"property": "catalogCategoryId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Statistics"
					],
					"operation": [
						"Get Store Report By Day Per Store"
					]
				}
			}
		},
		{
			"displayName": "Channel Ids",
			"name": "channelIds",
			"type": "json",
			"default": "[\n  \"2dc136a7-0d3d-4cc9-a825-a28a42c53e28\"\n]",
			"description": "Indicate the channel identifier list",
			"routing": {
				"send": {
					"property": "channelIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Statistics"
					],
					"operation": [
						"Get Store Report By Day Per Store"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "End Period Utc Date",
			"name": "endPeriodUtcDate",
			"type": "string",
			"default": "2006-12-20T00:00:00Z",
			"description": "The end date of the period for the report",
			"routing": {
				"send": {
					"property": "endPeriodUtcDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Statistics"
					],
					"operation": [
						"Get Store Report By Day Per Store"
					]
				}
			}
		},
		{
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
						"Analytics Statistics"
					],
					"operation": [
						"Get Store Report By Day Per Store"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/analytics/{storeId}/reports/bycategory",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Statistics"
					],
					"operation": [
						"Get Store Report By Category"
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
						"Analytics Statistics"
					],
					"operation": [
						"Get Store Report By Category"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/analytics/{storeId}/reports/bycategory<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Statistics"
					],
					"operation": [
						"Get Store Report By Category"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/analytics/{storeId}/reports/bychannel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Statistics"
					],
					"operation": [
						"Get Store Report By Channel"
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
						"Analytics Statistics"
					],
					"operation": [
						"Get Store Report By Channel"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/analytics/{storeId}/reports/bychannel<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Statistics"
					],
					"operation": [
						"Get Store Report By Channel"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/analytics/{storeId}/reports/byday",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Statistics"
					],
					"operation": [
						"Get Store Report By Day"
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
						"Analytics Statistics"
					],
					"operation": [
						"Get Store Report By Day"
					]
				}
			}
		},
		{
			"displayName": "Advanced Filters",
			"name": "advancedFilters",
			"type": "json",
			"default": "{\n  \"globalMarginPercent\": \"10\",\n  \"linkClickToOrderMaxDay\": \"5\",\n  \"linkClickToOrderType\": \"OnClickDate\",\n  \"marginType\": \"Global\",\n  \"onlyDirectSales\": \"true\",\n  \"onlyPaymentValidatedOrders\": \"true\",\n  \"performanceIndicatorFormula\": {\n    \"firstParameter\": \"Cost\",\n    \"operatorName\": \"Multiply\",\n    \"secondParamter\": \"ROI\",\n    \"thirdParameter\": \"100\"\n  }\n}",
			"routing": {
				"send": {
					"property": "advancedFilters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Statistics"
					],
					"operation": [
						"Get Store Report By Day"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Begin Period Utc Date",
			"name": "beginPeriodUtcDate",
			"type": "string",
			"default": "2006-11-20T00:00:00Z",
			"description": "The begin date of the period for the report",
			"routing": {
				"send": {
					"property": "beginPeriodUtcDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Statistics"
					],
					"operation": [
						"Get Store Report By Day"
					]
				}
			}
		},
		{
			"displayName": "Catalog Category ID",
			"name": "catalogCategoryId",
			"type": "string",
			"default": "81a058a6-0451-4b79-84ef-94c58d0ed4ac",
			"description": "The catalog category identifier",
			"routing": {
				"send": {
					"property": "catalogCategoryId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Statistics"
					],
					"operation": [
						"Get Store Report By Day"
					]
				}
			}
		},
		{
			"displayName": "Channel Ids",
			"name": "channelIds",
			"type": "json",
			"default": "[\n  \"2dc136a7-0d3d-4cc9-a825-a28a42c53e28\"\n]",
			"description": "Indicate the channel identifier list",
			"routing": {
				"send": {
					"property": "channelIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Statistics"
					],
					"operation": [
						"Get Store Report By Day"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "End Period Utc Date",
			"name": "endPeriodUtcDate",
			"type": "string",
			"default": "2006-12-20T00:00:00Z",
			"description": "The end date of the period for the report",
			"routing": {
				"send": {
					"property": "endPeriodUtcDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Statistics"
					],
					"operation": [
						"Get Store Report By Day"
					]
				}
			}
		},
		{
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
						"Analytics Statistics"
					],
					"operation": [
						"Get Store Report By Day"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/analytics/{storeId}/reports/byproduct",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Statistics"
					],
					"operation": [
						"Get Store Report By Product"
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
						"Analytics Statistics"
					],
					"operation": [
						"Get Store Report By Product"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/analytics/{storeId}/reports/byproduct<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Statistics"
					],
					"operation": [
						"Get Store Report By Product"
					]
				}
			}
		},
];
