import type { INodeProperties } from 'n8n-workflow';

export const userListOfValuesLovDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"User List Of Values LOV"
					]
				}
			},
			"options": [
				{
					"name": "Get User Lov Index",
					"value": "Get User Lov Index",
					"action": "Get all list names",
					"description": "Get all list names",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/lov/"
						}
					}
				},
				{
					"name": "Get User List Of Values",
					"value": "Get User List Of Values",
					"action": "Get the list of values related to this list name",
					"description": "Get the list of values related to this list name",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/lov/{{$parameter[\"listName\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2/user/lov/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"User List Of Values LOV"
					],
					"operation": [
						"Get User Lov Index"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/user/lov/{listName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"User List Of Values LOV"
					],
					"operation": [
						"Get User List Of Values"
					]
				}
			}
		},
		{
			"displayName": "List Name",
			"name": "listName",
			"required": true,
			"description": "The list of value name your want to get",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"User List Of Values LOV"
					],
					"operation": [
						"Get User List Of Values"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "Accept-Language",
			"description": "Indicates that the client accepts the following languages.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"request": {
					"headers": {
						"Accept-Language": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"User List Of Values LOV"
					],
					"operation": [
						"Get User List Of Values"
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
						"User List Of Values LOV"
					],
					"operation": [
						"Get User List Of Values"
					]
				}
			}
		},
];
