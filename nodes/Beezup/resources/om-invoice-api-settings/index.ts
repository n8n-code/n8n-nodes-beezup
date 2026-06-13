import type { INodeProperties } from 'n8n-workflow';

export const omInvoiceApiSettingsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"OM Invoice API Settings"
					]
				}
			},
			"options": [
				{
					"name": "Get Order Invoice Design Settings",
					"value": "Get Order Invoice Design Settings",
					"action": "Get Order Invoice design settings",
					"description": "Get Order Invoice design settings",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/marketplaces/orders/invoices/settings/design"
						}
					}
				},
				{
					"name": "Save Order Invoice Design Settings",
					"value": "Save Order Invoice Design Settings",
					"action": "Save Order Invoice design settings",
					"description": "Save Order Invoice design settings",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2/user/marketplaces/orders/invoices/settings/design"
						}
					}
				},
				{
					"name": "Get Order Invoice Design Settings Preview",
					"value": "Get Order Invoice Design Settings Preview",
					"action": "View a preview an Order Invoice using custom design settings",
					"description": "View a preview an Order Invoice using custom design settings",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/marketplaces/orders/invoices/settings/design/preview"
						}
					}
				},
				{
					"name": "Get Order Invoice General Settings",
					"value": "Get Order Invoice General Settings",
					"action": "Get Order Invoice general settings",
					"description": "Get Order Invoice general settings",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/marketplaces/orders/invoices/settings/general"
						}
					}
				},
				{
					"name": "Save Order Invoice General Settings",
					"value": "Save Order Invoice General Settings",
					"action": "Save Order Invoice general settings",
					"description": "Save Order Invoice general settings",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2/user/marketplaces/orders/invoices/settings/general"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2/user/marketplaces/orders/invoices/settings/design",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"OM Invoice API Settings"
					],
					"operation": [
						"Get Order Invoice Design Settings"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2/user/marketplaces/orders/invoices/settings/design",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"OM Invoice API Settings"
					],
					"operation": [
						"Save Order Invoice Design Settings"
					]
				}
			}
		},
		{
			"displayName": "Footer Content HTML",
			"name": "footerContentHtml",
			"type": "string",
			"default": "",
			"description": "Footer Content HTML",
			"routing": {
				"send": {
					"property": "footerContentHtml",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"OM Invoice API Settings"
					],
					"operation": [
						"Save Order Invoice Design Settings"
					]
				}
			}
		},
		{
			"displayName": "Header Content HTML",
			"name": "headerContentHtml",
			"type": "string",
			"default": "",
			"description": "Header Content HTML",
			"routing": {
				"send": {
					"property": "headerContentHtml",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"OM Invoice API Settings"
					],
					"operation": [
						"Save Order Invoice Design Settings"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/marketplaces/orders/invoices/settings/design/preview",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"OM Invoice API Settings"
					],
					"operation": [
						"Get Order Invoice Design Settings Preview"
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
						"OM Invoice API Settings"
					],
					"operation": [
						"Get Order Invoice Design Settings Preview"
					]
				}
			}
		},
		{
			"displayName": "Footer Content HTML",
			"name": "footerContentHtml",
			"type": "string",
			"default": "",
			"description": "Footer Content HTML",
			"routing": {
				"send": {
					"property": "footerContentHtml",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"OM Invoice API Settings"
					],
					"operation": [
						"Get Order Invoice Design Settings Preview"
					]
				}
			}
		},
		{
			"displayName": "Header Content HTML",
			"name": "headerContentHtml",
			"type": "string",
			"default": "",
			"description": "Header Content HTML",
			"routing": {
				"send": {
					"property": "headerContentHtml",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"OM Invoice API Settings"
					],
					"operation": [
						"Get Order Invoice Design Settings Preview"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/user/marketplaces/orders/invoices/settings/general",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"OM Invoice API Settings"
					],
					"operation": [
						"Get Order Invoice General Settings"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2/user/marketplaces/orders/invoices/settings/general",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"OM Invoice API Settings"
					],
					"operation": [
						"Save Order Invoice General Settings"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Culture Name",
			"name": "cultureName",
			"type": "string",
			"default": "en",
			"description": "If the error is translated, the culture name will be indicated",
			"routing": {
				"send": {
					"property": "cultureName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"OM Invoice API Settings"
					],
					"operation": [
						"Save Order Invoice General Settings"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Invoice Prefix",
			"name": "invoicePrefix",
			"type": "string",
			"default": "TOTO",
			"description": "Invoice Prefix. Can contain 1 to 50 characters, with alphanumeric characters in lowercase uppercase and #, _, -",
			"routing": {
				"send": {
					"property": "invoicePrefix",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"OM Invoice API Settings"
					],
					"operation": [
						"Save Order Invoice General Settings"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Invoice Starting Sequence Number",
			"name": "invoiceStartingSequenceNumber",
			"type": "number",
			"default": "879",
			"description": "Invoice Sequence Number",
			"routing": {
				"send": {
					"property": "invoiceStartingSequenceNumber",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"OM Invoice API Settings"
					],
					"operation": [
						"Save Order Invoice General Settings"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Product VAT Percent",
			"name": "productVATPercent",
			"type": "number",
			"default": "4.0",
			"description": "Product VAT in percent",
			"routing": {
				"send": {
					"property": "productVATPercent",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"OM Invoice API Settings"
					],
					"operation": [
						"Save Order Invoice General Settings"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Shipping VAT Percent",
			"name": "shippingVATPercent",
			"type": "number",
			"default": "8.0",
			"description": "Shipping cost VAT in percent",
			"routing": {
				"send": {
					"property": "shippingVATPercent",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"OM Invoice API Settings"
					],
					"operation": [
						"Save Order Invoice General Settings"
					]
				}
			}
		},
];
