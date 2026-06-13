import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { publicSecuritySecurityDescription } from './resources/public-security-security';
import { publicChannelsPublicChannelsDescription } from './resources/public-channels-public-channels';
import { publicListOfValuesLovDescription } from './resources/public-list-of-values-lov';
import { userListOfValuesLovDescription } from './resources/user-list-of-values-lov';
import { customerGlobalDescription } from './resources/customer-global';
import { customerAccountDescription } from './resources/customer-account';
import { customerSecurityDescription } from './resources/customer-security';
import { customerStoresDescription } from './resources/customer-stores';
import { customerSharesDescription } from './resources/customer-shares';
import { customerAlertsDescription } from './resources/customer-alerts';
import { customerRightsDescription } from './resources/customer-rights';
import { customerFriendsDescription } from './resources/customer-friends';
import { customerContractsDescription } from './resources/customer-contracts';
import { customerInvoicesDescription } from './resources/customer-invoices';
import { catalogsAutoDescription } from './resources/catalogs-auto';
import { catalogsGlobalDescription } from './resources/catalogs-global';
import { catalogsImportationProcessDescription } from './resources/catalogs-importation-process';
import { catalogsImportationCatalogInfoDescription } from './resources/catalogs-importation-catalog-info';
import { catalogsCatalogDescription } from './resources/catalogs-catalog';
import { channelsChannelsGlobalDescription } from './resources/channels-channels-global';
import { channelCatalogsGlobalDescription } from './resources/channel-catalogs-global';
import { channelCatalogsSettingsDescription } from './resources/channel-catalogs-settings';
import { channelCatalogsColumnMappingsDescription } from './resources/channel-catalogs-column-mappings';
import { channelCatalogsCategoriesDescription } from './resources/channel-catalogs-categories';
import { channelCatalogsExclusionFiltersDescription } from './resources/channel-catalogs-exclusion-filters';
import { channelCatalogsProductsDescription } from './resources/channel-catalogs-products';
import { channelCatalogsProductsOverridesDescription } from './resources/channel-catalogs-products-overrides';
import { channelCatalogsProductsOptimisationDescription } from './resources/channel-catalogs-products-optimisation';
import { channelCatalogsExportationsDescription } from './resources/channel-catalogs-exportations';
import { marketplacesChannelCatalogsGlobalDescription } from './resources/marketplaces-channel-catalogs-global';
import { marketplacesChannelCatalogsPublicationsDescription } from './resources/marketplaces-channel-catalogs-publications';
import { marketplacesChannelCatalogsSettingsDescription } from './resources/marketplaces-channel-catalogs-settings';
import { marketplacesOrdersAutoTransitionsDescription } from './resources/marketplaces-orders-auto-transitions';
import { marketplacesOrdersExportsDescription } from './resources/marketplaces-orders-exports';
import { marketplacesOrdersV3GlobalDescription } from './resources/marketplaces-orders-v3-global';
import { marketplacesOrdersV3ListDescription } from './resources/marketplaces-orders-v3-list';
import { marketplacesOrdersV3OrderDescription } from './resources/marketplaces-orders-v3-order';
import { marketplacesOrdersV3BatchesDescription } from './resources/marketplaces-orders-v3-batches';
import { marketplacesOrdersSubscriptionsSubscriptionsDescription } from './resources/marketplaces-orders-subscriptions-subscriptions';
import { analyticsGlobalDescription } from './resources/analytics-global';
import { analyticsTrackingDescription } from './resources/analytics-tracking';
import { analyticsStatisticsDescription } from './resources/analytics-statistics';
import { analyticsOptimisationsDescription } from './resources/analytics-optimisations';
import { analyticsReportsDescription } from './resources/analytics-reports';
import { analyticsRulesDescription } from './resources/analytics-rules';
import { channelCatalogsLegacyTrackingGlobalDescription } from './resources/channel-catalogs-legacy-tracking-global';
import { omInvoiceApiSettingsDescription } from './resources/om-invoice-api-settings';
import { omInvoiceApiGenerationDescription } from './resources/om-invoice-api-generation';

