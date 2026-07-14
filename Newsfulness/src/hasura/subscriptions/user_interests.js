import { gql } from "@apollo/client";

export const GET_USER_INTERESTS = gql`
  subscription getUserInterests($user_id: uuid!) {
    user_interests(where: { user_id: { _eq: $user_id } }) {
      category
      percent
    }
  }
`;
