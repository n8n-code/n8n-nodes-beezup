import type { INodeProperties } from 'n8n-workflow';

export const channelCatalogsColumnMappingsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Column Mappings"
					]
				}
			},
			"options": [
				{
					"name": "Configure Channel Catalog Column Mappings",
					"value": "Configure Channel Catalog Column Mappings",
					"action": "Configure channel catalog column mappings",
					"description": "Configure channel catalog column mappings",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2/user/channelCatalogs/{{$parameter[\"channelCatalogId\"]}}/columnMappings"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "PUT /v2/user/channelCatalogs/{channelCatalogId}/columnMappings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Column Mappings"
					],
					"operation": [
						"Configure Channel Catalog Column Mappings"
					]
				}
			}
		},
		{
			"displayName": "Channel Catalog ID",
			"name": "channelCatalogId",
			"required": true,
			"description": "The channel catalog identifier",
			"default": "6d6b04de-406b-4539-8e7e-bf3e8da5dfb0",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Column Mappings"
					],
					"operation": [
						"Configure Channel Catalog Column Mappings"
					]
				}
			}
		},
		{
			"displayName": "Body",
			"name": "body",
			"type": "json",
			"default": "{\n  \"catalogColumnId\": \"bea7c21e-948b-4ac3-9ffd-4396e62c4163\",\n  \"channelCategoryPath\": [\n    \"Clothing\",\n    \"Women\",\n    \"Shoes\"\n  ],\n  \"channelColumnId\": \"8a76f06a-fefc-4c0d-bcfe-b210f1482977\"\n}",
			"description": "Represent a mapping between a channel column (considering channel category mapping) and a catalog column",
			"routing": {
				"request": {
					"body": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Column Mappings"
					],
					"operation": [
						"Configure Channel Catalog Column Mappings"
					]
				}
			}
		},
];
