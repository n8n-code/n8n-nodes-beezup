import type { INodeProperties } from 'n8n-workflow';

export const catalogsAutoDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Auto"
					]
				}
			},
			"options": [
				{
					"name": "Auto Delete Auto Import",
					"value": "Auto Delete Auto Import",
					"action": "Delete Auto Import",
					"description": "Delete Auto Import",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2/user/catalogs/{{$parameter[\"storeId\"]}}/autoImport"
						}
					}
				},
				{
					"name": "Auto Get Auto Import Configuration",
					"value": "Auto Get Auto Import Configuration",
					"action": "Get the auto import configuration",
					"description": "Get the auto import configuration",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/catalogs/{{$parameter[\"storeId\"]}}/autoImport"
						}
					}
				},
				{
					"name": "Importation Activate Auto Import",
					"value": "Importation Activate Auto Import",
					"action": "Activate the auto importation of the last successful manual catalog importation.",
					"description": "Once you have made your fist manual catalog importation with success, you can call this operation to import it automatically. No parameter required, we know which one it is.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/catalogs/{{$parameter[\"storeId\"]}}/autoImport/activate"
						}
					}
				},
				{
					"name": "Auto Pause Auto Import",
					"value": "Auto Pause Auto Import",
					"action": "Pause Auto Import",
					"description": "Pause Auto Import",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/catalogs/{{$parameter[\"storeId\"]}}/autoImport/pause"
						}
					}
				},
				{
					"name": "Auto Resume Auto Import",
					"value": "Auto Resume Auto Import",
					"action": "Resume Auto Import",
					"description": "Resume Auto Import",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/catalogs/{{$parameter[\"storeId\"]}}/autoImport/resume"
						}
					}
				},
				{
					"name": "Auto Configure Auto Import Interval",
					"value": "Auto Configure Auto Import Interval",
					"action": "Configure Auto Import Interval",
					"description": "Configure Auto Import Interval",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/catalogs/{{$parameter[\"storeId\"]}}/autoImport/scheduling/interval"
						}
					}
				},
				{
					"name": "Auto Schedule Auto Import",
					"value": "Auto Schedule Auto Import",
					"action": "Configure Auto Import Schedules",
					"description": "Configure Auto Import Schedules",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/catalogs/{{$parameter[\"storeId\"]}}/autoImport/scheduling/schedules"
						}
					}
				},
				{
					"name": "Auto Start Auto Import",
					"value": "Auto Start Auto Import",
					"action": "Start Auto Import Manually",
					"description": "Start Auto Import Manually",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/catalogs/{{$parameter[\"storeId\"]}}/autoImport/start"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /v2/user/catalogs/{storeId}/autoImport",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Auto"
					],
					"operation": [
						"Auto Delete Auto Import"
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
						"Catalogs Auto"
					],
					"operation": [
						"Auto Delete Auto Import"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/user/catalogs/{storeId}/autoImport",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Auto"
					],
					"operation": [
						"Auto Get Auto Import Configuration"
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
						"Catalogs Auto"
					],
					"operation": [
						"Auto Get Auto Import Configuration"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/catalogs/{storeId}/autoImport/activate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Auto"
					],
					"operation": [
						"Importation Activate Auto Import"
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
						"Catalogs Auto"
					],
					"operation": [
						"Importation Activate Auto Import"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/catalogs/{storeId}/autoImport/pause",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Auto"
					],
					"operation": [
						"Auto Pause Auto Import"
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
						"Catalogs Auto"
					],
					"operation": [
						"Auto Pause Auto Import"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/catalogs/{storeId}/autoImport/resume",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Auto"
					],
					"operation": [
						"Auto Resume Auto Import"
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
						"Catalogs Auto"
					],
					"operation": [
						"Auto Resume Auto Import"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/catalogs/{storeId}/autoImport/scheduling/interval",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Auto"
					],
					"operation": [
						"Auto Configure Auto Import Interval"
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
						"Catalogs Auto"
					],
					"operation": [
						"Auto Configure Auto Import Interval"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Interval",
			"name": "interval",
			"type": "string",
			"default": "04:00:00",
			"description": "Indicate the interval in time span. (i.e. \"04:00:00\" for every 4 hours)",
			"routing": {
				"send": {
					"property": "interval",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Auto"
					],
					"operation": [
						"Auto Configure Auto Import Interval"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/catalogs/{storeId}/autoImport/scheduling/schedules",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Auto"
					],
					"operation": [
						"Auto Schedule Auto Import"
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
						"Catalogs Auto"
					],
					"operation": [
						"Auto Schedule Auto Import"
					]
				}
			}
		},
		{
			"displayName": "Local Time Zone Name",
			"name": "localTimeZoneName",
			"type": "string",
			"default": "Romance Standard Time",
			"description": "If null the local time zone name will be \"Romance Standard Time\"",
			"routing": {
				"send": {
					"property": "localTimeZoneName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Auto"
					],
					"operation": [
						"Auto Schedule Auto Import"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Schedules",
			"name": "schedules",
			"type": "json",
			"default": "[\n  \"21:00:00\",\n  \"23:00:00\",\n  \"08:30:00\"\n]",
			"description": "Indicate the time span you want to import your catalog. (i.e. \"21:00:00\" to import your catalog at 9PM)",
			"routing": {
				"send": {
					"property": "schedules",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Auto"
					],
					"operation": [
						"Auto Schedule Auto Import"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/catalogs/{storeId}/autoImport/start",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Catalogs Auto"
					],
					"operation": [
						"Auto Start Auto Import"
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
						"Catalogs Auto"
					],
					"operation": [
						"Auto Start Auto Import"
					]
				}
			}
		},
];
