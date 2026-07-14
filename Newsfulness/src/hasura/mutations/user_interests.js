import { gql } from "@apollo/client";

export const UPDATE_USER_INTERESTS = gql`
  mutation UpdateUserInterests($interests: [user_interests_insert_input!]!) {
    insert_user_interests(
      objects: $interests
      on_conflict: {
        constraint: user_interests_user_id_category_key
        update_columns: [percent]
      }
    ) {
      affected_rows
    }
  }
`;
