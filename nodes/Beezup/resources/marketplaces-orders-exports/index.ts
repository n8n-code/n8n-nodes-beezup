import type { INodeProperties } from 'n8n-workflow';

export const marketplacesOrdersExportsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders Exports"
					]
				}
			},
			"options": [
				{
					"name": "Get Order Exportations",
					"value": "Get Order Exportations",
					"action": "Get a paginated list of Order report exportations",
					"description": "Get a paginated list of Order report exportations",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/marketplaces/orders/exportations"
						}
					}
				},
				{
					"name": "Export Orders",
					"value": "Export Orders",
					"action": "Request a new Order report exportation to be generated",
					"description": "A new file will be generated containing a summary of all the Orders matching the requested filter settings.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/marketplaces/orders/exportations"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2/user/marketplaces/orders/exportations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders Exports"
					],
					"operation": [
						"Get Order Exportations"
					]
				}
			}
		},
		{
			"displayName": "Page Number",
			"name": "pageNumber",
			"required": true,
			"description": "The page number you want to get",
			"default": "1",
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageNumber",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders Exports"
					],
					"operation": [
						"Get Order Exportations"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"required": true,
			"description": "The entry count you want to get",
			"default": "25",
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders Exports"
					],
					"operation": [
						"Get Order Exportations"
					]
				}
			}
		},
		{
			"displayName": "Store ID",
			"name": "storeId",
			"required": true,
			"description": "The store identifier to regroup the order exportations",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "storeId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders Exports"
					],
					"operation": [
						"Get Order Exportations"
					]
				}
			}
		},
		{
			"displayName": "If None Match",
			"name": "If-None-Match",
			"description": "ETag value to identify the last known version of requested resource.\\\nTo avoid useless exchange, we recommend you to indicate the ETag you previously got from this operation.\\\nIf the ETag value does not match the response will be 200 to give you a new content, otherwise the response will be: 304 Not Modified, without any content.\\\nFor more details go to this link: http://tools.ietf.org/html/rfc7232#section-2.3\n",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-None-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders Exports"
					],
					"operation": [
						"Get Order Exportations"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/marketplaces/orders/exportations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders Exports"
					],
					"operation": [
						"Export Orders"
					]
				}
			}
		},
		{
			"displayName": "Format",
			"name": "format",
			"type": "options",
			"default": "csv",
			"description": "The type of the file to export",
			"options": [
				{
					"name": "CSV",
					"value": "csv"
				}
			],
			"routing": {
				"send": {
					"property": "format",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders Exports"
					],
					"operation": [
						"Export Orders"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Order List Request Without Pagination",
			"name": "orderListRequestWithoutPagination",
			"type": "json",
			"default": "{\n  \"accountIds\": [\n    \"12345\"\n  ],\n  \"beezUPOrderStatuses\": [\n    \"InProgress\"\n  ],\n  \"beginPeriodUtcDate\": \"2017-03-01T13:10:01Z\",\n  \"dateSearchType\": \"Modification\",\n  \"endPeriodUtcDate\": \"2017-04-01T13:10:01Z\",\n  \"invoiceAvailabilityType\": \"All\",\n  \"marketplaceBusinessCodes\": [\n    \"PRICEMINISTER\"\n  ],\n  \"marketplaceOrderIds\": [\n    \"AmazonOrderId1234\"\n  ],\n  \"marketplaceTechnicalCodes\": [\n    \"PriceMinister\"\n  ],\n  \"orderMerchantInfoSynchronizationStatus\": \"All\",\n  \"order_Buyer_Name\": \"Monroe\",\n  \"order_MerchantOrderIds\": [\n    \"MyOrderId1234\"\n  ],\n  \"storeIds\": [\n    \"64f43358-63a1-47f7-97ec-0301fc39956b\"\n  ]\n}",
			"routing": {
				"send": {
					"property": "orderListRequestWithoutPagination",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders Exports"
					],
					"operation": [
						"Export Orders"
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
						"Marketplaces Orders Exports"
					],
					"operation": [
						"Export Orders"
					]
				}
			}
		},
];
