import type { INodeProperties } from 'n8n-workflow';

export const catalogsImportationCatalogInfoDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Importation Catalog Info"
					]
				}
			},
			"options": [
				{
					"name": "Importation Get Detected Catalog Columns",
					"value": "Importation Get Detected Catalog Columns",
					"action": "Get detected catalog columns during this importation.",
					"description": "Get detected catalog columns during this importation.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/catalogs/{{$parameter[\"storeId\"]}}/importations/{{$parameter[\"executionId\"]}}/catalogColumns"
						}
					}
				},
				{
					"name": "Importation Configure Catalog Column",
					"value": "Importation Configure Catalog Column",
					"action": "Configure catalog column",
					"description": "Configure catalog column",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/catalogs/{{$parameter[\"storeId\"]}}/importations/{{$parameter[\"executionId\"]}}/catalogColumns/{{$parameter[\"columnId\"]}}"
						}
					}
				},
				{
					"name": "Importation Ignore Column",
					"value": "Importation Ignore Column",
					"action": "Ignore Column",
					"description": "Ignore Column",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/catalogs/{{$parameter[\"storeId\"]}}/importations/{{$parameter[\"executionId\"]}}/catalogColumns/{{$parameter[\"columnId\"]}}/ignore"
						}
					}
				},
				{
					"name": "Importation Map Catalog Column",
					"value": "Importation Map Catalog Column",
					"action": "Map catalog column to a BeezUP column",
					"description": "Map catalog column to a BeezUP column",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/catalogs/{{$parameter[\"storeId\"]}}/importations/{{$parameter[\"executionId\"]}}/catalogColumns/{{$parameter[\"columnId\"]}}/map"
						}
					}
				},
				{
					"name": "Importation Reattend Column",
					"value": "Importation Reattend Column",
					"action": "Reattend Column",
					"description": "Reattend Column",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/catalogs/{{$parameter[\"storeId\"]}}/importations/{{$parameter[\"executionId\"]}}/catalogColumns/{{$parameter[\"columnId\"]}}/reattend"
						}
					}
				},
				{
					"name": "Importation Unmap Catalog Column",
					"value": "Importation Unmap Catalog Column",
					"action": "Unmap catalog column",
					"description": "Unmap catalog column",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/catalogs/{{$parameter[\"storeId\"]}}/importations/{{$parameter[\"executionId\"]}}/catalogColumns/{{$parameter[\"columnId\"]}}/unmap"
						}
					}
				},
				{
					"name": "Importation Get Custom Columns",
					"value": "Importation Get Custom Columns",
					"action": "Get custom columns currently place in this importation",
					"description": "Get custom columns currently place in this importation",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/catalogs/{{$parameter[\"storeId\"]}}/importations/{{$parameter[\"executionId\"]}}/customColumns"
						}
					}
				},
				{
					"name": "Importation Delete Custom Column",
					"value": "Importation Delete Custom Column",
					"action": "Delete Custom Column",
					"description": "Delete Custom Column",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2/user/catalogs/{{$parameter[\"storeId\"]}}/importations/{{$parameter[\"executionId\"]}}/customColumns/{{$parameter[\"columnId\"]}}"
						}
					}
				},
				{
					"name": "Importation Save Custom Column",
					"value": "Importation Save Custom Column",
					"action": "Create or replace a custom column",
					"description": "Create or replace a custom column",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2/user/catalogs/{{$parameter[\"storeId\"]}}/importations/{{$parameter[\"executionId\"]}}/customColumns/{{$parameter[\"columnId\"]}}"
						}
					}
				},
				{
					"name": "Importation Get Custom Column Expression",
					"value": "Importation Get Custom Column Expression",
					"action": "Get the encrypted custom column expression in this importation",
					"description": "Get the encrypted custom column expression in this importation",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/catalogs/{{$parameter[\"storeId\"]}}/importations/{{$parameter[\"executionId\"]}}/customColumns/{{$parameter[\"columnId\"]}}/expression"
						}
					}
				},
				{
					"name": "Importation Map Custom Column",
					"value": "Importation Map Custom Column",
					"action": "Map custom column to a BeezUP column",
					"description": "Map custom column to a BeezUP column",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/catalogs/{{$parameter[\"storeId\"]}}/importations/{{$parameter[\"executionId\"]}}/customColumns/{{$parameter[\"columnId\"]}}/map"
						}
					}
				},
				{
					"name": "Importation Unmap Custom Column",
					"value": "Importation Unmap Custom Column",
					"action": "Unmap custom column",
					"description": "Unmap custom column",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/catalogs/{{$parameter[\"storeId\"]}}/importations/{{$parameter[\"executionId\"]}}/customColumns/{{$parameter[\"columnId\"]}}/unmap"
						}
					}
				},
				{
					"name": "Importation Get Product Sample",
					"value": "Importation Get Product Sample",
					"action": "Get the product sample related to this importation with all columns (catalog and custom)",
					"description": "Get the product sample related to this importation with all columns (catalog and custom)",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/catalogs/{{$parameter[\"storeId\"]}}/importations/{{$parameter[\"executionId\"]}}/productSamples/{{$parameter[\"productSampleIndex\"]}}"
						}
					}
				},
				{
					"name": "Importation Get Product Sample Custom Column Value",
					"value": "Importation Get Product Sample Custom Column Value",
					"action": "Get product sample custom column value related to this importation.",
					"description": "/!\\ Use this operation only when you just changed the custom column expression and you want to get a precise the property value. Otherwise use the operation Importation_GetProductSample which will give you all property values",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/catalogs/{{$parameter[\"storeId\"]}}/importations/{{$parameter[\"executionId\"]}}/productSamples/{{$parameter[\"productSampleIndex\"]}}/customColumns/{{$parameter[\"columnId\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2/user/catalogs/{storeId}/importations/{executionId}/catalogColumns",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Get Detected Catalog Columns"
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
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Get Detected Catalog Columns"
					]
				}
			}
		},
		{
			"displayName": "Execution ID",
			"name": "executionId",
			"required": true,
			"description": "The execution identifier of you catalog importation",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Get Detected Catalog Columns"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/catalogs/{storeId}/importations/{executionId}/catalogColumns/{columnId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Configure Catalog Column"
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
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Configure Catalog Column"
					]
				}
			}
		},
		{
			"displayName": "Execution ID",
			"name": "executionId",
			"required": true,
			"description": "The execution identifier of you catalog importation",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Configure Catalog Column"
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
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Configure Catalog Column"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Catalog Column",
			"name": "catalogColumn",
			"type": "json",
			"default": "{\n  \"catalogColumnName\": \"SKU\",\n  \"configuration\": {\n    \"beezUPColumnName\": \"CategoryFirstLevel\",\n    \"canBeTruncated\": \"false\",\n    \"columnCultureName\": \"fr-FR\",\n    \"columnDataType\": \"String\",\n    \"columnFormat\": \"MM/dd/yyyy\",\n    \"columnImportance\": \"Required\",\n    \"displayGroupName\": \"Category\"\n  },\n  \"duplicateProductValueConfiguration\": {\n    \"compareOptions\": \"IgnoreCase\",\n    \"strategy\": \"KeepFirstDuplicateProductOnly\"\n  },\n  \"id\": \"8a76f06a-fefc-4c0d-bcfe-b210f1482977\",\n  \"ignored\": \"true\",\n  \"userColumName\": \"My SKU\"\n}",
			"description": "The catalog column configuration",
			"routing": {
				"send": {
					"property": "catalogColumn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Configure Catalog Column"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/catalogs/{storeId}/importations/{executionId}/catalogColumns/{columnId}/ignore",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Ignore Column"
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
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Ignore Column"
					]
				}
			}
		},
		{
			"displayName": "Execution ID",
			"name": "executionId",
			"required": true,
			"description": "The execution identifier of you catalog importation",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Ignore Column"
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
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Ignore Column"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/catalogs/{storeId}/importations/{executionId}/catalogColumns/{columnId}/map",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Map Catalog Column"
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
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Map Catalog Column"
					]
				}
			}
		},
		{
			"displayName": "Execution ID",
			"name": "executionId",
			"required": true,
			"description": "The execution identifier of you catalog importation",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Map Catalog Column"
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
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Map Catalog Column"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Beez UP Column Name",
			"name": "beezUPColumnName",
			"type": "string",
			"default": "CategoryFirstLevel",
			"description": "The BeezUP column name",
			"routing": {
				"send": {
					"property": "beezUPColumnName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Map Catalog Column"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/catalogs/{storeId}/importations/{executionId}/catalogColumns/{columnId}/reattend",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Reattend Column"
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
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Reattend Column"
					]
				}
			}
		},
		{
			"displayName": "Execution ID",
			"name": "executionId",
			"required": true,
			"description": "The execution identifier of you catalog importation",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Reattend Column"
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
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Reattend Column"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/catalogs/{storeId}/importations/{executionId}/catalogColumns/{columnId}/unmap",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Unmap Catalog Column"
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
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Unmap Catalog Column"
					]
				}
			}
		},
		{
			"displayName": "Execution ID",
			"name": "executionId",
			"required": true,
			"description": "The execution identifier of you catalog importation",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Unmap Catalog Column"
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
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Unmap Catalog Column"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/user/catalogs/{storeId}/importations/{executionId}/customColumns",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Get Custom Columns"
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
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Get Custom Columns"
					]
				}
			}
		},
		{
			"displayName": "Execution ID",
			"name": "executionId",
			"required": true,
			"description": "The execution identifier of you catalog importation",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Get Custom Columns"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v2/user/catalogs/{storeId}/importations/{executionId}/customColumns/{columnId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Delete Custom Column"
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
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Delete Custom Column"
					]
				}
			}
		},
		{
			"displayName": "Execution ID",
			"name": "executionId",
			"required": true,
			"description": "The execution identifier of you catalog importation",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Delete Custom Column"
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
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Delete Custom Column"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2/user/catalogs/{storeId}/importations/{executionId}/customColumns/{columnId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Save Custom Column"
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
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Save Custom Column"
					]
				}
			}
		},
		{
			"displayName": "Execution ID",
			"name": "executionId",
			"required": true,
			"description": "The execution identifier of you catalog importation",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Save Custom Column"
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
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Save Custom Column"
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
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Save Custom Column"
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
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Save Custom Column"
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
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Save Custom Column"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/user/catalogs/{storeId}/importations/{executionId}/customColumns/{columnId}/expression",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Get Custom Column Expression"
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
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Get Custom Column Expression"
					]
				}
			}
		},
		{
			"displayName": "Execution ID",
			"name": "executionId",
			"required": true,
			"description": "The execution identifier of you catalog importation",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Get Custom Column Expression"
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
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Get Custom Column Expression"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/catalogs/{storeId}/importations/{executionId}/customColumns/{columnId}/map",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Map Custom Column"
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
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Map Custom Column"
					]
				}
			}
		},
		{
			"displayName": "Execution ID",
			"name": "executionId",
			"required": true,
			"description": "The execution identifier of you catalog importation",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Map Custom Column"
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
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Map Custom Column"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Beez UP Column Name",
			"name": "beezUPColumnName",
			"type": "string",
			"default": "CategoryFirstLevel",
			"description": "The BeezUP column name",
			"routing": {
				"send": {
					"property": "beezUPColumnName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Map Custom Column"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/catalogs/{storeId}/importations/{executionId}/customColumns/{columnId}/unmap",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Unmap Custom Column"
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
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Unmap Custom Column"
					]
				}
			}
		},
		{
			"displayName": "Execution ID",
			"name": "executionId",
			"required": true,
			"description": "The execution identifier of you catalog importation",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Unmap Custom Column"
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
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Unmap Custom Column"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/user/catalogs/{storeId}/importations/{executionId}/productSamples/{productSampleIndex}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Get Product Sample"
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
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Get Product Sample"
					]
				}
			}
		},
		{
			"displayName": "Execution ID",
			"name": "executionId",
			"required": true,
			"description": "The execution identifier of you catalog importation",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Get Product Sample"
					]
				}
			}
		},
		{
			"displayName": "Product Sample Index",
			"name": "productSampleIndex",
			"required": true,
			"description": "Index of the product sample. Starting from 0 to 99.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Get Product Sample"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/user/catalogs/{storeId}/importations/{executionId}/productSamples/{productSampleIndex}/customColumns/{columnId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Get Product Sample Custom Column Value"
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
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Get Product Sample Custom Column Value"
					]
				}
			}
		},
		{
			"displayName": "Execution ID",
			"name": "executionId",
			"required": true,
			"description": "The execution identifier of you catalog importation",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Get Product Sample Custom Column Value"
					]
				}
			}
		},
		{
			"displayName": "Product Sample Index",
			"name": "productSampleIndex",
			"required": true,
			"description": "Index of the product sample. Starting from 0 to 99.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Get Product Sample Custom Column Value"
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
						"Catalogs Importation Catalog Info"
					],
					"operation": [
						"Importation Get Product Sample Custom Column Value"
					]
				}
			}
		},
];
