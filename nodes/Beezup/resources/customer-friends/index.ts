import type { INodeProperties } from 'n8n-workflow';

export const customerFriendsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Friends"
					]
				}
			},
			"options": [
				{
					"name": "Get Friend Info",
					"value": "Get Friend Info",
					"action": "Get friend information",
					"description": "Get friend information",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/customer/friends/{{$parameter[\"userId\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2/user/customer/friends/{userId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Friends"
					],
					"operation": [
						"Get Friend Info"
					]
				}
			}
		},
		{
			"displayName": "User ID",
			"name": "userId",
			"required": true,
			"description": "Your friend user id",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Friends"
					],
					"operation": [
						"Get Friend Info"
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
						"Customer Friends"
					],
					"operation": [
						"Get Friend Info"
					]
				}
			}
		},
];
