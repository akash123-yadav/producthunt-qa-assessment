import { describe, test, expect } from "bun:test";
import { GraphQLClient, gql } from "graphql-request";

describe("Authentication", () => {
  test("should reject invalid token", async () => {
    const invalidClient = new GraphQLClient(
      "https://api.producthunt.com/v2/api/graphql",
      {
        headers: {
          Authorization: "Bearer invalid_token",
        },
      }
    );

    const query = gql`
      query {
        viewer {
          id
        }
      }
    `;

    let errorOccurred = false;

    try {
      await invalidClient.request(query);
    } catch {
      errorOccurred = true;
    }

    expect(errorOccurred).toBe(true);
  });
});