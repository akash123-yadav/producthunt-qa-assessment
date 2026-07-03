import { describe, test, expect } from "bun:test";
import { gql } from "graphql-request";
import { client } from "./graphql-client";

describe("Response Schema", () => {
  test("should contain expected fields", async () => {
    const response: any = await client.request(gql`
      query {
        posts(first: 1) {
          edges {
            node {
              id
              name
              tagline
            }
          }
        }
      }
    `);

    const product = response.posts.edges[0].node;

    expect(product).toHaveProperty("id");
    expect(product).toHaveProperty("name");
    expect(product).toHaveProperty("tagline");
  });
});