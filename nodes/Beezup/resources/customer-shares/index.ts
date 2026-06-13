import type { INodeProperties } from 'n8n-workflow';

export const customerSharesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Shares"
					]
				}
			},
			"options": [
				{
					"name": "Get Store Shares",
					"value": "Get Store Shares",
					"action": "Get shares related to this store",
					"description": "Get shares related to this store",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/customer/stores/{{$parameter[\"storeId\"]}}/shares"
						}
					}
				},
				{
					"name": "Share Store",
					"value": "Share Store",
					"action": "Share a store to another user",
					"description": "Share a store to another user",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/customer/stores/{{$parameter[\"storeId\"]}}/shares"
						}
					}
				},
				{
					"name": "Delete Store Share",
					"value": "Delete Store Share",
					"action": "Delete a share of a store to another user",
					"description": "Delete a share of a store to another user",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2/user/customer/stores/{{$parameter[\"storeId\"]}}/shares/{{$parameter[\"userId\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2/user/customer/stores/{storeId}/shares",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Shares"
					],
					"operation": [
						"Get Store Shares"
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
						"Customer Shares"
					],
					"operation": [
						"Get Store Shares"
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
						"Customer Shares"
					],
					"operation": [
						"Get Store Shares"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/customer/stores/{storeId}/shares",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Shares"
					],
					"operation": [
						"Share Store"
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
						"Customer Shares"
					],
					"operation": [
						"Share Store"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/customer/stores/{storeId}/shares<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Shares"
					],
					"operation": [
						"Share Store"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v2/user/customer/stores/{storeId}/shares/{userId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Shares"
					],
					"operation": [
						"Delete Store Share"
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
						"Customer Shares"
					],
					"operation": [
						"Delete Store Share"
					]
				}
			}
		},
		{
			"displayName": "User ID",
			"name": "userId",
			"required": true,
			"description": "The friend user id",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Shares"
					],
					"operation": [
						"Delete Store Share"
					]
				}
			}
		},
];
