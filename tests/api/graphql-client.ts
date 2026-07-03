import { GraphQLClient } from "graphql-request";
import "dotenv/config";

const endpoint = process.env.GRAPHQL_URL!;

export const client = new GraphQLClient(endpoint, {
  headers: {
    Authorization: `Bearer ${process.env.PH_TOKEN}`,
    "Content-Type": "application/json",
  },
});