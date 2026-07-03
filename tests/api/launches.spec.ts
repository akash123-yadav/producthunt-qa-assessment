import { describe, expect, test } from "bun:test";
import { gql } from "graphql-request";
import { client } from "./graphql-client";

describe("Product Hunt GraphQL API", () => {
  test("should fetch latest posts", async () => {
    const query = gql`
      query {
        posts(first: 5) {
          edges {
            node {
              id
              name
              tagline
            }
          }
        }
      }
    `;

    const response: any = await client.request(query);

    expect(response.posts.edges.length).toBeGreaterThan(0);
  });
});