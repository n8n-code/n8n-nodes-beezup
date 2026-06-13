import type { INodeProperties } from 'n8n-workflow';

export const analyticsReportsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Reports"
					]
				}
			},
			"options": [
				{
					"name": "Get Report Filters",
					"value": "Get Report Filters",
					"action": "Get report filter list for the given store",
					"description": "Get report filter list for the given store",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/analytics/{{$parameter[\"storeId\"]}}/reports/filters"
						}
					}
				},
				{
					"name": "Delete Report Filter",
					"value": "Delete Report Filter",
					"action": "Delete the report filter",
					"description": "Delete the report filter",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2/user/analytics/{{$parameter[\"storeId\"]}}/reports/filters/{{$parameter[\"reportFilterId\"]}}"
						}
					}
				},
				{
					"name": "Get Report Filter",
					"value": "Get Report Filter",
					"action": "Get the report filter description",
					"description": "Get the report filter description",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/analytics/{{$parameter[\"storeId\"]}}/reports/filters/{{$parameter[\"reportFilterId\"]}}"
						}
					}
				},
				{
					"name": "Save Report Filter",
					"value": "Save Report Filter",
					"action": "Save the report filter",
					"description": "Save the report filter",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v2/user/analytics/{{$parameter[\"storeId\"]}}/reports/filters/{{$parameter[\"reportFilterId\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2/user/analytics/{storeId}/reports/filters",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Reports"
					],
					"operation": [
						"Get Report Filters"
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
						"Analytics Reports"
					],
					"operation": [
						"Get Report Filters"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v2/user/analytics/{storeId}/reports/filters/{reportFilterId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Reports"
					],
					"operation": [
						"Delete Report Filter"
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
						"Analytics Reports"
					],
					"operation": [
						"Delete Report Filter"
					]
				}
			}
		},
		{
			"displayName": "Report Filter ID",
			"name": "reportFilterId",
			"required": true,
			"description": "Your report filter identifier",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Reports"
					],
					"operation": [
						"Delete Report Filter"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/user/analytics/{storeId}/reports/filters/{reportFilterId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Reports"
					],
					"operation": [
						"Get Report Filter"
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
						"Analytics Reports"
					],
					"operation": [
						"Get Report Filter"
					]
				}
			}
		},
		{
			"displayName": "Report Filter ID",
			"name": "reportFilterId",
			"required": true,
			"description": "Your report filter identifier",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Reports"
					],
					"operation": [
						"Get Report Filter"
					]
				}
			}
		},
		{
			"displayName": "PUT /v2/user/analytics/{storeId}/reports/filters/{reportFilterId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Reports"
					],
					"operation": [
						"Save Report Filter"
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
						"Analytics Reports"
					],
					"operation": [
						"Save Report Filter"
					]
				}
			}
		},
		{
			"displayName": "Report Filter ID",
			"name": "reportFilterId",
			"required": true,
			"description": "Your report filter identifier",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Reports"
					],
					"operation": [
						"Save Report Filter"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Parameters",
			"name": "parameters",
			"type": "string",
			"default": {
				"analyticsProductColumnFilters": {
					"sku": "M1234",
					"title": "Refrigérateur"
				},
				"productColumnsToDisplay": [
					"4b460e31-3d1f-4117-922d-b159a64ec1d2"
				],
				"productState": "All",
				"reportType": "ByProduct"
			},
			"routing": {
				"send": {
					"property": "parameters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Reports"
					],
					"operation": [
						"Save Report Filter"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Report Filter Name",
			"name": "reportFilterName",
			"type": "string",
			"default": "My report filter",
			"description": "Report filter name",
			"routing": {
				"send": {
					"property": "reportFilterName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Reports"
					],
					"operation": [
						"Save Report Filter"
					]
				}
			}
		},
];
