import type { INodeProperties } from 'n8n-workflow';

export const customerAccountDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Account"
					]
				}
			},
			"options": [
				{
					"name": "Get User Account Info",
					"value": "Get User Account Info",
					"action": "Get user account information",
					"description": "Get user account information",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/customer/account"
						}
					}
				},
				{
					"name": "Activate User Account",
					"value": "Activate User Account",
					"action": "Activate the user account",
					"description": "Activate the user account",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/customer/account/activate"
						}
					}
				},
				{
					"name": "Change Email",
					"value": "Change Email",
					"action": "Change user email",
					"description": "Change user email",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/customer/account/changeEmail"
						}
					}
				},
				{
					"name": "Change Password",
					"value": "Change Password",
					"action": "Change user password",
					"description": "Change user password",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/customer/account/changePassword"
						}
					}
				},
				{
					"name": "Save Company Info",
					"value": "Save Company Info",
					"action": "Change company information",
					"description": "Change company information",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2/user/customer/account/companyInfo"
						}
					}
				},
				{
					"name": "Get Credit Card Info",
					"value": "Get Credit Card Info",
					"action": "Get credit card information",
					"description": "Get credit card information",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/customer/account/creditCardInfo"
						}
					}
				},
				{
					"name": "Save Credit Card Info",
					"value": "Save Credit Card Info",
					"action": "Save user credit card info",
					"description": "Save user credit card info",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2/user/customer/account/creditCardInfo"
						}
					}
				},
				{
					"name": "Save Personal Info",
					"value": "Save Personal Info",
					"action": "Save user personal information",
					"description": "Save user personal information",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2/user/customer/account/personalInfo"
						}
					}
				},
				{
					"name": "Get Profile Picture Info",
					"value": "Get Profile Picture Info",
					"action": "Get profile picture information",
					"description": "Get profile picture information",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/customer/account/profilePictureInfo"
						}
					}
				},
				{
					"name": "Save Profile Picture Info",
					"value": "Save Profile Picture Info",
					"action": "Change user picture information",
					"description": "Change user picture information",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2/user/customer/account/profilePictureInfo"
						}
					}
				},
				{
					"name": "Resend Email Activation",
					"value": "Resend Email Activation",
					"action": "Resend email activation",
					"description": "Resend email activation",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/customer/account/resendEmailActivation"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2/user/customer/account",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Account"
					],
					"operation": [
						"Get User Account Info"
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
						"Customer Account"
					],
					"operation": [
						"Get User Account Info"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/customer/account/activate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Account"
					],
					"operation": [
						"Activate User Account"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/customer/account/activate<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Account"
					],
					"operation": [
						"Activate User Account"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/customer/account/changeEmail",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Account"
					],
					"operation": [
						"Change Email"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "New Email",
			"name": "newEmail",
			"type": "string",
			"default": "paulsimon@mysupercompany.com",
			"description": "The email",
			"routing": {
				"send": {
					"property": "newEmail",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Account"
					],
					"operation": [
						"Change Email"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/customer/account/changePassword",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Account"
					],
					"operation": [
						"Change Password"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "New Password",
			"name": "newPassword",
			"type": "string",
			"default": "",
			"description": "Your new password. Which must respect the same constraints as the user registeration",
			"routing": {
				"send": {
					"property": "newPassword",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Account"
					],
					"operation": [
						"Change Password"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Old Password",
			"name": "oldPassword",
			"type": "string",
			"default": "",
			"description": "Your current password",
			"routing": {
				"send": {
					"property": "oldPassword",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Account"
					],
					"operation": [
						"Change Password"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2/user/customer/account/companyInfo",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Account"
					],
					"operation": [
						"Save Company Info"
					]
				}
			}
		},
		{
			"displayName": "Accounting Emails",
			"name": "accountingEmails",
			"type": "json",
			"default": "[\n  \"myaccountemail@mysupercompany.com\"\n]",
			"description": "Your company accounting emails",
			"routing": {
				"send": {
					"property": "accountingEmails",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Account"
					],
					"operation": [
						"Save Company Info"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Address",
			"name": "address",
			"type": "string",
			"default": "21 jump street",
			"description": "Your address",
			"routing": {
				"send": {
					"property": "address",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Account"
					],
					"operation": [
						"Save Company Info"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "City",
			"name": "city",
			"type": "string",
			"default": "New-York",
			"description": "Your address city",
			"routing": {
				"send": {
					"property": "city",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Account"
					],
					"operation": [
						"Save Company Info"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Company",
			"name": "company",
			"type": "string",
			"default": "My super company",
			"description": "Your company name",
			"routing": {
				"send": {
					"property": "company",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Account"
					],
					"operation": [
						"Save Company Info"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Country Iso Code Alpha 3",
			"name": "countryIsoCodeAlpha3",
			"type": "string",
			"default": "FRA",
			"description": "The country iso code alpha 3 <a href=\"https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3\">(ISO 3166-1_alpha-3)</a>",
			"routing": {
				"send": {
					"property": "countryIsoCodeAlpha3",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Account"
					],
					"operation": [
						"Save Company Info"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Postal Code",
			"name": "postalCode",
			"type": "string",
			"default": "13014",
			"description": "Your address postal code",
			"routing": {
				"send": {
					"property": "postalCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Account"
					],
					"operation": [
						"Save Company Info"
					]
				}
			}
		},
		{
			"displayName": "Vat Number",
			"name": "vatNumber",
			"type": "string",
			"default": "1234567890",
			"description": "Your company VATNumber. Used for french company. This number is checked with official web service before being saved.",
			"routing": {
				"send": {
					"property": "vatNumber",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Account"
					],
					"operation": [
						"Save Company Info"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/user/customer/account/creditCardInfo",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Account"
					],
					"operation": [
						"Get Credit Card Info"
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
						"Customer Account"
					],
					"operation": [
						"Get Credit Card Info"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2/user/customer/account/creditCardInfo",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Account"
					],
					"operation": [
						"Save Credit Card Info"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Card Number",
			"name": "cardNumber",
			"type": "string",
			"default": "1234567890091234",
			"description": "Card number",
			"routing": {
				"send": {
					"property": "cardNumber",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Account"
					],
					"operation": [
						"Save Credit Card Info"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Card Verification Code",
			"name": "cardVerificationCode",
			"type": "string",
			"default": "123",
			"description": "Card Verification Code",
			"routing": {
				"send": {
					"property": "cardVerificationCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Account"
					],
					"operation": [
						"Save Credit Card Info"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Expiration Month",
			"name": "expirationMonth",
			"type": "number",
			"default": "12",
			"description": "Expiration Month",
			"routing": {
				"send": {
					"property": "expirationMonth",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Account"
					],
					"operation": [
						"Save Credit Card Info"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Expiration Year",
			"name": "expirationYear",
			"type": "number",
			"default": "2017",
			"description": "Expiration Year",
			"routing": {
				"send": {
					"property": "expirationYear",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Account"
					],
					"operation": [
						"Save Credit Card Info"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2/user/customer/account/personalInfo",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Account"
					],
					"operation": [
						"Save Personal Info"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Beez UP Time Zone ID",
			"name": "beezUPTimeZoneId",
			"type": "number",
			"default": "79",
			"description": "The time zone identifier based on the list of values /v2/user/lov/BeezUPTimeZone",
			"routing": {
				"send": {
					"property": "beezUPTimeZoneId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Account"
					],
					"operation": [
						"Save Personal Info"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "First Name",
			"name": "firstName",
			"type": "string",
			"default": "Paul",
			"description": "Your first name",
			"routing": {
				"send": {
					"property": "firstName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Account"
					],
					"operation": [
						"Save Personal Info"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Last Name",
			"name": "lastName",
			"type": "string",
			"default": "Simon",
			"description": "Your last name",
			"routing": {
				"send": {
					"property": "lastName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Account"
					],
					"operation": [
						"Save Personal Info"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Phone Number",
			"name": "phoneNumber",
			"type": "string",
			"default": "5551234",
			"description": "Your phone number",
			"routing": {
				"send": {
					"property": "phoneNumber",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Account"
					],
					"operation": [
						"Save Personal Info"
					]
				}
			}
		},
		{
			"displayName": "What I Do",
			"name": "whatIDo",
			"type": "string",
			"default": "I'm the Manager on this company",
			"description": "Your role in your company",
			"routing": {
				"send": {
					"property": "whatIDo",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Account"
					],
					"operation": [
						"Save Personal Info"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/user/customer/account/profilePictureInfo",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Account"
					],
					"operation": [
						"Get Profile Picture Info"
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
						"Customer Account"
					],
					"operation": [
						"Get Profile Picture Info"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2/user/customer/account/profilePictureInfo",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Account"
					],
					"operation": [
						"Save Profile Picture Info"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Profile Picture Selected",
			"name": "profilePictureSelected",
			"type": "options",
			"default": "initials",
			"description": "Your profile picture choice about usage of gravatar picture, initials picture or uploaded picture.",
			"options": [
				{
					"name": "Gravatar",
					"value": "gravatar"
				},
				{
					"name": "Initials",
					"value": "initials"
				},
				{
					"name": "Uploaded",
					"value": "uploaded"
				}
			],
			"routing": {
				"send": {
					"property": "profilePictureSelected",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Account"
					],
					"operation": [
						"Save Profile Picture Info"
					]
				}
			}
		},
		{
			"displayName": "Profile Picture URL",
			"name": "profilePictureUrl",
			"type": "string",
			"default": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Marlon_Brando_%28cropped%29.jpg/220px-Marlon_Brando_%28cropped%29.jpg",
			"description": "Indicate the url of your picture profil",
			"routing": {
				"send": {
					"property": "profilePictureUrl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Account"
					],
					"operation": [
						"Save Profile Picture Info"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/customer/account/resendEmailActivation",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Account"
					],
					"operation": [
						"Resend Email Activation"
					]
				}
			}
		},
];
