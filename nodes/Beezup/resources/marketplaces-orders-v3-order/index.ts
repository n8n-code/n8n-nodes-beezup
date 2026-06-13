import type { INodeProperties } from 'n8n-workflow';

export const marketplacesOrdersV3OrderDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Order"
					]
				}
			},
			"options": [
				{
					"name": "Harvest Account",
					"value": "Harvest Account",
					"action": "Send harvest request for an Account",
					"description": "Send harvest request for an Account",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/orders/v3/{{$parameter[\"marketplaceTechnicalCode\"]}}/{{$parameter[\"accountId\"]}}/harvest"
						}
					}
				},
				{
					"name": "Get Order v3",
					"value": "Get Order v3",
					"action": "Get full Order and Order Item(s) properties",
					"description": "Get full Order and Order Item(s) properties",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/orders/v3/{{$parameter[\"marketplaceTechnicalCode\"]}}/{{$parameter[\"accountId\"]}}/{{$parameter[\"beezUPOrderId\"]}}"
						}
					}
				},
				{
					"name": "Head Order v3",
					"value": "Head Order v3",
					"action": "Get the meta information about the order (ETag, Last-Modified)",
					"description": "The purpose of this operation is to reduce the bandwith usage by getting just the meta information about the order (ETag, Last-Modified) with the body.\nThis could be useful\n",
					"routing": {
						"request": {
							"method": "HEAD",
							"url": "=/orders/v3/{{$parameter[\"marketplaceTechnicalCode\"]}}/{{$parameter[\"accountId\"]}}/{{$parameter[\"beezUPOrderId\"]}}"
						}
					}
				},
				{
					"name": "Clear Merchant Order Info v3",
					"value": "Clear Merchant Order Info v3",
					"action": "Clear an Order's merchant information",
					"description": "Clear an Order's merchant information",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/orders/v3/{{$parameter[\"marketplaceTechnicalCode\"]}}/{{$parameter[\"accountId\"]}}/{{$parameter[\"beezUPOrderId\"]}}/clearMerchantOrderInfo"
						}
					}
				},
				{
					"name": "Harvest Order v3",
					"value": "Harvest Order v3",
					"action": "Send harvest request for a single Order",
					"description": "Send harvest request for a single Order",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/orders/v3/{{$parameter[\"marketplaceTechnicalCode\"]}}/{{$parameter[\"accountId\"]}}/{{$parameter[\"beezUPOrderId\"]}}/harvest"
						}
					}
				},
				{
					"name": "Get Order History v3",
					"value": "Get Order History v3",
					"action": "Get an Order's harvest and change history",
					"description": "Get an Order's harvest and change history",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/orders/v3/{{$parameter[\"marketplaceTechnicalCode\"]}}/{{$parameter[\"accountId\"]}}/{{$parameter[\"beezUPOrderId\"]}}/history"
						}
					}
				},
				{
					"name": "Get Order Change Reporting v3",
					"value": "Get Order Change Reporting v3",
					"action": "Get the order change reporting",
					"description": "This operation will help you to know the status of your order change operation",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/orders/v3/{{$parameter[\"marketplaceTechnicalCode\"]}}/{{$parameter[\"accountId\"]}}/{{$parameter[\"beezUPOrderId\"]}}/history/{{$parameter[\"orderChangeExecutionUUID\"]}}"
						}
					}
				},
				{
					"name": "Set Merchant Order Info v3",
					"value": "Set Merchant Order Info v3",
					"action": "Set an Order's merchant information",
					"description": "Set an Order's merchant information",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/orders/v3/{{$parameter[\"marketplaceTechnicalCode\"]}}/{{$parameter[\"accountId\"]}}/{{$parameter[\"beezUPOrderId\"]}}/setMerchantOrderInfo"
						}
					}
				},
				{
					"name": "Change Order v3",
					"value": "Change Order v3",
					"action": "Change your marketplace Order Information (accept, ship, etc.)",
					"description": "Change your marketplace Order Information (accept, ship, etc.)",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/orders/v3/{{$parameter[\"marketplaceTechnicalCode\"]}}/{{$parameter[\"accountId\"]}}/{{$parameter[\"beezUPOrderId\"]}}/{{$parameter[\"changeOrderType\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /orders/v3/{marketplaceTechnicalCode}/{accountId}/harvest",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Order"
					],
					"operation": [
						"Harvest Account"
					]
				}
			}
		},
		{
			"displayName": "Marketplace Technical Code",
			"name": "marketplaceTechnicalCode",
			"required": true,
			"description": "The marketplace technical code",
			"default": "Amazon",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Order"
					],
					"operation": [
						"Harvest Account"
					]
				}
			}
		},
		{
			"displayName": "Account ID",
			"name": "accountId",
			"required": true,
			"default": "1001",
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Order"
					],
					"operation": [
						"Harvest Account"
					]
				}
			}
		},
		{
			"displayName": "Marketplace Order ID",
			"name": "marketplaceOrderId",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "marketplaceOrderId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Order"
					],
					"operation": [
						"Harvest Account"
					]
				}
			}
		},
		{
			"displayName": "Beez UP Order ID",
			"name": "beezUPOrderId",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "beezUPOrderId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Order"
					],
					"operation": [
						"Harvest Account"
					]
				}
			}
		},
		{
			"displayName": "GET /orders/v3/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Order"
					],
					"operation": [
						"Get Order v3"
					]
				}
			}
		},
		{
			"displayName": "Marketplace Technical Code",
			"name": "marketplaceTechnicalCode",
			"required": true,
			"description": "The marketplace technical code",
			"default": "Amazon",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Order"
					],
					"operation": [
						"Get Order v3"
					]
				}
			}
		},
		{
			"displayName": "Account ID",
			"name": "accountId",
			"required": true,
			"default": "1001",
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Order"
					],
					"operation": [
						"Get Order v3"
					]
				}
			}
		},
		{
			"displayName": "Beez UP Order ID",
			"name": "beezUPOrderId",
			"required": true,
			"description": "The BeezUP Order identifier",
			"default": "00000000000000000000000000000000000000000000000",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Order"
					],
					"operation": [
						"Get Order v3"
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
						"Marketplaces Orders v3 Order"
					],
					"operation": [
						"Get Order v3"
					]
				}
			}
		},
		{
			"displayName": "HEAD /orders/v3/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Order"
					],
					"operation": [
						"Head Order v3"
					]
				}
			}
		},
		{
			"displayName": "Marketplace Technical Code",
			"name": "marketplaceTechnicalCode",
			"required": true,
			"description": "The marketplace technical code",
			"default": "Amazon",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Order"
					],
					"operation": [
						"Head Order v3"
					]
				}
			}
		},
		{
			"displayName": "Account ID",
			"name": "accountId",
			"required": true,
			"default": "1001",
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Order"
					],
					"operation": [
						"Head Order v3"
					]
				}
			}
		},
		{
			"displayName": "Beez UP Order ID",
			"name": "beezUPOrderId",
			"required": true,
			"description": "The BeezUP Order identifier",
			"default": "00000000000000000000000000000000000000000000000",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Order"
					],
					"operation": [
						"Head Order v3"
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
						"Marketplaces Orders v3 Order"
					],
					"operation": [
						"Head Order v3"
					]
				}
			}
		},
		{
			"displayName": "POST /orders/v3/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}/clearMerchantOrderInfo",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Order"
					],
					"operation": [
						"Clear Merchant Order Info v3"
					]
				}
			}
		},
		{
			"displayName": "Marketplace Technical Code",
			"name": "marketplaceTechnicalCode",
			"required": true,
			"description": "The marketplace technical code",
			"default": "Amazon",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Order"
					],
					"operation": [
						"Clear Merchant Order Info v3"
					]
				}
			}
		},
		{
			"displayName": "Account ID",
			"name": "accountId",
			"required": true,
			"default": "1001",
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Order"
					],
					"operation": [
						"Clear Merchant Order Info v3"
					]
				}
			}
		},
		{
			"displayName": "Beez UP Order ID",
			"name": "beezUPOrderId",
			"required": true,
			"description": "The BeezUP Order identifier",
			"default": "00000000000000000000000000000000000000000000000",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Order"
					],
					"operation": [
						"Clear Merchant Order Info v3"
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
						"Marketplaces Orders v3 Order"
					],
					"operation": [
						"Clear Merchant Order Info v3"
					]
				}
			}
		},
		{
			"displayName": "POST /orders/v3/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}/harvest",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Order"
					],
					"operation": [
						"Harvest Order v3"
					]
				}
			}
		},
		{
			"displayName": "Marketplace Technical Code",
			"name": "marketplaceTechnicalCode",
			"required": true,
			"description": "The marketplace technical code",
			"default": "Amazon",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Order"
					],
					"operation": [
						"Harvest Order v3"
					]
				}
			}
		},
		{
			"displayName": "Account ID",
			"name": "accountId",
			"required": true,
			"default": "1001",
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Order"
					],
					"operation": [
						"Harvest Order v3"
					]
				}
			}
		},
		{
			"displayName": "Beez UP Order ID",
			"name": "beezUPOrderId",
			"required": true,
			"description": "The BeezUP Order identifier",
			"default": "00000000000000000000000000000000000000000000000",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Order"
					],
					"operation": [
						"Harvest Order v3"
					]
				}
			}
		},
		{
			"displayName": "GET /orders/v3/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}/history",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Order"
					],
					"operation": [
						"Get Order History v3"
					]
				}
			}
		},
		{
			"displayName": "Marketplace Technical Code",
			"name": "marketplaceTechnicalCode",
			"required": true,
			"description": "The marketplace technical code",
			"default": "Amazon",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Order"
					],
					"operation": [
						"Get Order History v3"
					]
				}
			}
		},
		{
			"displayName": "Account ID",
			"name": "accountId",
			"required": true,
			"default": "1001",
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Order"
					],
					"operation": [
						"Get Order History v3"
					]
				}
			}
		},
		{
			"displayName": "Beez UP Order ID",
			"name": "beezUPOrderId",
			"required": true,
			"description": "The BeezUP Order identifier",
			"default": "00000000000000000000000000000000000000000000000",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Order"
					],
					"operation": [
						"Get Order History v3"
					]
				}
			}
		},
		{
			"displayName": "GET /orders/v3/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}/history/{orderChangeExecutionUUID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Order"
					],
					"operation": [
						"Get Order Change Reporting v3"
					]
				}
			}
		},
		{
			"displayName": "Marketplace Technical Code",
			"name": "marketplaceTechnicalCode",
			"required": true,
			"description": "The marketplace technical code",
			"default": "Amazon",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Order"
					],
					"operation": [
						"Get Order Change Reporting v3"
					]
				}
			}
		},
		{
			"displayName": "Account ID",
			"name": "accountId",
			"required": true,
			"default": "1001",
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Order"
					],
					"operation": [
						"Get Order Change Reporting v3"
					]
				}
			}
		},
		{
			"displayName": "Beez UP Order ID",
			"name": "beezUPOrderId",
			"required": true,
			"description": "The BeezUP Order identifier",
			"default": "00000000000000000000000000000000000000000000000",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Order"
					],
					"operation": [
						"Get Order Change Reporting v3"
					]
				}
			}
		},
		{
			"displayName": "Order Change Execution UUID",
			"name": "orderChangeExecutionUUID",
			"required": true,
			"description": "The order change execution id",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Order"
					],
					"operation": [
						"Get Order Change Reporting v3"
					]
				}
			}
		},
		{
			"displayName": "POST /orders/v3/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}/setMerchantOrderInfo",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Order"
					],
					"operation": [
						"Set Merchant Order Info v3"
					]
				}
			}
		},
		{
			"displayName": "Marketplace Technical Code",
			"name": "marketplaceTechnicalCode",
			"required": true,
			"description": "The marketplace technical code",
			"default": "Amazon",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Order"
					],
					"operation": [
						"Set Merchant Order Info v3"
					]
				}
			}
		},
		{
			"displayName": "Account ID",
			"name": "accountId",
			"required": true,
			"default": "1001",
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Order"
					],
					"operation": [
						"Set Merchant Order Info v3"
					]
				}
			}
		},
		{
			"displayName": "Beez UP Order ID",
			"name": "beezUPOrderId",
			"required": true,
			"description": "The BeezUP Order identifier",
			"default": "00000000000000000000000000000000000000000000000",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Order"
					],
					"operation": [
						"Set Merchant Order Info v3"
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
						"Marketplaces Orders v3 Order"
					],
					"operation": [
						"Set Merchant Order Info v3"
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
						"Marketplaces Orders v3 Order"
					],
					"operation": [
						"Set Merchant Order Info v3"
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
						"Marketplaces Orders v3 Order"
					],
					"operation": [
						"Set Merchant Order Info v3"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Order Merchant Order ID",
			"name": "order_MerchantOrderId",
			"type": "string",
			"default": "MyOrderMerchantId",
			"description": "The order merchant identifier",
			"routing": {
				"send": {
					"property": "order_MerchantOrderId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Order"
					],
					"operation": [
						"Set Merchant Order Info v3"
					]
				}
			}
		},
		{
			"displayName": "POST /orders/v3/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}/{changeOrderType}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Order"
					],
					"operation": [
						"Change Order v3"
					]
				}
			}
		},
		{
			"displayName": "Marketplace Technical Code",
			"name": "marketplaceTechnicalCode",
			"required": true,
			"description": "The marketplace technical code",
			"default": "Amazon",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Order"
					],
					"operation": [
						"Change Order v3"
					]
				}
			}
		},
		{
			"displayName": "Account ID",
			"name": "accountId",
			"required": true,
			"default": "1001",
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Order"
					],
					"operation": [
						"Change Order v3"
					]
				}
			}
		},
		{
			"displayName": "Beez UP Order ID",
			"name": "beezUPOrderId",
			"required": true,
			"description": "The BeezUP Order identifier",
			"default": "00000000000000000000000000000000000000000000000",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders v3 Order"
					],
					"operation": [
						"Change Order v3"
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
						"Marketplaces Orders v3 Order"
					],
					"operation": [
						"Change Order v3"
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
						"Marketplaces Orders v3 Order"
					],
					"operation": [
						"Change Order v3"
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
						"Marketplaces Orders v3 Order"
					],
					"operation": [
						"Change Order v3"
					]
				}
			}
		},
];
