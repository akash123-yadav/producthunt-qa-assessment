import { describe, test, expect } from "bun:test";
import { gql } from "graphql-request";
import { client } from "./graphql-client";

describe("API Performance", () => {
  test("response should be under 2 seconds", async () => {
    const start = Date.now();

    await client.request(gql`
      query {
        posts(first: 5) {
          edges {
            node {
              id
            }
          }
        }
      }
    `);

    const duration = Date.now() - start;

    expect(duration).toBeLessThan(2000);
  });
});