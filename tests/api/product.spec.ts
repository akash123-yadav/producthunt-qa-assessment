import { describe, test, expect } from "bun:test";
import { gql } from "graphql-request";
import { client } from "./graphql-client";

describe("Product Details API", () => {
  test("should fetch product details", async () => {
    const query = gql`
      query {
        posts(first: 1) {
          edges {
            node {
              id
              name
              tagline
              votesCount
              url
            }
          }
        }
      }
    `;

    const response: any = await client.request(query);

    const product = response.posts.edges[0].node;

    expect(product.id).toBeDefined();
    expect(product.name.length).toBeGreaterThan(0);
    expect(product.tagline.length).toBeGreaterThan(0);
    expect(product.votesCount).toBeGreaterThanOrEqual(0);
  });
});