# Exploratory Testing Report

| ID     | Area          | Observation                                                                                                                                                             | Severity |
| ------ | ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| EXP-01 | Homepage      | Homepage loads successfully in a browser.                                                                                                                               | Low      |
| EXP-02 | GraphQL API   | Authentication using Developer Token works correctly.                                                                                                                   | Low      |
| EXP-03 | API           | Invalid GraphQL queries return appropriate errors.                                                                                                                      | Medium   |
| EXP-04 | API           | Invalid authentication tokens are rejected correctly.                                                                                                                   | Medium   |
| EXP-05 | UI Automation | Cloudflare bot verification may block headless Playwright execution against the production site. This is an environmental limitation rather than an application defect. | Low      |

## Summary

The application behaved consistently during testing. API functionality was reliable and returned expected responses. The primary limitation encountered was Cloudflare bot protection affecting automated browser execution against the public production environment.
