import type { INodeProperties } from 'n8n-workflow';

export const marketplacesOrdersV3BatchesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Batches"
					]
				}
			},
			"options": [
				{
					"name": "Change Order List v3",
					"value": "Change Order List v3",
					"action": "Send a batch of operations to change your marketplace Order information: accept, ship, etc.  (max 100 items per call)",
					"description": "The purpose of this operation is to reduce the amount of request to the API. \nMax 100 items per call.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/orders/v3/batches/changeOrders"
						}
					}
				},
				{
					"name": "Change Order List v2",
					"value": "Change Order List v2",
					"action": "Send a batch of operations to change your marketplace Order information: accept, ship, etc.  (max 100 items per call)",
					"description": "The purpose of this operation is to reduce the amount of request to the API. \nMax 100 items per call.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/orders/v3/batches/changeOrders/{{$parameter[\"changeOrderType\"]}}"
						}
					}
				},
				{
					"name": "Clear Merchant Order Info List v3",
					"value": "Clear Merchant Order Info List v3",
					"action": "Send a batch of operations to clear an Order's merchant information (max 100 items per call)",
					"description": "The purpose of this operation is to reduce the amount of request to the API.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/orders/v3/batches/clearMerchantOrderInfos"
						}
					}
				},
				{
					"name": "Set Merchant Order Info List v3",
					"value": "Set Merchant Order Info List v3",
					"action": "Send a batch of operations to set an Order's merchant information  (max 100 items per call)",
					"description": "The purpose of this operation is to reduce the amount of request to the API.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/orders/v3/batches/setMerchantOrderInfos"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /orders/v3/batches/changeOrders",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Batches"
					],
					"operation": [
						"Change Order List v3"
					]
				}
			}
		},
		{
			"displayName": "User Name",
			"name": "userName",
			"required": true,
			"description": "Sometimes the user in the e-commerce application is not the same as user associated with the current subscription key. We recommend providing your application's user login.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "userName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Batches"
					],
					"operation": [
						"Change Order List v3"
					]
				}
			}
		},
		{
			"displayName": "Test Mode",
			"name": "testMode",
			"description": "If true, the operation will be not be sent to marketplace. But the validation will be taken in account.",
			"default": "false",
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "testMode",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Batches"
					],
					"operation": [
						"Change Order List v3"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Change Orders",
			"name": "changeOrders",
			"type": "json",
			"default": "[\n  {\n    \"changeOrderRequest\": {\n      \"order_Shipping_CarrierName\": \"La poste\",\n      \"order_Shipping_EstimatedDeliveryDate\": \"2014-09-24T09:58:00Z\",\n      \"order_Shipping_FulfillmentDate\": \"2014-09-23T09:58:00Z\",\n      \"order_Shipping_ShipperTrackingNumber\": \"1H01845163783\",\n      \"order_Shipping_ShippingUrl\": \"https://trackingpackage.com?number=1H01845163783\"\n    },\n    \"order\": {\n      \"accountId\": \"1234\",\n      \"beezUPOrderId\": \"00000000000000000000000000000000000000000000000\",\n      \"marketplaceTechnicalCode\": \"Amazon\",\n      \"etag\": \"\\\"ca071a4580129f932a03971968ffef69\\\"\"\n    }\n  }\n]",
			"description": "The change order operations",
			"routing": {
				"send": {
					"property": "changeOrders",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Batches"
					],
					"operation": [
						"Change Order List v3"
					]
				}
			}
		},
		{
			"displayName": "POST /orders/v3/batches/changeOrders/{changeOrderType}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Batches"
					],
					"operation": [
						"Change Order List v2"
					]
				}
			}
		},
		{
			"displayName": "User Name",
			"name": "userName",
			"required": true,
			"description": "Sometimes the user in the e-commerce application is not the same as user associated with the current subscription key. We recommend providing your application's user login.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "userName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Batches"
					],
					"operation": [
						"Change Order List v2"
					]
				}
			}
		},
		{
			"displayName": "Test Mode",
			"name": "testMode",
			"description": "If true, the operation will be not be sent to marketplace. But the validation will be taken in account.",
			"default": "false",
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "testMode",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Batches"
					],
					"operation": [
						"Change Order List v2"
					]
				}
			}
		},
		{
			"displayName": "Change Order Type",
			"name": "changeOrderType",
			"required": true,
			"description": "The Order change type",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Batches"
					],
					"operation": [
						"Change Order List v2"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Change Orders",
			"name": "changeOrders",
			"type": "json",
			"default": "[\n  {\n    \"changeOrderRequest\": {\n      \"order_Shipping_CarrierName\": \"La poste\",\n      \"order_Shipping_EstimatedDeliveryDate\": \"2014-09-24T09:58:00Z\",\n      \"order_Shipping_FulfillmentDate\": \"2014-09-23T09:58:00Z\",\n      \"order_Shipping_ShipperTrackingNumber\": \"1H01845163783\",\n      \"order_Shipping_ShippingUrl\": \"https://trackingpackage.com?number=1H01845163783\"\n    },\n    \"order\": {\n      \"accountId\": \"1234\",\n      \"beezUPOrderId\": \"00000000000000000000000000000000000000000000000\",\n      \"marketplaceTechnicalCode\": \"Amazon\"\n    }\n  }\n]",
			"description": "The change order operations",
			"routing": {
				"send": {
					"property": "changeOrders",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Batches"
					],
					"operation": [
						"Change Order List v2"
					]
				}
			}
		},
		{
			"displayName": "POST /orders/v3/batches/clearMerchantOrderInfos",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Batches"
					],
					"operation": [
						"Clear Merchant Order Info List v3"
					]
				}
			}
		},
		{
			"displayName": "Test Mode",
			"name": "testMode",
			"description": "If true, the operation will be not be sent to marketplace. But the validation will be taken in account.",
			"default": "false",
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "testMode",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Batches"
					],
					"operation": [
						"Clear Merchant Order Info List v3"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Orders",
			"name": "orders",
			"type": "json",
			"default": "[\n  {\n    \"accountId\": \"1234\",\n    \"beezUPOrderId\": \"0\",\n    \"marketplaceTechnicalCode\": \"Amazon\"\n  },\n  {\n    \"accountId\": \"5678\",\n    \"beezUPOrderId\": \"0\",\n    \"marketplaceTechnicalCode\": \"Amazon\"\n  },\n  {\n    \"accountId\": \"9876\",\n    \"beezUPOrderId\": \"0\",\n    \"marketplaceTechnicalCode\": \"Ebay\"\n  }\n]",
			"routing": {
				"send": {
					"property": "orders",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Batches"
					],
					"operation": [
						"Clear Merchant Order Info List v3"
					]
				}
			}
		},
		{
			"displayName": "POST /orders/v3/batches/setMerchantOrderInfos",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Batches"
					],
					"operation": [
						"Set Merchant Order Info List v3"
					]
				}
			}
		},
		{
			"displayName": "Test Mode",
			"name": "testMode",
			"description": "If true, the operation will be not be sent to marketplace. But the validation will be taken in account.",
			"default": "false",
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "testMode",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Batches"
					],
					"operation": [
						"Set Merchant Order Info List v3"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Order Merchant E Commerce Software Name",
			"name": "order_MerchantECommerceSoftwareName",
			"type": "string",
			"default": "Prestashop",
			"description": "The e-commerce software name of the merchant",
			"routing": {
				"send": {
					"property": "order_MerchantECommerceSoftwareName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Batches"
					],
					"operation": [
						"Set Merchant Order Info List v3"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Order Merchant E Commerce Software Version",
			"name": "order_MerchantECommerceSoftwareVersion",
			"type": "string",
			"default": "123.0.1",
			"description": "The e-commece software version of the merchant",
			"routing": {
				"send": {
					"property": "order_MerchantECommerceSoftwareVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Batches"
					],
					"operation": [
						"Set Merchant Order Info List v3"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Orders",
			"name": "orders",
			"type": "json",
			"default": "[\n  {\n    \"accountId\": \"1234\",\n    \"beezUPOrderId\": \"8D47FF1427A26B064ca98e95f644361ada5a5be0bbb3b53\",\n    \"marketplaceTechnicalCode\": \"Amazon\",\n    \"order_MerchantOrderId\": \"BX1234\"\n  },\n  {\n    \"accountId\": \"5678\",\n    \"beezUPOrderId\": \"8D47FF149F213D055f26e3c413e4c9ba5c5cfda460547a4\",\n    \"marketplaceTechnicalCode\": \"Amazon\",\n    \"order_MerchantOrderId\": \"BX5678\"\n  },\n  {\n    \"accountId\": \"9876\",\n    \"beezUPOrderId\": \"8D47FF150217B60bdec05ab61c445d1a59e3da050b52823\",\n    \"marketplaceTechnicalCode\": \"Ebay\",\n    \"order_MerchantOrderId\": \"BX9876\"\n  }\n]",
			"routing": {
				"send": {
					"property": "orders",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Batches"
					],
					"operation": [
						"Set Merchant Order Info List v3"
					]
				}
			}
		},
];
