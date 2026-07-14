import { gql } from "@apollo/client";

export const LIKE_QUERY = gql`
  query like_query($article_id: uuid!, $user_id: uuid!) {
    likes(
      where: {
        article_id: { _eq: $article_id }
        user_id: { _eq: $user_id }
      }
    ) {
      article_id
      user_id
    }
  }
`;
