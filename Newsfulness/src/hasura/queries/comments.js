import { gql } from "@apollo/client";

export const GET_COMMENTS = gql`
  query getComments($article_id: uuid!) {
    comments(where: { article_id: { _eq: $article_id } }) {
      id
      author
      content
      timestamp
    }
  }
`;
