import type { INodeProperties } from 'n8n-workflow';

export const catalogsGlobalDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Global"
					]
				}
			},
			"options": [
				{
					"name": "Catalog Index",
					"value": "Catalog Index",
					"action": "Get the index of the catalog API",
					"description": "The operation will give you all the operations you will be able to do and all the LOV used in this API.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/catalogs/"
						}
					}
				},
				{
					"name": "Catalog Get Beez UP Columns",
					"value": "Catalog Get Beez UP Columns",
					"action": "Get the BeezUP columns",
					"description": "Get the BeezUP columns, this columns are used for mapping during the manual catalog importation process.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/catalogs/beezupColumns"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2/user/catalogs/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Global"
					],
					"operation": [
						"Catalog Index"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/user/catalogs/beezupColumns",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Global"
					],
					"operation": [
						"Catalog Get Beez UP Columns"
					]
				}
			}
		},
];
