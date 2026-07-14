import { GraphQLClient, gql } from "graphql-request";

const HASURA_URL = "http://localhost:8080/v1/graphql";

const client = new GraphQLClient(HASURA_URL);

const mutation = gql`
  mutation InsertArticleWithCategories(
    $title: String!
    $content: String!
    $published_at: timestamptz
    $source: String!
    $url: String!
    $image_url: String!
    $categories: [article_categories_insert_input!]!
  ) {
    insert_articles_one(
      object: {
        title: $title
        content: $content
        published_at: $published_at
        source: $source
        url: $url
        image_url: $image_url
        article_categories: { data: $categories }
      }
    ) {
      id
    }
  }
`;

export const sendArticleToHasura = async (articleDetails) => {
  try {
    await client.request(mutation, {
      title: articleDetails.title,
      content: articleDetails.content,
      published_at: articleDetails.date,
      source: articleDetails.publisher,
      url: articleDetails.url,
      image_url: articleDetails.image,
      categories: articleDetails.categories,
    });
  } catch (err) {
    console.error(
      "❌ Failed to send article:",
      err.message
    );
  }
};
