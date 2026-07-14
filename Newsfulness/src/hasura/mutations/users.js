import { gql } from "@apollo/client";

export const REGISTER_ATTEMPT = gql`
  mutation RegisterAttempt(
    $username: String!
    $password: String!
    $security_question: String!
    $security_question_answer: String!
  ) {
    insert_users_one(
      object: {
        username: $username
        password: $password
        security_question: $security_question
        security_question_answer: $security_question_answer
      }
    ) {
      id
      username
    }
  }
`;

export const UPDATE_PASSWORD_BY_SECURITY_QUESTION = gql`
  mutation UpdatePasswordBySecurityQuestion(
    $username: String!
    $security_question_answer: String!
    $new_password: String!
  ) {
    update_users(
      where: {
        username: { _eq: $username }
        security_question_answer: { _eq: $security_question_answer }
      }
      _set: { password: $new_password }
    ) {
      returning {
        id
        username
      }
    }
  }
`;
