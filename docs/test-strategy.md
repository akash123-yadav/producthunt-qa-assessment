# Test Strategy – Product Hunt Quality Assessment

## Objective

Ensure the Product Hunt web application and GraphQL API deliver a reliable, secure, and consistent user experience while minimizing the risk of regressions.

## Scope

### UI

* Homepage accessibility and availability
* Navigation
* Product listings
* Search functionality
* Collections
* Responsive behaviour
* Basic accessibility checks

### API

* GraphQL authentication
* Query validation
* Response schema
* Response time
* Error handling
* Data integrity

## Test Levels

* Smoke tests for critical user journeys
* Functional tests for UI and API
* Exploratory testing for usability and edge cases
* Basic security validation
* Performance validation for API response time

## Automation Strategy

* Playwright for end-to-end UI testing
* Bun + TypeScript for GraphQL API testing
* CI-ready execution with HTML reports
* Independent and reusable tests

## Risks

* Public production site protected by Cloudflare may block headless browser automation.
* Live production data changes frequently, so assertions should avoid depending on fixed content.

## Success Criteria

* Critical API functionality passes.
* Core UI journeys are validated.
* No high-severity issues remain open.
* Automation can be executed repeatedly with minimal maintenance.
