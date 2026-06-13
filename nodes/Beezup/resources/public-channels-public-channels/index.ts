import type { INodeProperties } from 'n8n-workflow';

export const publicChannelsPublicChannelsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Public Channels Public Channels"
					]
				}
			},
			"options": [
				{
					"name": "Get Channels Index",
					"value": "Get Channels Index",
					"action": "Get public channel index",
					"description": "Use this operation to get the correct link to the channels and to the list of values",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/public/channels/"
						}
					}
				},
				{
					"name": "Get Channels",
					"value": "Get Channels",
					"action": "The channel list for one country",
					"description": "The channel list for one country",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/public/channels/{{$parameter[\"countryIsoCode\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2/public/channels/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Public Channels Public Channels"
					],
					"operation": [
						"Get Channels Index"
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
						"Public Channels Public Channels"
					],
					"operation": [
						"Get Channels Index"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/public/channels/{countryIsoCode}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Public Channels Public Channels"
					],
					"operation": [
						"Get Channels"
					]
				}
			}
		},
		{
			"displayName": "Country Iso Code",
			"name": "countryIsoCode",
			"required": true,
			"description": "The country iso code alpha 3 based on this: https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3#Decoding_table \\\nTo know which country are available you have to use the operation: GetChannelsByCountry\n",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Public Channels Public Channels"
					],
					"operation": [
						"Get Channels"
					]
				}
			}
		},
		{
			"displayName": "Accept Encoding",
			"name": "Accept-Encoding",
			"required": true,
			"description": "Allows the client to indicate whether it accepts a compressed encoding to reduce traffic size.",
			"default": "[\n  null\n]",
			"type": "json",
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
						"Public Channels Public Channels"
					],
					"operation": [
						"Get Channels"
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
						"Public Channels Public Channels"
					],
					"operation": [
						"Get Channels"
					]
				}
			}
		},
];
