import type { INodeProperties } from 'n8n-workflow';

export const marketplacesOrdersSubscriptionsSubscriptionsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders Subscriptions Subscriptions"
					]
				}
			},
			"options": [
				{
					"name": "Get Subscription List",
					"value": "Get Subscription List",
					"action": "Get the subscription list",
					"description": "Get the subscription list",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/marketplaces/orders/subscriptions/"
						}
					}
				},
				{
					"name": "Delete Subscription",
					"value": "Delete Subscription",
					"action": "Delete a subscription to the orders",
					"description": "Delete a subscription to the orders",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2/user/marketplaces/orders/subscriptions/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Get Subscription",
					"value": "Get Subscription",
					"action": "Get a subscription to the orders",
					"description": "Get a subscription to the orders",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/marketplaces/orders/subscriptions/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Create Subscription",
					"value": "Create Subscription",
					"action": "Creates a subscription to the orders",
					"description": "Please take a look at this sequence diagram to understand the subscription process to follow [here](https://www.websequencediagrams.com/files/render?link=SBYbeIc8NGshk6ooCbmjoBLIMl4fIGO1xjJbPBQAglBo0n6BwEReh7NXQiPSjOTX)",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/marketplaces/orders/subscriptions/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Activate Subscription",
					"value": "Activate Subscription",
					"action": "Activate a subscription to the orders",
					"description": "At this moment, BeezUP will ensure that your callback url is respecting this specification: \n- https://app.swaggerhub.com/apis/BeezUP/public_marketplaces_orders_subscriptions_consumer-dev/1.0#/Subscriptions/Verification\n\nAfter that we will send you the orders related to your subscription, respecting this specification: \n- https://app.swaggerhub.com/apis/BeezUP/public_marketplaces_orders_subscriptions_consumer-dev/1.0#/Subscriptions/PushOrders\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/marketplaces/orders/subscriptions/{{$parameter[\"id\"]}}/activate"
						}
					}
				},
				{
					"name": "Deactivate Subscription",
					"value": "Deactivate Subscription",
					"action": "Deactivate a subscription to the orders",
					"description": "Deactivate a subscription to the orders",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/marketplaces/orders/subscriptions/{{$parameter[\"id\"]}}/deactivate"
						}
					}
				},
				{
					"name": "Get Subscription Push Reporting",
					"value": "Get Subscription Push Reporting",
					"action": "Get the push reporting related to this subscription",
					"description": "Get the push reporting related to this subscription",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/marketplaces/orders/subscriptions/{{$parameter[\"id\"]}}/reporting"
						}
					}
				},
				{
					"name": "Retry Push Orders",
					"value": "Retry Push Orders",
					"action": "Force retry push orders immediatly",
					"description": "In case your subscription consumption is unavailable and your subscription is still active you can ask to retry immediatly to push orders instead of waiting the next scheduled retry date",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/marketplaces/orders/subscriptions/{{$parameter[\"id\"]}}/retry"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2/user/marketplaces/orders/subscriptions/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders Subscriptions Subscriptions"
					],
					"operation": [
						"Get Subscription List"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v2/user/marketplaces/orders/subscriptions/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders Subscriptions Subscriptions"
					],
					"operation": [
						"Delete Subscription"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders Subscriptions Subscriptions"
					],
					"operation": [
						"Delete Subscription"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/user/marketplaces/orders/subscriptions/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders Subscriptions Subscriptions"
					],
					"operation": [
						"Get Subscription"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders Subscriptions Subscriptions"
					],
					"operation": [
						"Get Subscription"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/marketplaces/orders/subscriptions/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders Subscriptions Subscriptions"
					],
					"operation": [
						"Create Subscription"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders Subscriptions Subscriptions"
					],
					"operation": [
						"Create Subscription"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Merchant Application Name",
			"name": "merchantApplicationName",
			"type": "string",
			"default": "MyApp",
			"description": "The name of your application",
			"routing": {
				"send": {
					"property": "merchantApplicationName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders Subscriptions Subscriptions"
					],
					"operation": [
						"Create Subscription"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Merchant Application Version",
			"name": "merchantApplicationVersion",
			"type": "string",
			"default": "1.0",
			"description": "The version of your application",
			"routing": {
				"send": {
					"property": "merchantApplicationVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders Subscriptions Subscriptions"
					],
					"operation": [
						"Create Subscription"
					]
				}
			}
		},
		{
			"displayName": "Merchant Email Alert",
			"name": "merchantEmailAlert",
			"type": "string",
			"default": "paulsimon@mysupercompany.com",
			"description": "The email",
			"routing": {
				"send": {
					"property": "merchantEmailAlert",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders Subscriptions Subscriptions"
					],
					"operation": [
						"Create Subscription"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "MySubscriptionName",
			"description": "The subscription name you want to use",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders Subscriptions Subscriptions"
					],
					"operation": [
						"Create Subscription"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Target URL",
			"name": "targetUrl",
			"type": "string",
			"default": "http://www.mydomain.com",
			"description": "The URL <a href=\"https://en.wikipedia.org/wiki/URL\">https://en.wikipedia.org/wiki/URL</a>",
			"routing": {
				"send": {
					"property": "targetUrl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders Subscriptions Subscriptions"
					],
					"operation": [
						"Create Subscription"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/marketplaces/orders/subscriptions/{id}/activate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders Subscriptions Subscriptions"
					],
					"operation": [
						"Activate Subscription"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders Subscriptions Subscriptions"
					],
					"operation": [
						"Activate Subscription"
					]
				}
			}
		},
		{
			"displayName": "Recover Begin Period Order Last Modification Utc Date",
			"name": "recoverBeginPeriodOrderLastModificationUtcDate",
			"type": "string",
			"default": "",
			"description": "If set, the date must be in the past the subscription will recover existing orders using the begin period order last modification date. If not set then you will receive new/updated orders in real-time.",
			"routing": {
				"send": {
					"property": "recoverBeginPeriodOrderLastModificationUtcDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders Subscriptions Subscriptions"
					],
					"operation": [
						"Activate Subscription"
					]
				}
			}
		},
		{
			"displayName": "Recover End Period Order Last Modification Utc Date",
			"name": "recoverEndPeriodOrderLastModificationUtcDate",
			"type": "string",
			"default": "",
			"description": "If end period set, first the date must be in the past, the subscription will recover existing orders using the begin and the end period order last modification date. \nIf end period is not set and the begin period is set, then you will recover existing orders from the past using the begin period last modification date and after than you will continue to receive new/updated orders in real-time.\nIf begin/end period are not set then you will receive new/updated orders in real-time.\nREMARK: The begin period is required if the end period is fulfilled.\nREMARK: If the end period is order last modification date is indicated then once we have push all orders to your target url the subscription will be desactivated.",
			"routing": {
				"send": {
					"property": "recoverEndPeriodOrderLastModificationUtcDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders Subscriptions Subscriptions"
					],
					"operation": [
						"Activate Subscription"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/marketplaces/orders/subscriptions/{id}/deactivate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders Subscriptions Subscriptions"
					],
					"operation": [
						"Deactivate Subscription"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders Subscriptions Subscriptions"
					],
					"operation": [
						"Deactivate Subscription"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/user/marketplaces/orders/subscriptions/{id}/reporting",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders Subscriptions Subscriptions"
					],
					"operation": [
						"Get Subscription Push Reporting"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders Subscriptions Subscriptions"
					],
					"operation": [
						"Get Subscription Push Reporting"
					]
				}
			}
		},
		{
			"displayName": "Page Number",
			"name": "pageNumber",
			"default": 0,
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
						"Marketplaces Orders Subscriptions Subscriptions"
					],
					"operation": [
						"Get Subscription Push Reporting"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"default": 0,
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
						"Marketplaces Orders Subscriptions Subscriptions"
					],
					"operation": [
						"Get Subscription Push Reporting"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/marketplaces/orders/subscriptions/{id}/retry",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders Subscriptions Subscriptions"
					],
					"operation": [
						"Retry Push Orders"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Marketplaces Orders Subscriptions Subscriptions"
					],
					"operation": [
						"Retry Push Orders"
					]
				}
			}
		},
];
