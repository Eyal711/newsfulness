import { gql } from "@apollo/client";

export const ADD_COMMENT = gql`
  mutation AddComment($article_id: uuid!, $author: String!, $content: String!) {
    insert_comments_one(
      object: { article_id: $article_id, author: $author, content: $content }
    ) {
      article_id
      author
      content
    }
  }
`;
