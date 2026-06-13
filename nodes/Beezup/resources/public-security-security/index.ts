import type { INodeProperties } from 'n8n-workflow';

export const publicSecuritySecurityDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Public Security Security"
					]
				}
			},
			"options": [
				{
					"name": "Login",
					"value": "Login",
					"action": "Login",
					"description": "User Login - The login will give your tokens",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/public/security/login"
						}
					}
				},
				{
					"name": "Lost Password",
					"value": "Lost Password",
					"action": "Lost password",
					"description": "Lost password - Your password will be regenerated and sent to your email",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/public/security/lostpassword"
						}
					}
				},
				{
					"name": "Register",
					"value": "Register",
					"action": "User Registration",
					"description": "User Registration - Create a new user on BeezUP",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/public/security/register"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /v2/public/security/login",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Public Security Security"
					],
					"operation": [
						"Login"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Login",
			"name": "login",
			"type": "string",
			"default": "paulsimon@mysupercompany.com",
			"description": "The email",
			"routing": {
				"send": {
					"property": "login",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Public Security Security"
					],
					"operation": [
						"Login"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Password",
			"name": "password",
			"type": "string",
			"default": "I@mW0nder$Full",
			"description": "Your password",
			"routing": {
				"send": {
					"property": "password",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Public Security Security"
					],
					"operation": [
						"Login"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/public/security/lostpassword",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Public Security Security"
					],
					"operation": [
						"Lost Password"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/public/security/lostpassword<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Public Security Security"
					],
					"operation": [
						"Lost Password"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/public/security/register",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Public Security Security"
					],
					"operation": [
						"Register"
					]
				}
			}
		},
		{
			"displayName": "Commercial Owner User ID",
			"name": "commercialOwnerUserId",
			"type": "string",
			"default": "47ea14ab-195d-4f9a-a24e-32c329ee40f6",
			"description": "The user id of your commercial in BeezUP.",
			"routing": {
				"send": {
					"property": "commercialOwnerUserId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Public Security Security"
					],
					"operation": [
						"Register"
					]
				}
			}
		},
		{
			"displayName": "Culture Name",
			"name": "cultureName",
			"type": "string",
			"default": "en-GB",
			"description": "Can be null. Default: en-GB. The culture name you want to use. FYI. \\\nThe email activation will use this culture.\n",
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
						"Public Security Security"
					],
					"operation": [
						"Register"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Email",
			"name": "email",
			"type": "string",
			"default": "myemail@mycompany.com",
			"description": "Your email. We refuse disposable email.",
			"routing": {
				"send": {
					"property": "email",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Public Security Security"
					],
					"operation": [
						"Register"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Password",
			"name": "password",
			"type": "string",
			"default": "I@mW0nder$Full",
			"description": "The password you want to use for your new account. \\\nThe password length must be greater or equals to 6 and lower or equals to 128. \\\nThe password must contains at least one number and one special character\n",
			"routing": {
				"send": {
					"property": "password",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Public Security Security"
					],
					"operation": [
						"Register"
					]
				}
			}
		},
];
