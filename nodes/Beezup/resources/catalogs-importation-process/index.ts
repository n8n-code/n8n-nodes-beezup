import type { INodeProperties } from 'n8n-workflow';

export const catalogsImportationProcessDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Importation Process"
					]
				}
			},
			"options": [
				{
					"name": "Importation Get Reportings All Stores",
					"value": "Importation Get Reportings All Stores",
					"action": "Get the latest catalog importation reporting for all your stores",
					"description": "Get the latest catalog importation reporting for all your stores",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/catalogs/importations"
						}
					}
				},
				{
					"name": "Importation Get Reportings",
					"value": "Importation Get Reportings",
					"action": "Get the latest catalog importation reporting",
					"description": "Get the latest catalog importation reporting",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/catalogs/{{$parameter[\"storeId\"]}}/importations"
						}
					}
				},
				{
					"name": "Importation Start Manual Update",
					"value": "Importation Start Manual Update",
					"action": "Start Manual Import",
					"description": "Start Manual Import",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/catalogs/{{$parameter[\"storeId\"]}}/importations/start"
						}
					}
				},
				{
					"name": "Importation Get Importation Monitoring",
					"value": "Importation Get Importation Monitoring",
					"action": "Get the importation status",
					"description": "Get the importation status",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/catalogs/{{$parameter[\"storeId\"]}}/importations/{{$parameter[\"executionId\"]}}"
						}
					}
				},
				{
					"name": "Importation Cancel",
					"value": "Importation Cancel",
					"action": "Cancel importation",
					"description": "Cancel importation",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/catalogs/{{$parameter[\"storeId\"]}}/importations/{{$parameter[\"executionId\"]}}/cancel"
						}
					}
				},
				{
					"name": "Importation Commit",
					"value": "Importation Commit",
					"action": "Commit Importation",
					"description": "Commit Importation",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/catalogs/{{$parameter[\"storeId\"]}}/importations/{{$parameter[\"executionId\"]}}/commit"
						}
					}
				},
				{
					"name": "Importation Commit Columns",
					"value": "Importation Commit Columns",
					"action": "Commit columns",
					"description": "Commit columns",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/catalogs/{{$parameter[\"storeId\"]}}/importations/{{$parameter[\"executionId\"]}}/commitColumns"
						}
					}
				},
				{
					"name": "Importation Configure Remaining Catalog Columns",
					"value": "Importation Configure Remaining Catalog Columns",
					"action": "Configure remaining catalog columns",
					"description": "This operation should be used after you have mapped the required BeezUP Columns",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/catalogs/{{$parameter[\"storeId\"]}}/importations/{{$parameter[\"executionId\"]}}/configureRemainingCatalogColumns"
						}
					}
				},
				{
					"name": "Importation Get Products Report",
					"value": "Importation Get Products Report",
					"action": "Importation Get Products Report",
					"description": "Importation Get Products Report",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/catalogs/{{$parameter[\"storeId\"]}}/importations/{{$parameter[\"executionId\"]}}/products/list"
						}
					}
				},
				{
					"name": "Importation Get Report",
					"value": "Importation Get Report",
					"action": "Importation Get Report",
					"description": "Importation Get Report",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/catalogs/{{$parameter[\"storeId\"]}}/importations/{{$parameter[\"executionId\"]}}/report"
						}
					}
				},
				{
					"name": "Importation Technical Progression",
					"value": "Importation Technical Progression",
					"action": "Get technical progression",
					"description": "Get technical progression",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/catalogs/{{$parameter[\"storeId\"]}}/importations/{{$parameter[\"executionId\"]}}/technicalProgression"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2/user/catalogs/importations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Importation Process"
					],
					"operation": [
						"Importation Get Reportings All Stores"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/user/catalogs/{storeId}/importations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Importation Process"
					],
					"operation": [
						"Importation Get Reportings"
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
						"Catalogs Importation Process"
					],
					"operation": [
						"Importation Get Reportings"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/catalogs/{storeId}/importations/start",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Importation Process"
					],
					"operation": [
						"Importation Start Manual Update"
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
						"Catalogs Importation Process"
					],
					"operation": [
						"Importation Start Manual Update"
					]
				}
			}
		},
		{
			"displayName": "Duplicate Product Sku Configuration",
			"name": "duplicateProductSkuConfiguration",
			"type": "json",
			"default": "{\n  \"compareOptions\": \"IgnoreCase\",\n  \"strategy\": \"KeepFirstDuplicateProductOnly\"\n}",
			"description": "Describe how you want to manage the duplication of the product value",
			"routing": {
				"send": {
					"property": "duplicateProductSkuConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Importation Process"
					],
					"operation": [
						"Importation Start Manual Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Input",
			"name": "input",
			"type": "json",
			"default": "{\n  \"files\": [\n    {\n      \"fetch\": {\n        \"compressedRelativePath\": \"folder/file.xxx\",\n        \"compressionFormatStrategy\": \"None\",\n        \"credential\": {\n          \"password\": \"MyPassword\",\n          \"userName\": \"MyLogin\"\n        },\n        \"downloadCatalogStrategy\": \"SimpleUri\",\n        \"downloadTimeout\": \"360\",\n        \"uri\": \"http://www.mywebsite.com/mycatalog.csv\"\n      },\n      \"fileNumber\": \"1\",\n      \"read\": {\n        \"csvFileReadProperties\": {\n          \"csvSeparator\": \";\",\n          \"csvTextQualifier\": \"\\\"\",\n          \"hasHeaderRecord\": \"true\",\n          \"ignoreHeaderRecord\": \"true\"\n        },\n        \"cultureName\": \"fr-FR\",\n        \"encodingTypeName\": \"UTF-8\",\n        \"format\": \"Csv\",\n        \"xmlFileReadProperties\": {\n          \"flattenXmlChildElements\": \"true\",\n          \"useXmlAttributes\": \"true\"\n        }\n      }\n    }\n  ],\n  \"transformFileUrl\": \"http://beezupblob.com/Mytransformation.xslt\"\n}",
			"description": "Describe the input configuration",
			"routing": {
				"send": {
					"property": "input",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Importation Process"
					],
					"operation": [
						"Importation Start Manual Update"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/user/catalogs/{storeId}/importations/{executionId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Importation Process"
					],
					"operation": [
						"Importation Get Importation Monitoring"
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
						"Catalogs Importation Process"
					],
					"operation": [
						"Importation Get Importation Monitoring"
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
						"Catalogs Importation Process"
					],
					"operation": [
						"Importation Get Importation Monitoring"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/catalogs/{storeId}/importations/{executionId}/cancel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Importation Process"
					],
					"operation": [
						"Importation Cancel"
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
						"Catalogs Importation Process"
					],
					"operation": [
						"Importation Cancel"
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
						"Catalogs Importation Process"
					],
					"operation": [
						"Importation Cancel"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/catalogs/{storeId}/importations/{executionId}/commit",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Importation Process"
					],
					"operation": [
						"Importation Commit"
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
						"Catalogs Importation Process"
					],
					"operation": [
						"Importation Commit"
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
						"Catalogs Importation Process"
					],
					"operation": [
						"Importation Commit"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/catalogs/{storeId}/importations/{executionId}/commitColumns",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Importation Process"
					],
					"operation": [
						"Importation Commit Columns"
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
						"Catalogs Importation Process"
					],
					"operation": [
						"Importation Commit Columns"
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
						"Catalogs Importation Process"
					],
					"operation": [
						"Importation Commit Columns"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/catalogs/{storeId}/importations/{executionId}/configureRemainingCatalogColumns",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Importation Process"
					],
					"operation": [
						"Importation Configure Remaining Catalog Columns"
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
						"Catalogs Importation Process"
					],
					"operation": [
						"Importation Configure Remaining Catalog Columns"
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
						"Catalogs Importation Process"
					],
					"operation": [
						"Importation Configure Remaining Catalog Columns"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/catalogs/{storeId}/importations/{executionId}/products/list",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Importation Process"
					],
					"operation": [
						"Importation Get Products Report"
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
						"Catalogs Importation Process"
					],
					"operation": [
						"Importation Get Products Report"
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
						"Catalogs Importation Process"
					],
					"operation": [
						"Importation Get Products Report"
					]
				}
			}
		},
		{
			"displayName": "Ean",
			"name": "ean",
			"type": "string",
			"default": "",
			"description": "Filter by EAN (equals)",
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
						"Catalogs Importation Process"
					],
					"operation": [
						"Importation Get Products Report"
					]
				}
			}
		},
		{
			"displayName": "Error Codes",
			"name": "errorCodes",
			"type": "json",
			"default": "[\n  {\n    \"userColumnName\": \"My SKU\"\n  }\n]",
			"description": "Get Importation Products Report Request Error Codes",
			"routing": {
				"send": {
					"property": "errorCodes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Importation Process"
					],
					"operation": [
						"Importation Get Products Report"
					]
				}
			}
		},
		{
			"displayName": "Mpn",
			"name": "mpn",
			"type": "string",
			"default": "",
			"description": "Filter by MPN (equals)",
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
						"Catalogs Importation Process"
					],
					"operation": [
						"Importation Get Products Report"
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
						"Catalogs Importation Process"
					],
					"operation": [
						"Importation Get Products Report"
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
						"Catalogs Importation Process"
					],
					"operation": [
						"Importation Get Products Report"
					]
				}
			}
		},
		{
			"displayName": "Sku",
			"name": "sku",
			"type": "string",
			"default": "",
			"description": "Filter by Sku (equals)",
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
						"Catalogs Importation Process"
					],
					"operation": [
						"Importation Get Products Report"
					]
				}
			}
		},
		{
			"displayName": "Title",
			"name": "title",
			"type": "string",
			"default": "",
			"description": "Filter by Title (StartsWith)",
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
						"Catalogs Importation Process"
					],
					"operation": [
						"Importation Get Products Report"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/user/catalogs/{storeId}/importations/{executionId}/report",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Importation Process"
					],
					"operation": [
						"Importation Get Report"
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
						"Catalogs Importation Process"
					],
					"operation": [
						"Importation Get Report"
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
						"Catalogs Importation Process"
					],
					"operation": [
						"Importation Get Report"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/user/catalogs/{storeId}/importations/{executionId}/technicalProgression",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Importation Process"
					],
					"operation": [
						"Importation Technical Progression"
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
						"Catalogs Importation Process"
					],
					"operation": [
						"Importation Technical Progression"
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
						"Catalogs Importation Process"
					],
					"operation": [
						"Importation Technical Progression"
					]
				}
			}
		},
];
