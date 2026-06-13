import type { INodeProperties } from 'n8n-workflow';

export const customerContractsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Contracts"
					]
				}
			},
			"options": [
				{
					"name": "Get Billing Periods",
					"value": "Get Billing Periods",
					"action": "Get billing periods conditions",
					"description": "Get billing periods conditions",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/customer/billingPeriods"
						}
					}
				},
				{
					"name": "Get Contracts",
					"value": "Get Contracts",
					"action": "Get contract list",
					"description": "Get contract list",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/customer/contracts"
						}
					}
				},
				{
					"name": "Create Contract",
					"value": "Create Contract",
					"action": "Create a new contract",
					"description": "Now you are ready to create your contract. Before that, please ensure that you check the offer with the same request parameterts. /offers\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/customer/contracts"
						}
					}
				},
				{
					"name": "Terminate Current Contract",
					"value": "Terminate Current Contract",
					"action": "Schedule termination of your current contract at the end of the commitment.",
					"description": "By default your contract are automatically renew. By calling this operation you can disable the auto renewal.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/customer/contracts/current/disableAutoRenewal"
						}
					}
				},
				{
					"name": "Reactivate Current Contract",
					"value": "Reactivate Current Contract",
					"action": "Reactivate your terminated contract.",
					"description": "By calling this operation you can re-enable the auto renewal.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/customer/contracts/current/reenableAutoRenewal"
						}
					}
				},
				{
					"name": "Delete Next Contract",
					"value": "Delete Next Contract",
					"action": "Delete your next contract",
					"description": "Delete your next contract",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2/user/customer/contracts/next"
						}
					}
				},
				{
					"name": "Get Standard Offers",
					"value": "Get Standard Offers",
					"action": "Get all standard offers",
					"description": "Get all standard offers",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/customer/offers"
						}
					}
				},
				{
					"name": "Get Offer",
					"value": "Get Offer",
					"action": "Get offer pricing",
					"description": "Get the offer pricing then you can create your contract with the same request parameters. /v2/user/customer/contracts\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/customer/offers"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2/user/customer/billingPeriods",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Contracts"
					],
					"operation": [
						"Get Billing Periods"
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
						"Customer Contracts"
					],
					"operation": [
						"Get Billing Periods"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/user/customer/contracts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Contracts"
					],
					"operation": [
						"Get Contracts"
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
						"Customer Contracts"
					],
					"operation": [
						"Get Contracts"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/customer/contracts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Contracts"
					],
					"operation": [
						"Create Contract"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/customer/contracts<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Contracts"
					],
					"operation": [
						"Create Contract"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/customer/contracts/current/disableAutoRenewal",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Contracts"
					],
					"operation": [
						"Terminate Current Contract"
					]
				}
			}
		},
		{
			"displayName": "Contract Termination Reason",
			"name": "contractTerminationReason",
			"type": "string",
			"default": "I'm crazy, I want to leave your splendid service...",
			"description": "The termination reason, if your current contract is scheduled to be terminated.",
			"routing": {
				"send": {
					"property": "contractTerminationReason",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Contracts"
					],
					"operation": [
						"Terminate Current Contract"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Contract Termination Reason Type",
			"name": "contractTerminationReasonType",
			"type": "number",
			"default": "1",
			"description": "The contract termination reason type identifier, if your current contract is scheduled to be terminated. The value is based on the list of values /user/lov/ContractTerminationReason",
			"routing": {
				"send": {
					"property": "contractTerminationReasonType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Contracts"
					],
					"operation": [
						"Terminate Current Contract"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/customer/contracts/current/reenableAutoRenewal",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Contracts"
					],
					"operation": [
						"Reactivate Current Contract"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v2/user/customer/contracts/next",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Contracts"
					],
					"operation": [
						"Delete Next Contract"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/user/customer/offers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Contracts"
					],
					"operation": [
						"Get Standard Offers"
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
						"Customer Contracts"
					],
					"operation": [
						"Get Standard Offers"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/customer/offers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Contracts"
					],
					"operation": [
						"Get Offer"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Billing Period In Month",
			"name": "billingPeriodInMonth",
			"type": "number",
			"default": "12",
			"description": "Can be null. The billing period in month based on /billingPeriods",
			"routing": {
				"send": {
					"property": "billingPeriodInMonth",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Contracts"
					],
					"operation": [
						"Get Offer"
					]
				}
			}
		},
		{
			"displayName": "Coupon Discount Code",
			"name": "couponDiscountCode",
			"type": "string",
			"default": "I-LOVE-BEEZUP",
			"description": "The coupon discount code",
			"routing": {
				"send": {
					"property": "couponDiscountCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Contracts"
					],
					"operation": [
						"Get Offer"
					]
				}
			}
		},
		{
			"displayName": "Coupon Offer Code",
			"name": "couponOfferCode",
			"type": "string",
			"default": "04efc310-bc25-4710-a83a-faf200284fe5",
			"description": "Your special coupon offer identifier",
			"routing": {
				"send": {
					"property": "couponOfferCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Contracts"
					],
					"operation": [
						"Get Offer"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Offer ID",
			"name": "offerId",
			"type": "number",
			"default": "1",
			"description": "The offer id based on /offers. Not a free offer of course.",
			"routing": {
				"send": {
					"property": "offerId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Contracts"
					],
					"operation": [
						"Get Offer"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Store Count",
			"name": "storeCount",
			"type": "number",
			"default": "1",
			"description": "The store count you want to have in your contract.",
			"routing": {
				"send": {
					"property": "storeCount",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Contracts"
					],
					"operation": [
						"Get Offer"
					]
				}
			}
		},
];
