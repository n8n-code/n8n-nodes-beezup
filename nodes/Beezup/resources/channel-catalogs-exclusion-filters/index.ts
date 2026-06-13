import type { INodeProperties } from 'n8n-workflow';

export const channelCatalogsExclusionFiltersDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Exclusion Filters"
					]
				}
			},
			"options": [
				{
					"name": "Get Channel Catalog Exclusion Filters",
					"value": "Get Channel Catalog Exclusion Filters",
					"action": "Get channel catalog exclusion filters",
					"description": "Get channel catalog exclusion filters",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/channelCatalogs/{{$parameter[\"channelCatalogId\"]}}/exclusionFilters"
						}
					}
				},
				{
					"name": "Configure Channel Catalog Exclusion Filters",
					"value": "Configure Channel Catalog Exclusion Filters",
					"action": "Configure channel catalog exclusion filters",
					"description": "Configure channel catalog exclusion filters",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2/user/channelCatalogs/{{$parameter[\"channelCatalogId\"]}}/exclusionFilters"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2/user/channelCatalogs/{channelCatalogId}/exclusionFilters",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Exclusion Filters"
					],
					"operation": [
						"Get Channel Catalog Exclusion Filters"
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
						"Channel Catalogs Exclusion Filters"
					],
					"operation": [
						"Get Channel Catalog Exclusion Filters"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2/user/channelCatalogs/{channelCatalogId}/exclusionFilters",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Exclusion Filters"
					],
					"operation": [
						"Configure Channel Catalog Exclusion Filters"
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
						"Channel Catalogs Exclusion Filters"
					],
					"operation": [
						"Configure Channel Catalog Exclusion Filters"
					]
				}
			}
		},
		{
			"displayName": "Body",
			"name": "body",
			"type": "json",
			"default": "{\n  \"channelColumnId\": \"8a76f06a-fefc-4c0d-bcfe-b210f1482977\",\n  \"enabled\": \"true\",\n  \"groupId\": \"d9833f4b-718a-436f-bab5-89da3d21bf60\",\n  \"name\": \"Exclude sony products\",\n  \"operatorName\": \"Contains\",\n  \"position\": \"1\",\n  \"positionInGroup\": \"1\",\n  \"value\": \"sony\"\n}",
			"description": "The exclusion filter",
			"routing": {
				"request": {
					"body": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Channel Catalogs Exclusion Filters"
					],
					"operation": [
						"Configure Channel Catalog Exclusion Filters"
					]
				}
			}
		},
];
