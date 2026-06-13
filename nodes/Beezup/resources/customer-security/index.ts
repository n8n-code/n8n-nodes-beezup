import type { INodeProperties } from 'n8n-workflow';

export const customerSecurityDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Security"
					]
				}
			},
			"options": [
				{
					"name": "Logout",
					"value": "Logout",
					"action": "Log out the current user from go2",
					"description": "Log out the current user from go2",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/customer/security/logout"
						}
					}
				},
				{
					"name": "Zendesk Token",
					"value": "Zendesk Token",
					"action": "Zendesk token",
					"description": "Zendesk token - Generates a JWT token to access BeezUP restricted Help Center in SSO as described here: https://support.zendesk.com/hc/en-us/articles/222874768-Using-restricted-Help-Center-content-with-the-Web-Widget",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/customer/zendeskToken"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /v2/user/customer/security/logout",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Security"
					],
					"operation": [
						"Logout"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/user/customer/zendeskToken",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Security"
					],
					"operation": [
						"Zendesk Token"
					]
				}
			}
		},
];
