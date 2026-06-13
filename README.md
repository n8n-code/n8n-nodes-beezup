# @n8n-dev/n8n-nodes-beezup

![beezup Banner](banner.svg)

[![npm version](https://img.shields.io/npm/v/@n8n-dev/n8n-nodes-beezup.svg)](https://www.npmjs.com/package/@n8n-dev/n8n-nodes-beezup)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

**Stop writing beezup API integrations by hand.**

Every time you connect n8n to beezup, you waste hours mapping endpoints, defining parameters, and debugging schemas. You copy-paste from docs, fix edge cases, and pray nothing breaks.

**What if connecting n8n to beezup took 5 minutes, not half a day?**

This node gives you **52+ resources** out of the box: **Public Security Security**, **Public Channels Public Channels**, **Public List Of Values LOV**, **User List Of Values LOV**, **Customer Global**, and 47 more: with full CRUD operations, typed parameters, and zero manual configuration.

---

## What You Get

- **Zero boilerplate**: Resources, operations, and fields are pre-configured and ready to use
- **Full CRUD**: Create, read, update, and delete support where the API allows it
- **Typed parameters**: No more guessing field types
- **Built-in auth**: API key authentication, ready to go
- **Declarative**: Native n8n performance, no custom execute() overhead

---

## Install

```bash
npm install @n8n-dev/n8n-nodes-beezup
```

**Or in n8n:**
1. **Settings → Community Nodes → Install**
2. Search: `@n8n-dev/n8n-nodes-beezup`
3. Click **Install**

---

## Quick Start

1. Install the node (above)
2. Add credentials: **beezup API** → paste your API key
3. Drag the **beezup** node into your workflow
4. Pick a resource → pick an operation → done.

That's it. No configuration files. No code. It just works.

---

## Resources

<details>
<summary><b>Public Security Security</b> (3 operations)</summary>

- Post Login
- Post Lost password
- Post User Registration

</details>

<details>
<summary><b>Public Channels Public Channels</b> (2 operations)</summary>

- Get public channel index
- Get The channel list for one country

</details>

<details>
<summary><b>Public List Of Values LOV</b> (2 operations)</summary>

- Get all list names
- Get the list of values related to this list name

</details>

<details>
<summary><b>User List Of Values LOV</b> (2 operations)</summary>

- Get all list names
- Get the list of values related to this list name

</details>

<details>
<summary><b>Customer Global</b> (1 operations)</summary>

- Get The index of all operations and LOV

</details>

<details>
<summary><b>Customer Account</b> (11 operations)</summary>

- Get user account information
- Post Activate the user account
- Post Change user email
- Post Change user password
- Put Change company information
- Get credit card information
- Put Save user credit card info
- Put Save user personal information
- Get profile picture information
- Put Change user picture information
- Post Resend email activation

</details>

<details>
<summary><b>Customer Security</b> (2 operations)</summary>

- Post Log out the current user from go2
- Get Zendesk token

</details>

<details>
<summary><b>Customer Stores</b> (5 operations)</summary>

- Get store list
- Post Create a new store
- Delete a store
- Get store s information
- Patch Update some store s information

</details>

<details>
<summary><b>Customer Shares</b> (3 operations)</summary>

- Get shares related to this store
- Post Share a store to another user
- Delete a share of a store to another user

</details>

<details>
<summary><b>Customer Alerts</b> (2 operations)</summary>

- Get store s alerts
- Post Save store alerts

</details>

<details>
<summary><b>Customer Rights</b> (1 operations)</summary>

- Get store s rights

</details>

<details>
<summary><b>Customer Friends</b> (1 operations)</summary>

- Get friend information

</details>

<details>
<summary><b>Customer Contracts</b> (8 operations)</summary>

- Get billing periods conditions
- Get contract list
- Post Create a new contract
- Post Schedule termination of your current contract at the end of the commitment
- Post Reactivate your terminated contract
- Delete your next contract
- Get all standard offers
- Post Get offer pricing

</details>

<details>
<summary><b>Customer Invoices</b> (1 operations)</summary>

- Get all your invoices

</details>

<details>
<summary><b>Catalogs Auto</b> (8 operations)</summary>

- Delete Auto Import
- Get the auto import configuration
- Post Activate the auto importation of the last successful manual catalog importation
- Post Pause Auto Import
- Post Resume Auto Import
- Post Configure Auto Import Interval
- Post Configure Auto Import Schedules
- Post Start Auto Import Manually

</details>

<details>
<summary><b>Catalogs Global</b> (2 operations)</summary>

- Get the index of the catalog API
- Get the BeezUP columns

</details>

<details>
<summary><b>Catalogs Importation Process</b> (11 operations)</summary>

- Get the latest catalog importation reporting for all your stores
- Get the latest catalog importation reporting
- Post Start Manual Import
- Get the importation status
- Post Cancel importation
- Post Commit Importation
- Post Commit columns
- Post Configure remaining catalog columns
- Post Importation Get Products Report
- Get Importation Get Report
- Get technical progression

</details>

<details>
<summary><b>Catalogs Importation Catalog Info</b> (14 operations)</summary>

- Get detected catalog columns during this importation
- Post Configure catalog column
- Post Ignore Column
- Post Map catalog column to a BeezUP column
- Post Reattend Column
- Post Unmap catalog column
- Get custom columns currently place in this importation
- Delete Custom Column
- Put Create or replace a custom column
- Get the encrypted custom column expression in this importation
- Post Map custom column to a BeezUP column
- Post Unmap custom column
- Get the product sample related to this importation with all columns catalog and custom
- Get product sample custom column value related to this importation

</details>

<details>
<summary><b>Catalogs Catalog</b> (16 operations)</summary>

- Get the index of the catalog API for this store
- Get catalog column list
- Post Change Catalog Column User Name
- Get category list
- Get custom column list
- Post Compute the expression for this catalog
- Delete custom column
- Put Create or replace a custom column
- Get the encrypted custom column expression
- Put Change custom column expression
- Post Change Custom Column User Name
- Get the last input configuration
- Get product by Sku
- Post Get product list
- Get random product list
- Get product by ProductId

</details>

<details>
<summary><b>Channels Channels Global</b> (4 operations)</summary>

- Get List all available channel for this store
- Get channel information
- Get channel categories
- Post Get channel columns

</details>

<details>
<summary><b>Channel Catalogs Global</b> (5 operations)</summary>

- Get List all your current channel catalogs
- Post Add a new channel catalog
- Get channel catalog filter operators
- Delete the channel catalog
- Get the channel catalog information

</details>

<details>
<summary><b>Channel Catalogs Settings</b> (4 operations)</summary>

- Post Disable a channel catalog
- Post Enable a channel catalog
- Put Configure channel catalog cost settings
- Put Configure channel catalog general settings

</details>

<details>
<summary><b>Channel Catalogs Column Mappings</b> (1 operations)</summary>

- Put Configure channel catalog column mappings

</details>

<details>
<summary><b>Channel Catalogs Categories</b> (4 operations)</summary>

- Get channel catalog categories
- Post Configure channel catalog category
- Post Disable a channel catalog category mapping
- Post Reenable a channel catalog category mapping

</details>

<details>
<summary><b>Channel Catalogs Exclusion Filters</b> (2 operations)</summary>

- Get channel catalog exclusion filters
- Put Configure channel catalog exclusion filters

</details>

<details>
<summary><b>Channel Catalogs Products</b> (5 operations)</summary>

- Post Get channel catalog products related to these channel catalogs
- Post Get channel catalog product information list
- Get channel catalog products counters
- Post Export channel catalog product information list
- Get channel catalog product information

</details>

<details>
<summary><b>Channel Catalogs Products Overrides</b> (4 operations)</summary>

- Put Override channel catalog product values
- Get channel catalog product value override compatibilities status
- Post Copy channel catalog product value override
- Delete a specific channel catalog product value override

</details>

<details>
<summary><b>Channel Catalogs Products Optimisation</b> (2 operations)</summary>

- Post Disable channel catalog product
- Post Reenable channel catalog product

</details>

<details>
<summary><b>Channel Catalogs Exportations</b> (3 operations)</summary>

- Get the exportation cache information
- Post Clear the exportation cache
- Get the exportation history

</details>

<details>
<summary><b>Marketplaces Channel Catalogs Global</b> (1 operations)</summary>

- Get your marketplace channel catalog list

</details>

<details>
<summary><b>Marketplaces Channel Catalogs Publications</b> (2 operations)</summary>

- Get Fetch the publication history for an account sorted by descending start date
- Post PREVIEW Launch a publication of the catalog to the marketplace

</details>

<details>
<summary><b>Marketplaces Channel Catalogs Settings</b> (3 operations)</summary>

- Get the marketplace properties for a channel catalog
- Get the marketplace settings for a channel catalog
- Post Save new marketplace settings for a channel catalog

</details>

<details>
<summary><b>Marketplaces Orders Auto Transitions</b> (2 operations)</summary>

- Get list of configured automatic Order status transitions
- Post Configure new or existing automatic Order status transition

</details>

<details>
<summary><b>Marketplaces Orders Exports</b> (2 operations)</summary>

- Get a paginated list of Order report exportations
- Post Request a new Order report exportation to be generated

</details>

<details>
<summary><b>Marketplaces Orders v3 Global</b> (3 operations)</summary>

- Post Send harvest request to all your marketplaces
- Get Order Management Ready Marketplace Business Code
- Get Marketplace Accounts Synchronization v3

</details>

<details>
<summary><b>Marketplaces Orders v3 List</b> (2 operations)</summary>

- Post Get a paginated list of all Orders with all Order and Order Item s properties
- Post Get a paginated list of all Orders without details

</details>

<details>
<summary><b>Marketplaces Orders v3 Order</b> (9 operations)</summary>

- Post Send harvest request for an Account
- Get full Order and Order Item s properties
- Head Get the meta information about the order ETag Last Modified
- Post Clear an Order s merchant information
- Post Send harvest request for a single Order
- Get an Order s harvest and change history
- Get the order change reporting
- Post Set an Order s merchant information
- Post Change your marketplace Order Information accept ship etc

</details>

<details>
<summary><b>Marketplaces Orders v3 Batches</b> (4 operations)</summary>

- Post Send a batch of operations to change your marketplace Order information accept ship etc max 100 items per call
- Post Send a batch of operations to change your marketplace Order information accept ship etc max 100 items per call
- Post Send a batch of operations to clear an Order s merchant information max 100 items per call
- Post Send a batch of operations to set an Order s merchant information max 100 items per call

</details>

<details>
<summary><b>Marketplaces Orders Subscriptions Subscriptions</b> (8 operations)</summary>

- Get the subscription list
- Delete a subscription to the orders
- Get a subscription to the orders
- Post Creates a subscription to the orders
- Post Activate a subscription to the orders
- Post Deactivate a subscription to the orders
- Get the push reporting related to this subscription
- Post Force retry push orders immediatly

</details>

<details>
<summary><b>Analytics Global</b> (2 operations)</summary>

- Get the Analytics API operation index
- Get the Analytics API operation index for one store

</details>

<details>
<summary><b>Analytics Tracking</b> (5 operations)</summary>

- Get the global synchronization status of clicks and orders
- Get the latest tracked clicks
- Get the latest tracked external orders
- Get the latest tracked orders
- Get the synchronization status of clicks and orders of a store

</details>

<details>
<summary><b>Analytics Statistics</b> (5 operations)</summary>

- Post Get the report by day for a StoreId
- Post Get the report by category
- Post Get the report by channel
- Post Get the report by day for a StoreId
- Post Get the report by product

</details>

<details>
<summary><b>Analytics Optimisations</b> (6 operations)</summary>

- Post Optimise all products
- Post Optimise products by category
- Post Optimise products by channel
- Post Optimise product
- Post Copy product optimisations between 2 channels
- Post Optimise products by page

</details>

<details>
<summary><b>Analytics Reports</b> (4 operations)</summary>

- Get report filter list for the given store
- Delete the report filter
- Get the report filter description
- Put Save the report filter

</details>

<details>
<summary><b>Analytics Rules</b> (12 operations)</summary>

- Get s the list of rules for a given store
- Post Rule creation
- Get the rules execution history
- Post Run all rules for this store
- Delete Rule
- Get s the rule
- Patch Update Rule
- Post Disable rule
- Post Enable rule
- Post Move the rule down
- Post Move the rule up
- Post Run rule

</details>

<details>
<summary><b>Channel Catalogs Legacy Tracking Global</b> (3 operations)</summary>

- Get List all your current channel catalogs configured to use legacy tracking format
- Get the channel catalog configured to use legacy tracking format information
- Post Migrate a channel catalog to current tracking format

</details>

<details>
<summary><b>OM Invoice API Settings</b> (5 operations)</summary>

- Get Order Invoice design settings
- Put Save Order Invoice design settings
- Post View a preview an Order Invoice using custom design settings
- Get Order Invoice general settings
- Put Save Order Invoice general settings

</details>

<details>
<summary><b>OM Invoice API Generation</b> (4 operations)</summary>

- Post Generate an Order Invoice batch
- Post Returns the PDF version of the invoice
- Post Generate an Order Invoice
- Post View a preview an Order Invoice

</details>

---

## Why This Node?

**Without this node:**
- Hours of manual API integration
- Copy-pasting from beezup docs
- Debugging auth, pagination, error handling
- Maintaining your own client code

**With this node:**
- Install → configure → use. 5 minutes.
- Auto-generated from the official beezup OpenAPI spec
- Always up to date when the API changes
- Native n8n performance

---

## Auto-Generated
This node was auto-generated from the official **beezup** OpenAPI specification using
[@n8n-dev/n8n-openapi-node-ultimate](https://github.com/kelvinzer0/n8n-openapi-node-ultimate),
then validated against the live API so you get accurate types and real parameters, not guesswork.

When the beezup API updates, this node updates too.

---


## License

MIT © [kelvinzer0](https://github.com/n8n-code)
