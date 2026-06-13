import type { INodeProperties } from 'n8n-workflow';

export const omInvoiceApiGenerationDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"OM Invoice API Generation"
					]
				}
			},
			"options": [
				{
					"name": "Generate Batch Order Invoice",
					"value": "Generate Batch Order Invoice",
					"action": "Generate an Order Invoice batch",
					"description": "Generate an Order Invoice batch",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/marketplaces/orders/invoices/generate"
						}
					}
				},
				{
					"name": "Get Order Invoice PDF",
					"value": "Get Order Invoice PDF",
					"action": "Returns the PDF version of the invoice",
					"description": "Returns the PDF version of the invoice",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/marketplaces/orders/invoices/getPdfInvoice"
						}
					}
				},
				{
					"name": "Generate Order Invoice",
					"value": "Generate Order Invoice",
					"action": "Generate an Order Invoice",
					"description": "Generate an Order Invoice",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/marketplaces/orders/invoices/{{$parameter[\"marketplaceTechnicalCode\"]}}/{{$parameter[\"accountId\"]}}/{{$parameter[\"beezUPOrderUUID\"]}}/generate"
						}
					}
				},
				{
					"name": "Get Order Invoice Preview",
					"value": "Get Order Invoice Preview",
					"action": "View a preview an Order Invoice",
					"description": "View a preview an Order Invoice",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/marketplaces/orders/invoices/{{$parameter[\"marketplaceTechnicalCode\"]}}/{{$parameter[\"accountId\"]}}/{{$parameter[\"beezUPOrderUUID\"]}}/preview"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /v2/user/marketplaces/orders/invoices/generate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"OM Invoice API Generation"
					],
					"operation": [
						"Generate Batch Order Invoice"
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
						"OM Invoice API Generation"
					],
					"operation": [
						"Generate Batch Order Invoice"
					]
				}
			}
		},
		{
			"displayName": "Body",
			"name": "body",
			"type": "json",
			"default": "{\n  \"accountId\": \"50\",\n  \"invoiceSequenceNumber\": \"879\",\n  \"marketplaceTechnicalCode\": \"CDISCOUNT\"\n}",
			"routing": {
				"request": {
					"body": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"OM Invoice API Generation"
					],
					"operation": [
						"Generate Batch Order Invoice"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/marketplaces/orders/invoices/getPdfInvoice",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"OM Invoice API Generation"
					],
					"operation": [
						"Get Order Invoice PDF"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Order Invoice Uri",
			"name": "orderInvoiceUri",
			"type": "string",
			"default": "http://www.mydomain.com",
			"description": "order invoice url",
			"routing": {
				"send": {
					"property": "orderInvoiceUri",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"OM Invoice API Generation"
					],
					"operation": [
						"Get Order Invoice PDF"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/marketplaces/orders/invoices/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderUUID}/generate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"OM Invoice API Generation"
					],
					"operation": [
						"Generate Order Invoice"
					]
				}
			}
		},
		{
			"displayName": "Marketplace Technical Code",
			"name": "marketplaceTechnicalCode",
			"required": true,
			"description": "The Marketplace Technical Code",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"OM Invoice API Generation"
					],
					"operation": [
						"Generate Order Invoice"
					]
				}
			}
		},
		{
			"displayName": "Account ID",
			"name": "accountId",
			"required": true,
			"description": "The Account Identifier",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"OM Invoice API Generation"
					],
					"operation": [
						"Generate Order Invoice"
					]
				}
			}
		},
		{
			"displayName": "Beez UP Order UUID",
			"name": "beezUPOrderUUID",
			"required": true,
			"description": "The BeezUP Order UUID",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"OM Invoice API Generation"
					],
					"operation": [
						"Generate Order Invoice"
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
						"OM Invoice API Generation"
					],
					"operation": [
						"Generate Order Invoice"
					]
				}
			}
		},
		{
			"displayName": "Invoice Sequence Number",
			"name": "invoiceSequenceNumber",
			"type": "number",
			"default": "879",
			"description": "Invoice Sequence Number",
			"routing": {
				"send": {
					"property": "invoiceSequenceNumber",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"OM Invoice API Generation"
					],
					"operation": [
						"Generate Order Invoice"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/marketplaces/orders/invoices/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderUUID}/preview",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"OM Invoice API Generation"
					],
					"operation": [
						"Get Order Invoice Preview"
					]
				}
			}
		},
		{
			"displayName": "Marketplace Technical Code",
			"name": "marketplaceTechnicalCode",
			"required": true,
			"description": "The Marketplace Technical Code",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"OM Invoice API Generation"
					],
					"operation": [
						"Get Order Invoice Preview"
					]
				}
			}
		},
		{
			"displayName": "Account ID",
			"name": "accountId",
			"required": true,
			"description": "The Account Identifier",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"OM Invoice API Generation"
					],
					"operation": [
						"Get Order Invoice Preview"
					]
				}
			}
		},
		{
			"displayName": "Beez UP Order UUID",
			"name": "beezUPOrderUUID",
			"required": true,
			"description": "The BeezUP Order UUID",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"OM Invoice API Generation"
					],
					"operation": [
						"Get Order Invoice Preview"
					]
				}
			}
		},
		{
			"displayName": "Accept Encoding",
			"name": "Accept-Encoding",
			"required": true,
			"description": "Allows the client to indicate wether it accepts a compressed encoding to reduce traffic size",
			"default": [
				null
			],
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Accept-Encoding": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"OM Invoice API Generation"
					],
					"operation": [
						"Get Order Invoice Preview"
					]
				}
			}
		},
		{
			"displayName": "Invoice Sequence Number",
			"name": "invoiceSequenceNumber",
			"type": "number",
			"default": "879",
			"description": "Invoice Sequence Number",
			"routing": {
				"send": {
					"property": "invoiceSequenceNumber",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"OM Invoice API Generation"
					],
					"operation": [
						"Get Order Invoice Preview"
					]
				}
			}
		},
];
