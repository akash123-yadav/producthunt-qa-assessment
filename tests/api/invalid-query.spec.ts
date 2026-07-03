import { describe, test, expect } from "bun:test";
import { client } from "./graphql-client";

describe("Invalid GraphQL Query", () => {
  test("should return GraphQL error", async () => {
    let errorOccurred = false;

    try {
      await client.request(`
        query {
          invalidField
        }
      `);
    } catch {
      errorOccurred = true;
    }

    expect(errorOccurred).toBe(true);
  });
});