# Playwright Test Framework

This project is a test automation framework built using Playwright, designed to facilitate UI, API, and integration testing for a web application with Search and Map features. The framework follows the Test Automation Pyramid, ensuring a balanced approach to testing at different levels.

## Project Structure

```
playwright-test-framework
├── src
│   ├── api
│   │   ├── search-api.ts          # API client for search functionality
│   │   └── map-api.ts             # API client for map data
│   ├── integration
│   │   ├── search-integration.ts   # Integration tests for search and map synchronization
│   │   └── map-integration.ts      # Additional integration validations for map data
│   ├── pages
│   │   ├── search-page.ts          # Page object for search interactions
│   │   └── map-page.ts             # Page object for map interactions
│   ├── tests
│   │   ├── ui
│   │   │   ├── search-ui.spec.ts   # UI tests for search functionality
│   │   │   └── map-ui.spec.ts      # UI tests for map functionality
│   │   ├── api
│   │   │   ├── search-api.spec.ts  # API tests for search functionality
│   │   │   └── map-api.spec.ts     # API tests for map functionality
│   │   └── integration
│   │       ├── search-integration.spec.ts # Integration tests for search
│   │       └── map-integration.spec.ts    # Integration tests for map
│   └── utils
│       ├── api-client.ts           # Utility functions for API requests
│       ├── test-helpers.ts         # Helper functions for tests
│       └── config.ts               # Configuration settings for tests
├── package.json                     # NPM configuration file
├── tsconfig.json                   # TypeScript configuration file
└── README.md                       # Project documentation
```

## Setup Instructions

1. **Clone the Repository**
   ```bash
   git clone <repository-url>
   cd playwright-test-framework
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Run Tests**
   - To run all tests:
     ```bash
     npx playwright test
     ```
   - To run specific tests:
     ```bash
     npx playwright test src/tests/ui/search-ui.spec.ts
     ```

## Usage

- The framework is designed to be extensible. You can add new tests, pages, and API clients as needed.
- Utilize the provided page objects to interact with the UI and the API clients for backend interactions.

## Contribution Guidelines

- Fork the repository and create a new branch for your feature or bug fix.
- Ensure that your code adheres to the existing style and conventions.
- Write tests for any new functionality.
- Submit a pull request for review.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.