import type { INodeProperties } from 'n8n-workflow';

export const channelsChannelsGlobalDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Channels Channels Global"
					]
				}
			},
			"options": [
				{
					"name": "Get Available Channels",
					"value": "Get Available Channels",
					"action": "List all available channel for this store",
					"description": "List all available channel for this store",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/channels/"
						}
					}
				},
				{
					"name": "Get Channel Info",
					"value": "Get Channel Info",
					"action": "Get channel information",
					"description": "Get channel information",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/channels/{{$parameter[\"channelId\"]}}"
						}
					}
				},
				{
					"name": "Get Channel Categories",
					"value": "Get Channel Categories",
					"action": "Get channel categories",
					"description": "Get channel categories",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/channels/{{$parameter[\"channelId\"]}}/categories"
						}
					}
				},
				{
					"name": "Get Channel Columns",
					"value": "Get Channel Columns",
					"action": "Get channel columns",
					"description": "Get channel columns",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/channels/{{$parameter[\"channelId\"]}}/columns"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2/user/channels/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Channels Channels Global"
					],
					"operation": [
						"Get Available Channels"
					]
				}
			}
		},
		{
			"displayName": "Store ID",
			"name": "storeId",
			"required": true,
			"description": "The store identifier",
			"default": "04730364-9826-4ff3-92e4-51fccd02bf10",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "storeId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Channels Channels Global"
					],
					"operation": [
						"Get Available Channels"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/user/channels/{channelId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Channels Channels Global"
					],
					"operation": [
						"Get Channel Info"
					]
				}
			}
		},
		{
			"displayName": "Channel ID",
			"name": "channelId",
			"required": true,
			"description": "The channel identifier",
			"default": "2dc136a7-0d3d-4cc9-a825-a28a42c53e28",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Channels Channels Global"
					],
					"operation": [
						"Get Channel Info"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/user/channels/{channelId}/categories",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Channels Channels Global"
					],
					"operation": [
						"Get Channel Categories"
					]
				}
			}
		},
		{
			"displayName": "Channel ID",
			"name": "channelId",
			"required": true,
			"description": "The channel identifier",
			"default": "2dc136a7-0d3d-4cc9-a825-a28a42c53e28",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Channels Channels Global"
					],
					"operation": [
						"Get Channel Categories"
					]
				}
			}
		},
		{
			"displayName": "Accept Encoding",
			"name": "Accept-Encoding",
			"required": true,
			"description": "Indicates that the client accepts that the response will be compressed to reduce traffic size.",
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
						"Channels Channels Global"
					],
					"operation": [
						"Get Channel Categories"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/channels/{channelId}/columns",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Channels Channels Global"
					],
					"operation": [
						"Get Channel Columns"
					]
				}
			}
		},
		{
			"displayName": "Channel ID",
			"name": "channelId",
			"required": true,
			"description": "The channel identifier",
			"default": "2dc136a7-0d3d-4cc9-a825-a28a42c53e28",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Channels Channels Global"
					],
					"operation": [
						"Get Channel Columns"
					]
				}
			}
		},
		{
			"displayName": "Accept Encoding",
			"name": "Accept-Encoding",
			"required": true,
			"description": "Indicates that the client accepts that the response will be compressed to reduce traffic size.",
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
						"Channels Channels Global"
					],
					"operation": [
						"Get Channel Columns"
					]
				}
			}
		},
		{
			"displayName": "Body",
			"name": "body",
			"type": "string",
			"default": "8a76f06a-fefc-4c0d-bcfe-b210f1482977",
			"description": "The channel column identifier",
			"routing": {
				"request": {
					"body": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Channels Channels Global"
					],
					"operation": [
						"Get Channel Columns"
					]
				}
			}
		},
];
