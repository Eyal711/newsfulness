import { gql } from "@apollo/client";

export const GET_ARTICLES = gql`
  subscription get_articles {
    articles {
      content
      id
      image_url
      published_at
      source
      title
      url
      article_categories {
        category
        percent
      }
    }
  }
`;
