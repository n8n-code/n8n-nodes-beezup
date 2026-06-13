import type { INodeProperties } from 'n8n-workflow';

export const catalogsCatalogDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Catalog"
					]
				}
			},
			"options": [
				{
					"name": "Catalog Store Index",
					"value": "Catalog Store Index",
					"action": "Get the index of the catalog API for this store",
					"description": "The operation will give you all the operations you will be able to do on this store for this API.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/catalogs/{{$parameter[\"storeId\"]}}"
						}
					}
				},
				{
					"name": "Catalog Get Catalog Columns",
					"value": "Catalog Get Catalog Columns",
					"action": "Get catalog column list",
					"description": "Get catalog column list",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/catalogs/{{$parameter[\"storeId\"]}}/catalogColumns"
						}
					}
				},
				{
					"name": "Catalog Change Catalog Column User Name",
					"value": "Catalog Change Catalog Column User Name",
					"action": "Change Catalog Column User Name",
					"description": "Change Catalog Column User Name",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/catalogs/{{$parameter[\"storeId\"]}}/catalogColumns/{{$parameter[\"columnId\"]}}/rename"
						}
					}
				},
				{
					"name": "Catalog Get Categories",
					"value": "Catalog Get Categories",
					"action": "Get category list",
					"description": "Get category list",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/catalogs/{{$parameter[\"storeId\"]}}/categories"
						}
					}
				},
				{
					"name": "Catalog Get Custom Columns",
					"value": "Catalog Get Custom Columns",
					"action": "Get custom column list",
					"description": "Get custom column list",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/catalogs/{{$parameter[\"storeId\"]}}/customColumns"
						}
					}
				},
				{
					"name": "Catalog Compute Expression",
					"value": "Catalog Compute Expression",
					"action": "Compute the expression for this catalog.",
					"description": "Compute the expression for this catalog.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/catalogs/{{$parameter[\"storeId\"]}}/customColumns/computeExpression"
						}
					}
				},
				{
					"name": "Catalog Delete Custom Column",
					"value": "Catalog Delete Custom Column",
					"action": "Delete custom column",
					"description": "Delete custom column",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2/user/catalogs/{{$parameter[\"storeId\"]}}/customColumns/{{$parameter[\"columnId\"]}}"
						}
					}
				},
				{
					"name": "Catalog Save Custom Column",
					"value": "Catalog Save Custom Column",
					"action": "Create or replace a custom column",
					"description": "Create or replace a custom column",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2/user/catalogs/{{$parameter[\"storeId\"]}}/customColumns/{{$parameter[\"columnId\"]}}"
						}
					}
				},
				{
					"name": "Catalog Get Custom Column Expression",
					"value": "Catalog Get Custom Column Expression",
					"action": "Get the encrypted custom column expression",
					"description": "Get the encrypted custom column expression",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/catalogs/{{$parameter[\"storeId\"]}}/customColumns/{{$parameter[\"columnId\"]}}/expression"
						}
					}
				},
				{
					"name": "Catalog Change Custom Column Expression",
					"value": "Catalog Change Custom Column Expression",
					"action": "Change custom column expression",
					"description": "Change custom column expression",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2/user/catalogs/{{$parameter[\"storeId\"]}}/customColumns/{{$parameter[\"columnId\"]}}/expression"
						}
					}
				},
				{
					"name": "Catalog Change Custom Column User Name",
					"value": "Catalog Change Custom Column User Name",
					"action": "Change Custom Column User Name",
					"description": "Change Custom Column User Name",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/catalogs/{{$parameter[\"storeId\"]}}/customColumns/{{$parameter[\"columnId\"]}}/rename"
						}
					}
				},
				{
					"name": "Importation Get Manual Update Last Input Config",
					"value": "Importation Get Manual Update Last Input Config",
					"action": "Get the last input configuration",
					"description": "Get the last input configuration",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/catalogs/{{$parameter[\"storeId\"]}}/inputConfiguration"
						}
					}
				},
				{
					"name": "Catalog Get Product By Sku",
					"value": "Catalog Get Product By Sku",
					"action": "Get product by Sku",
					"description": "Get product by Sku",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/catalogs/{{$parameter[\"storeId\"]}}/products"
						}
					}
				},
				{
					"name": "Catalog Get Products",
					"value": "Catalog Get Products",
					"action": "Get product list",
					"description": "Get product list",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/catalogs/{{$parameter[\"storeId\"]}}/products/list"
						}
					}
				},
				{
					"name": "Catalog Get Random Products",
					"value": "Catalog Get Random Products",
					"action": "Get random product list",
					"description": "We will return 10 products randomly selected with all product values",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/catalogs/{{$parameter[\"storeId\"]}}/products/random"
						}
					}
				},
				{
					"name": "Catalog Get Product By Product ID",
					"value": "Catalog Get Product By Product ID",
					"action": "Get product by ProductId",
					"description": "Get product by ProductId",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/catalogs/{{$parameter[\"storeId\"]}}/products/{{$parameter[\"productId\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2/user/catalogs/{storeId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Store Index"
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
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Store Index"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/user/catalogs/{storeId}/catalogColumns",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Get Catalog Columns"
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
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Get Catalog Columns"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/catalogs/{storeId}/catalogColumns/{columnId}/rename",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Change Catalog Column User Name"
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
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Change Catalog Column User Name"
					]
				}
			}
		},
		{
			"displayName": "Column ID",
			"name": "columnId",
			"required": true,
			"description": "The catalog column identifier",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Change Catalog Column User Name"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Colum Name",
			"name": "userColumName",
			"type": "string",
			"default": "My SKU",
			"description": "Column named by the user",
			"routing": {
				"send": {
					"property": "userColumName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Change Catalog Column User Name"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/user/catalogs/{storeId}/categories",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Get Categories"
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
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Get Categories"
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
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Get Categories"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/user/catalogs/{storeId}/customColumns",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Get Custom Columns"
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
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Get Custom Columns"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/catalogs/{storeId}/customColumns/computeExpression",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Compute Expression"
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
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Compute Expression"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Encrypted Expression",
			"name": "encryptedExpression",
			"type": "string",
			"default": "uziushdczaniodnndonisodndsiondsoidsndoin",
			"description": "The encrypted excel expression of the column",
			"routing": {
				"send": {
					"property": "encryptedExpression",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Compute Expression"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Product Values",
			"name": "productValues",
			"type": "json",
			"default": "{\n  \"012929c0-e78b-462a-a96e-25c061575385\": \"http://media.conforama.fr/Medias/500000/80000/5000/500/10/G_585511_A.jpg\",\n  \"46602e10-bc45-4944-a440-63d5f7ece1f8\": \"42\",\n  \"68082b11-4ffd-4bec-964a-465a471c7d37\": \"SKU1234\",\n  \"b6d74510-41ce-42ec-947a-0bdf62e9beee\": \"Refrigerateur\",\n  \"ba270fa0-8482-46be-905a-cae4ca746b92\": \"http://www.conforama.fr/gros-electromenager/encastrable/refrigerateur-encastrable/refrigerateur-combine-161-litres-far-r5115s/p/585511\"\n}",
			"description": "The key is the column identifier",
			"routing": {
				"send": {
					"property": "productValues",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Compute Expression"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v2/user/catalogs/{storeId}/customColumns/{columnId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Delete Custom Column"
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
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Delete Custom Column"
					]
				}
			}
		},
		{
			"displayName": "Column ID",
			"name": "columnId",
			"required": true,
			"description": "The custom column identifier",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Delete Custom Column"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2/user/catalogs/{storeId}/customColumns/{columnId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Save Custom Column"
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
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Save Custom Column"
					]
				}
			}
		},
		{
			"displayName": "Column ID",
			"name": "columnId",
			"required": true,
			"description": "The custom column identifier",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Save Custom Column"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Display Group Name",
			"name": "displayGroupName",
			"type": "string",
			"default": "Category",
			"description": "Indicate the display group name where the column must be putted",
			"routing": {
				"send": {
					"property": "displayGroupName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Save Custom Column"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Encrypted Blockly Expression",
			"name": "encryptedBlocklyExpression",
			"type": "string",
			"default": "apokpoa,opz,sixsoisiosnoisn",
			"description": "The encrypted XML Blockly representation of the expression",
			"routing": {
				"send": {
					"property": "encryptedBlocklyExpression",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Save Custom Column"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Encrypted Expression",
			"name": "encryptedExpression",
			"type": "string",
			"default": "uziushdczaniodnndonisodndsiondsoidsndoin",
			"description": "The encrypted excel expression of the column",
			"routing": {
				"send": {
					"property": "encryptedExpression",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Save Custom Column"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Column Name",
			"name": "userColumnName",
			"type": "string",
			"default": "My SKU",
			"description": "Column named by the user",
			"routing": {
				"send": {
					"property": "userColumnName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Save Custom Column"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/user/catalogs/{storeId}/customColumns/{columnId}/expression",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Get Custom Column Expression"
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
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Get Custom Column Expression"
					]
				}
			}
		},
		{
			"displayName": "Column ID",
			"name": "columnId",
			"required": true,
			"description": "The custom column identifier",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Get Custom Column Expression"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2/user/catalogs/{storeId}/customColumns/{columnId}/expression",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Change Custom Column Expression"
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
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Change Custom Column Expression"
					]
				}
			}
		},
		{
			"displayName": "Column ID",
			"name": "columnId",
			"required": true,
			"description": "The custom column identifier",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Change Custom Column Expression"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Encrypted Blockly Expression",
			"name": "encryptedBlocklyExpression",
			"type": "string",
			"default": "apokpoa,opz,sixsoisiosnoisn",
			"description": "The encrypted XML Blockly representation of the expression",
			"routing": {
				"send": {
					"property": "encryptedBlocklyExpression",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Change Custom Column Expression"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Encrypted Expression",
			"name": "encryptedExpression",
			"type": "string",
			"default": "uziushdczaniodnndonisodndsiondsoidsndoin",
			"description": "The encrypted excel expression of the column",
			"routing": {
				"send": {
					"property": "encryptedExpression",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Change Custom Column Expression"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/catalogs/{storeId}/customColumns/{columnId}/rename",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Change Custom Column User Name"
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
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Change Custom Column User Name"
					]
				}
			}
		},
		{
			"displayName": "Column ID",
			"name": "columnId",
			"required": true,
			"description": "The custom column identifier",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Change Custom Column User Name"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Colum Name",
			"name": "userColumName",
			"type": "string",
			"default": "My SKU",
			"description": "Column named by the user",
			"routing": {
				"send": {
					"property": "userColumName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Change Custom Column User Name"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/user/catalogs/{storeId}/inputConfiguration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Catalog"
					],
					"operation": [
						"Importation Get Manual Update Last Input Config"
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
						"Catalogs Catalog"
					],
					"operation": [
						"Importation Get Manual Update Last Input Config"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/user/catalogs/{storeId}/products",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Get Product By Sku"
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
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Get Product By Sku"
					]
				}
			}
		},
		{
			"displayName": "Sku",
			"name": "sku",
			"required": true,
			"description": "The product sku you want to get",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "sku",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Get Product By Sku"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/catalogs/{storeId}/products/list",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Get Products"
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
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Get Products"
					]
				}
			}
		},
		{
			"displayName": "Category Path",
			"name": "categoryPath",
			"type": "json",
			"default": "[\n  \"Vêtements\",\n  \"Femmes\",\n  \"Chaussures\"\n]",
			"description": "The catalog category path",
			"routing": {
				"send": {
					"property": "categoryPath",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Get Products"
					]
				}
			}
		},
		{
			"displayName": "Column ID List",
			"name": "columnIdList",
			"type": "json",
			"default": "[\n  \"bea7c21e-948b-4ac3-9ffd-4396e62c4163\"\n]",
			"routing": {
				"send": {
					"property": "columnIdList",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Get Products"
					]
				}
			}
		},
		{
			"displayName": "Ean",
			"name": "ean",
			"type": "string",
			"default": "MySku123",
			"description": "Search for product by ean",
			"routing": {
				"send": {
					"property": "ean",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Get Products"
					]
				}
			}
		},
		{
			"displayName": "Exists",
			"name": "exists",
			"type": "boolean",
			"default": "true",
			"description": "Search for existing products or not. If null you will received both.",
			"routing": {
				"send": {
					"property": "exists",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Get Products"
					]
				}
			}
		},
		{
			"displayName": "Mpn",
			"name": "mpn",
			"type": "string",
			"default": "MySku123",
			"description": "Search for product by mpn",
			"routing": {
				"send": {
					"property": "mpn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Get Products"
					]
				}
			}
		},
		{
			"displayName": "Order By Catalog Column ID",
			"name": "orderByCatalogColumnId",
			"type": "string",
			"default": "bea7c21e-948b-4ac3-9ffd-4396e62c4163",
			"description": "The catalog column identifier (catalog or custom column)",
			"routing": {
				"send": {
					"property": "orderByCatalogColumnId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Get Products"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Page Number",
			"name": "pageNumber",
			"type": "number",
			"default": "1",
			"description": "Indicates the page number",
			"routing": {
				"send": {
					"property": "pageNumber",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Get Products"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Page Size",
			"name": "pageSize",
			"type": "number",
			"default": "100",
			"description": "Indicate the item count per page",
			"routing": {
				"send": {
					"property": "pageSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Get Products"
					]
				}
			}
		},
		{
			"displayName": "Product ID List",
			"name": "productIdList",
			"type": "json",
			"default": "[\n  \"578419df-1bbf-41a6-96fa-862e42182b67\"\n]",
			"description": "Filter with a list of product identifier",
			"routing": {
				"send": {
					"property": "productIdList",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Get Products"
					]
				}
			}
		},
		{
			"displayName": "Sku",
			"name": "sku",
			"type": "string",
			"default": "MySku123",
			"description": "Search for product by sku",
			"routing": {
				"send": {
					"property": "sku",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Get Products"
					]
				}
			}
		},
		{
			"displayName": "Title",
			"name": "title",
			"type": "string",
			"default": "Frigo",
			"description": "Search for products containing this title",
			"routing": {
				"send": {
					"property": "title",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Get Products"
					]
				}
			}
		},
		{
			"displayName": "Without Sub Categories",
			"name": "withoutSubCategories",
			"type": "boolean",
			"default": "false",
			"description": "Do not retrieve sub categories. By default, this value is set to false",
			"routing": {
				"send": {
					"property": "withoutSubCategories",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Get Products"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/user/catalogs/{storeId}/products/random",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Get Random Products"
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
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Get Random Products"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/user/catalogs/{storeId}/products/{productId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Get Product By Product ID"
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
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Get Product By Product ID"
					]
				}
			}
		},
		{
			"displayName": "Product ID",
			"name": "productId",
			"required": true,
			"description": "The product identifier you want to get",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Catalog"
					],
					"operation": [
						"Catalog Get Product By Product ID"
					]
				}
			}
		},
];
