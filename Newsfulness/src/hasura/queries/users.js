import { gql } from "@apollo/client";

export const LOGIN_ATTEMPT = gql`
  query getUserByCredentials($username: String!, $password: String!) {
    users(
      where: {
        _and: { username: { _eq: $username }, password: { _eq: $password } }
      }
    ) {
      username
      id
    }
  }
`;

export const GET_USER_SECURITY_QUESTION = gql`
  query GetUserSecurityQuestion($username: String!) {
    users(where: { username: { _eq: $username } }) {
      id
      security_question
      security_question_answer
    }
  }
`;
