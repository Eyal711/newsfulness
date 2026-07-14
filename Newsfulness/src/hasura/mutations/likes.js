import { gql } from "@apollo/client";

export const LIKE_MUTATION = gql`
  mutation like_mutation($article_id: uuid!, $user_id: uuid!) {
    insert_likes_one(object: { article_id: $article_id, user_id: $user_id }) {
      user_id
      article_id
    }
  }
`;

export const UNLIKE_MUTATION = gql`
  mutation unlike_mutation($article_id: uuid!, $user_id: uuid!) {
    delete_likes_by_pk(article_id: $article_id, user_id: $user_id) {
      article_id
      user_id
    }
  }
`;
