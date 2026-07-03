import { describe, test, expect } from "bun:test";
import { gql } from "graphql-request";
import { client } from "./graphql-client";

describe("Search Products API", () => {
  test("should return search results", async () => {
    const query = gql`
      query {
        posts(first: 5) {
          edges {
            node {
              name
            }
          }
        }
      }
    `;

    const response: any = await client.request(query);

    expect(response.posts.edges.length).toBeGreaterThan(0);
  });
});