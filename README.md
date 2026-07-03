# Product Hunt QA Assessment

## Overview

This repository contains my submission for the Spare QA Automation take-home assignment.

The project covers:

* End-to-End UI automation using Playwright
* GraphQL API automation using Bun + TypeScript
* Exploratory testing findings
* Security assessment
* Test strategy
* CI-ready project structure

---

## Tech Stack

* Bun
* TypeScript
* Playwright
* GraphQL Request
* GraphQL API

---

## Project Structure

```text
docs/
tests/
  api/
  e2e/
playwright.config.ts
README.md
```

---

## Setup

Install dependencies:

```bash
bun install
```

---

## Environment Variables

Create a `.env` file:

```env
PH_TOKEN=YOUR_PRODUCT_HUNT_TOKEN
GRAPHQL_URL=https://api.producthunt.com/v2/api/graphql
BASE_URL=https://www.producthunt.com
```

---

## Running API Tests

```bash
bun run api
```

---

## Running E2E Tests

Headed mode:

```bash
bun run e2e:headed
```

Headless mode:

```bash
bun run e2e
```

---

## Test Coverage

### API

* Fetch latest posts
* Fetch product details
* Authentication validation
* Invalid GraphQL query
* Response schema validation
* API performance
* Search functionality

### UI

* Homepage
* Navigation
* Product page
* Collections
* Basic smoke validation

---

## Findings

* GraphQL API behaved consistently during testing.
* Invalid authentication was handled correctly.
* Invalid GraphQL queries returned expected errors.
* Cloudflare bot protection may block headless execution against the production website, which impacts unattended browser automation.

---

## Future Improvements

* Page Object Model
* Visual regression testing
* Accessibility testing
* Cross-browser execution
* Parallel execution in CI
* API schema validation using generated types