export class Beezup implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Beezup',
                name: 'N8nDevBeezup',
                icon: { light: 'file:./beezup.png', dark: 'file:./beezup.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'BeezUP REST API system',
                defaults: { name: 'Beezup' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevBeezupApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Public Security Security",
					"value": "Public Security Security",
					"description": ""
				},
				{
					"name": "Public Channels Public Channels",
					"value": "Public Channels Public Channels",
					"description": ""
				},
				{
					"name": "Public List Of Values LOV",
					"value": "Public List Of Values LOV",
					"description": ""
				},
				{
					"name": "User List Of Values LOV",
					"value": "User List Of Values LOV",
					"description": ""
				},
				{
					"name": "Customer Global",
					"value": "Customer Global",
					"description": ""
				},
				{
					"name": "Customer Account",
					"value": "Customer Account",
					"description": ""
				},
				{
					"name": "Customer Security",
					"value": "Customer Security",
					"description": ""
				},
				{
					"name": "Customer Stores",
					"value": "Customer Stores",
					"description": ""
				},
				{
					"name": "Customer Shares",
					"value": "Customer Shares",
					"description": ""
				},
				{
					"name": "Customer Alerts",
					"value": "Customer Alerts",
					"description": ""
				},
				{
					"name": "Customer Rights",
					"value": "Customer Rights",
					"description": ""
				},
				{
					"name": "Customer Friends",
					"value": "Customer Friends",
					"description": ""
				},
				{
					"name": "Customer Contracts",
					"value": "Customer Contracts",
					"description": ""
				},
				{
					"name": "Customer Invoices",
					"value": "Customer Invoices",
					"description": ""
				},
				{
					"name": "Catalogs Auto",
					"value": "Catalogs Auto",
					"description": ""
				},
				{
					"name": "Catalogs Global",
					"value": "Catalogs Global",
					"description": ""
				},
				{
					"name": "Catalogs Importation Process",
					"value": "Catalogs Importation Process",
					"description": ""
				},
				{
					"name": "Catalogs Importation Catalog Info",
					"value": "Catalogs Importation Catalog Info",
					"description": ""
				},
				{
					"name": "Catalogs Catalog",
					"value": "Catalogs Catalog",
					"description": ""
				},
				{
					"name": "Channels Channels Global",
					"value": "Channels Channels Global",
					"description": ""
				},
				{
					"name": "Channel Catalogs Global",
					"value": "Channel Catalogs Global",
					"description": ""
				},
				{
					"name": "Channel Catalogs Settings",
					"value": "Channel Catalogs Settings",
					"description": ""
				},
				{
					"name": "Channel Catalogs Column Mappings",
					"value": "Channel Catalogs Column Mappings",
					"description": ""
				},
				{
					"name": "Channel Catalogs Categories",
					"value": "Channel Catalogs Categories",
					"description": ""
				},
				{
					"name": "Channel Catalogs Exclusion Filters",
					"value": "Channel Catalogs Exclusion Filters",
					"description": ""
				},
				{
					"name": "Channel Catalogs Products",
					"value": "Channel Catalogs Products",
					"description": ""
				},
				{
					"name": "Channel Catalogs Products Overrides",
					"value": "Channel Catalogs Products Overrides",
					"description": ""
				},
				{
					"name": "Channel Catalogs Products Optimisation",
					"value": "Channel Catalogs Products Optimisation",
					"description": ""
				},
				{
					"name": "Channel Catalogs Exportations",
					"value": "Channel Catalogs Exportations",
					"description": ""
				},
				{
					"name": "Marketplaces Channel Catalogs Global",
					"value": "Marketplaces Channel Catalogs Global",
					"description": ""
				},
				{
					"name": "Marketplaces Channel Catalogs Publications",
					"value": "Marketplaces Channel Catalogs Publications",
					"description": ""
				},
				{
					"name": "Marketplaces Channel Catalogs Settings",
					"value": "Marketplaces Channel Catalogs Settings",
					"description": ""
				},
				{
					"name": "Marketplaces Orders Auto Transitions",
					"value": "Marketplaces Orders Auto Transitions",
					"description": ""
				},
				{
					"name": "Marketplaces Orders Exports",
					"value": "Marketplaces Orders Exports",
					"description": ""
				},
				{
					"name": "Marketplaces Orders v3 Global",
					"value": "Marketplaces Orders v3 Global",
					"description": ""
				},
				{
					"name": "Marketplaces Orders v3 List",
					"value": "Marketplaces Orders v3 List",
					"description": ""
				},
				{
					"name": "Marketplaces Orders v3 Order",
					"value": "Marketplaces Orders v3 Order",
					"description": ""
				},
				{
					"name": "Marketplaces Orders v3 Batches",
					"value": "Marketplaces Orders v3 Batches",
					"description": ""
				},
				{
					"name": "Marketplaces Orders Subscriptions Subscriptions",
					"value": "Marketplaces Orders Subscriptions Subscriptions",
					"description": ""
				},
				{
					"name": "Analytics Global",
					"value": "Analytics Global",
					"description": ""
				},
				{
					"name": "Analytics Tracking",
					"value": "Analytics Tracking",
					"description": ""
				},
				{
					"name": "Analytics Statistics",
					"value": "Analytics Statistics",
					"description": ""
				},
				{
					"name": "Analytics Optimisations",
					"value": "Analytics Optimisations",
					"description": ""
				},
				{
					"name": "Analytics Reports",
					"value": "Analytics Reports",
					"description": ""
				},
				{
					"name": "Analytics Rules",
					"value": "Analytics Rules",
					"description": ""
				},
				{
					"name": "Channel Catalogs Legacy Tracking Global",
					"value": "Channel Catalogs Legacy Tracking Global",
					"description": ""
				},
				{
					"name": "OM Invoice API Settings",
					"value": "OM Invoice API Settings",
					"description": ""
				},
				{
					"name": "OM Invoice API Generation",
					"value": "OM Invoice API Generation",
					"description": ""
				}
			],
			"default": ""
		},
		...publicSecuritySecurityDescription,
		...publicChannelsPublicChannelsDescription,
		...publicListOfValuesLovDescription,
		...userListOfValuesLovDescription,
		...customerGlobalDescription,
		...customerAccountDescription,
		...customerSecurityDescription,
		...customerStoresDescription,
		...customerSharesDescription,
		...customerAlertsDescription,
		...customerRightsDescription,
		...customerFriendsDescription,
		...customerContractsDescription,
		...customerInvoicesDescription,
		...catalogsAutoDescription,
		...catalogsGlobalDescription,
		...catalogsImportationProcessDescription,
		...catalogsImportationCatalogInfoDescription,
		...catalogsCatalogDescription,
		...channelsChannelsGlobalDescription,
		...channelCatalogsGlobalDescription,
		...channelCatalogsSettingsDescription,
		...channelCatalogsColumnMappingsDescription,
		...channelCatalogsCategoriesDescription,
		...channelCatalogsExclusionFiltersDescription,
		...channelCatalogsProductsDescription,
		...channelCatalogsProductsOverridesDescription,
		...channelCatalogsProductsOptimisationDescription,
		...channelCatalogsExportationsDescription,
		...marketplacesChannelCatalogsGlobalDescription,
		...marketplacesChannelCatalogsPublicationsDescription,
		...marketplacesChannelCatalogsSettingsDescription,
		...marketplacesOrdersAutoTransitionsDescription,
		...marketplacesOrdersExportsDescription,
		...marketplacesOrdersV3GlobalDescription,
		...marketplacesOrdersV3ListDescription,
		...marketplacesOrdersV3OrderDescription,
		...marketplacesOrdersV3BatchesDescription,
		...marketplacesOrdersSubscriptionsSubscriptionsDescription,
		...analyticsGlobalDescription,
		...analyticsTrackingDescription,
		...analyticsStatisticsDescription,
		...analyticsOptimisationsDescription,
		...analyticsReportsDescription,
		...analyticsRulesDescription,
		...channelCatalogsLegacyTrackingGlobalDescription,
		...omInvoiceApiSettingsDescription,
		...omInvoiceApiGenerationDescription
                ],
        };
}
