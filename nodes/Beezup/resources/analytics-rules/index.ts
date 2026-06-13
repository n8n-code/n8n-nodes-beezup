import type { INodeProperties } from 'n8n-workflow';

export const analyticsRulesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Rules"
					]
				}
			},
			"options": [
				{
					"name": "Get Rules",
					"value": "Get Rules",
					"action": "Gets the list of rules for a given store",
					"description": "Gets the list of rules for a given store",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/analytics/{{$parameter[\"storeId\"]}}/rules"
						}
					}
				},
				{
					"name": "Create Rule",
					"value": "Create Rule",
					"action": "Rule creation",
					"description": "Rule creation",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/analytics/{{$parameter[\"storeId\"]}}/rules"
						}
					}
				},
				{
					"name": "Get Rules Executions",
					"value": "Get Rules Executions",
					"action": "Get the rules execution history",
					"description": "Get the rules execution history",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/analytics/{{$parameter[\"storeId\"]}}/rules/executions"
						}
					}
				},
				{
					"name": "Run Rules",
					"value": "Run Rules",
					"action": "Run all rules for this store",
					"description": "Run all rules for this store",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/analytics/{{$parameter[\"storeId\"]}}/rules/run"
						}
					}
				},
				{
					"name": "Delete Rule",
					"value": "Delete Rule",
					"action": "Delete Rule",
					"description": "Delete Rule",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2/user/analytics/{{$parameter[\"storeId\"]}}/rules/{{$parameter[\"ruleId\"]}}"
						}
					}
				},
				{
					"name": "Get Rule",
					"value": "Get Rule",
					"action": "Gets the rule",
					"description": "Gets the rule",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/user/analytics/{{$parameter[\"storeId\"]}}/rules/{{$parameter[\"ruleId\"]}}"
						}
					}
				},
				{
					"name": "Update Rule",
					"value": "Update Rule",
					"action": "Update Rule",
					"description": "Update Rule",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/v2/user/analytics/{{$parameter[\"storeId\"]}}/rules/{{$parameter[\"ruleId\"]}}"
						}
					}
				},
				{
					"name": "Disable Rule",
					"value": "Disable Rule",
					"action": "Disable rule",
					"description": "Disable rule",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/analytics/{{$parameter[\"storeId\"]}}/rules/{{$parameter[\"ruleId\"]}}/disable"
						}
					}
				},
				{
					"name": "Enable Rule",
					"value": "Enable Rule",
					"action": "Enable rule",
					"description": "Enable rule",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/analytics/{{$parameter[\"storeId\"]}}/rules/{{$parameter[\"ruleId\"]}}/enable"
						}
					}
				},
				{
					"name": "Move Down Rule",
					"value": "Move Down Rule",
					"action": "Move the rule down",
					"description": "Move the rule down",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/analytics/{{$parameter[\"storeId\"]}}/rules/{{$parameter[\"ruleId\"]}}/movedown"
						}
					}
				},
				{
					"name": "Move Up Rule",
					"value": "Move Up Rule",
					"action": "Move the rule up",
					"description": "Move the rule up",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/analytics/{{$parameter[\"storeId\"]}}/rules/{{$parameter[\"ruleId\"]}}/moveup"
						}
					}
				},
				{
					"name": "Run Rule",
					"value": "Run Rule",
					"action": "Run rule",
					"description": "Run rule",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/user/analytics/{{$parameter[\"storeId\"]}}/rules/{{$parameter[\"ruleId\"]}}/run"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v2/user/analytics/{storeId}/rules",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Rules"
					],
					"operation": [
						"Get Rules"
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
						"Analytics Rules"
					],
					"operation": [
						"Get Rules"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/analytics/{storeId}/rules",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Rules"
					],
					"operation": [
						"Create Rule"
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
						"Analytics Rules"
					],
					"operation": [
						"Create Rule"
					]
				}
			}
		},
		{
			"displayName": "End Utc Date",
			"name": "endUtcDate",
			"type": "string",
			"default": "2017-09-30T10:42:40.001Z",
			"description": "The end validity utc date of the rule",
			"routing": {
				"send": {
					"property": "endUtcDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Rules"
					],
					"operation": [
						"Create Rule"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Optimisation Action Name",
			"name": "optimisationActionName",
			"type": "options",
			"default": "reenable",
			"description": "The optimisation action",
			"options": [
				{
					"name": "Reenable",
					"value": "reenable"
				},
				{
					"name": "Disable",
					"value": "disable"
				}
			],
			"routing": {
				"send": {
					"property": "optimisationActionName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Rules"
					],
					"operation": [
						"Create Rule"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Report Filter ID",
			"name": "reportFilterId",
			"type": "string",
			"default": "fb19c53c-2f63-4262-9d94-2d7faa500acd",
			"description": "The report filter to use for the rule",
			"routing": {
				"send": {
					"property": "reportFilterId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Rules"
					],
					"operation": [
						"Create Rule"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Rule Name",
			"name": "ruleName",
			"type": "string",
			"default": "My rule",
			"description": "The name of the rule",
			"routing": {
				"send": {
					"property": "ruleName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Rules"
					],
					"operation": [
						"Create Rule"
					]
				}
			}
		},
		{
			"displayName": "Start Utc Date",
			"name": "startUtcDate",
			"type": "string",
			"default": "2016-08-29T09:12:33.001Z",
			"description": "The start validity utc date of the rule",
			"routing": {
				"send": {
					"property": "startUtcDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Rules"
					],
					"operation": [
						"Create Rule"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/user/analytics/{storeId}/rules/executions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Rules"
					],
					"operation": [
						"Get Rules Executions"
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
						"Analytics Rules"
					],
					"operation": [
						"Get Rules Executions"
					]
				}
			}
		},
		{
			"displayName": "Page Number",
			"name": "pageNumber",
			"required": true,
			"description": "The page to retrieve",
			"default": "1",
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageNumber",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Rules"
					],
					"operation": [
						"Get Rules Executions"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"required": true,
			"description": "The count of rule history to retrieve",
			"default": "10",
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Rules"
					],
					"operation": [
						"Get Rules Executions"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/analytics/{storeId}/rules/run",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Rules"
					],
					"operation": [
						"Run Rules"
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
						"Analytics Rules"
					],
					"operation": [
						"Run Rules"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v2/user/analytics/{storeId}/rules/{ruleId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Rules"
					],
					"operation": [
						"Delete Rule"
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
						"Analytics Rules"
					],
					"operation": [
						"Delete Rule"
					]
				}
			}
		},
		{
			"displayName": "Rule ID",
			"name": "ruleId",
			"required": true,
			"description": "Your rule identifier",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Rules"
					],
					"operation": [
						"Delete Rule"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/user/analytics/{storeId}/rules/{ruleId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Rules"
					],
					"operation": [
						"Get Rule"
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
						"Analytics Rules"
					],
					"operation": [
						"Get Rule"
					]
				}
			}
		},
		{
			"displayName": "Rule ID",
			"name": "ruleId",
			"required": true,
			"description": "Your rule identifier",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Rules"
					],
					"operation": [
						"Get Rule"
					]
				}
			}
		},
		{
			"displayName": "PATCH /v2/user/analytics/{storeId}/rules/{ruleId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Rules"
					],
					"operation": [
						"Update Rule"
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
						"Analytics Rules"
					],
					"operation": [
						"Update Rule"
					]
				}
			}
		},
		{
			"displayName": "Rule ID",
			"name": "ruleId",
			"required": true,
			"description": "Your rule identifier",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Rules"
					],
					"operation": [
						"Update Rule"
					]
				}
			}
		},
		{
			"displayName": "End Utc Date",
			"name": "endUtcDate",
			"type": "string",
			"default": "2016-08-29T09:12:33.001Z",
			"description": "Not required. The end validity utc date of the rule",
			"routing": {
				"send": {
					"property": "endUtcDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Rules"
					],
					"operation": [
						"Update Rule"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Rule Name",
			"name": "ruleName",
			"type": "string",
			"default": "My Rule Renamed",
			"description": "The name of the rule",
			"routing": {
				"send": {
					"property": "ruleName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Rules"
					],
					"operation": [
						"Update Rule"
					]
				}
			}
		},
		{
			"displayName": "Start Utc Date",
			"name": "startUtcDate",
			"type": "string",
			"default": "2016-08-29T09:12:33.001Z",
			"description": "Not required. The start validity utc date of the rule.",
			"routing": {
				"send": {
					"property": "startUtcDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Rules"
					],
					"operation": [
						"Update Rule"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/analytics/{storeId}/rules/{ruleId}/disable",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Rules"
					],
					"operation": [
						"Disable Rule"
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
						"Analytics Rules"
					],
					"operation": [
						"Disable Rule"
					]
				}
			}
		},
		{
			"displayName": "Rule ID",
			"name": "ruleId",
			"required": true,
			"description": "Your rule identifier",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Rules"
					],
					"operation": [
						"Disable Rule"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/analytics/{storeId}/rules/{ruleId}/enable",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Rules"
					],
					"operation": [
						"Enable Rule"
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
						"Analytics Rules"
					],
					"operation": [
						"Enable Rule"
					]
				}
			}
		},
		{
			"displayName": "Rule ID",
			"name": "ruleId",
			"required": true,
			"description": "Your rule identifier",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Rules"
					],
					"operation": [
						"Enable Rule"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/analytics/{storeId}/rules/{ruleId}/movedown",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Rules"
					],
					"operation": [
						"Move Down Rule"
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
						"Analytics Rules"
					],
					"operation": [
						"Move Down Rule"
					]
				}
			}
		},
		{
			"displayName": "Rule ID",
			"name": "ruleId",
			"required": true,
			"description": "Your rule identifier",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Rules"
					],
					"operation": [
						"Move Down Rule"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/analytics/{storeId}/rules/{ruleId}/moveup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Rules"
					],
					"operation": [
						"Move Up Rule"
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
						"Analytics Rules"
					],
					"operation": [
						"Move Up Rule"
					]
				}
			}
		},
		{
			"displayName": "Rule ID",
			"name": "ruleId",
			"required": true,
			"description": "Your rule identifier",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Rules"
					],
					"operation": [
						"Move Up Rule"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/user/analytics/{storeId}/rules/{ruleId}/run",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Rules"
					],
					"operation": [
						"Run Rule"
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
						"Analytics Rules"
					],
					"operation": [
						"Run Rule"
					]
				}
			}
		},
		{
			"displayName": "Rule ID",
			"name": "ruleId",
			"required": true,
			"description": "Your rule identifier",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics Rules"
					],
					"operation": [
						"Run Rule"
					]
				}
			}
		},
];
