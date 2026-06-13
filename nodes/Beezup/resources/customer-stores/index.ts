import type { INodeProperties } from 'n8n-workflow';

export const customerStoresDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Stores"
					]
				}
			},
			"options": [
				{
					"name": "Get Stores",
					"value": "Get Stores",
					"action": "Get store list",
					"description": "Get store list",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/customer/stores"
						}
					}
				},
				{
					"name": "Create Store",
					"value": "Create Store",
					"action": "Create a new store",
					"description": "Create a new store",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/customer/stores"
						}
					}
				},
				{
					"name": "Delete Store",
					"value": "Delete Store",
					"action": "Delete a store",
					"description": "Delete a store",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2/user/customer/stores/{{$parameter[\"storeId\"]}}"
						}
					}
				},
				{
					"name": "Get Store",
					"value": "Get Store",
					"action": "Get store's information",
					"description": "Get store's information",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/customer/stores/{{$parameter[\"storeId\"]}}"
						}
					}
				},
				{
					"name": "Update Store",
					"value": "Update Store",
					"action": "Update some store's information.",
					"description": "Update some store's information. FYI, you cannot change the country.\n",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/v2/user/customer/stores/{{$parameter[\"storeId\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2/user/customer/stores",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Stores"
					],
					"operation": [
						"Get Stores"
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
						"Customer Stores"
					],
					"operation": [
						"Get Stores"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/customer/stores",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Stores"
					],
					"operation": [
						"Create Store"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Country Iso Code Alpha 3",
			"name": "countryIsoCodeAlpha3",
			"type": "string",
			"default": "DEU",
			"description": "The country iso code alpha 3 based on the list of values /user/lov/StoreCountry",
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
						"Customer Stores"
					],
					"operation": [
						"Create Store"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "string",
			"default": "64f43358-63a1-47f7-97ec-0301fc39956b",
			"description": "The store identifier",
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Stores"
					],
					"operation": [
						"Create Store"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "My Store",
			"description": "The store name. Must be unique.",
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
						"Customer Stores"
					],
					"operation": [
						"Create Store"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Sectors",
			"name": "sectors",
			"type": "json",
			"default": "[\n  \"ANIMALERIE\",\n  \"AUTOMOTO\"\n]",
			"description": "The store's sectors based on the list of values /user/lov/ParamSector",
			"routing": {
				"send": {
					"property": "sectors",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Stores"
					],
					"operation": [
						"Create Store"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "URL",
			"name": "url",
			"type": "string",
			"default": "http://www.mystore.com",
			"description": "The url of your store",
			"routing": {
				"send": {
					"property": "url",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Stores"
					],
					"operation": [
						"Create Store"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v2/user/customer/stores/{storeId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Stores"
					],
					"operation": [
						"Delete Store"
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
						"Customer Stores"
					],
					"operation": [
						"Delete Store"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/user/customer/stores/{storeId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Stores"
					],
					"operation": [
						"Get Store"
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
						"Customer Stores"
					],
					"operation": [
						"Get Store"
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
						"Customer Stores"
					],
					"operation": [
						"Get Store"
					]
				}
			}
		},
		{
			"displayName": "PATCH /v2/user/customer/stores/{storeId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Stores"
					],
					"operation": [
						"Update Store"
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
						"Customer Stores"
					],
					"operation": [
						"Update Store"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "My Store",
			"description": "The store name. Must be unique.",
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
						"Customer Stores"
					],
					"operation": [
						"Update Store"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Sectors",
			"name": "sectors",
			"type": "json",
			"default": "[\n  \"ANIMALERIE\",\n  \"AUTOMOTO\"\n]",
			"description": "The store's sectors based on the list of values /user/lov/ParamSector",
			"routing": {
				"send": {
					"property": "sectors",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Stores"
					],
					"operation": [
						"Update Store"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "URL",
			"name": "url",
			"type": "string",
			"default": "http://www.mystore.com",
			"description": "The url of your store",
			"routing": {
				"send": {
					"property": "url",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Stores"
					],
					"operation": [
						"Update Store"
					]
				}
			}
		},
];
