// src/graphql/client.ts
import {  gql } from "@apollo/client";
// Exemple de mutation pour créer un contact
export const CREATE_CONTACT = gql`
  mutation CreateContact(
    $email: String!
    $firstName: String!
    $lastName: String!
    $phone: String!
    $message: String!
    $company: String!
    $relatedService: String!
    $subject: String!
    $urgency: UrgencyLevel!
  ) {
    createContact(
      email: $email
      firstName: $firstName
      lastName: $lastName
      phone: $phone
      message: $message
      company: $company
      relatedService: $relatedService
      subject: $subject
      urgency: $urgency
    ) {
      email
      firstName
      lastName
      phone
      message
      company
      relatedService
      subject
      urgency
      updatedAt
    }
  }
`;

export const CREATE_DEVIS = gql`
  mutation CreateDevis(
    $firstName: String!
    $lastName: String!
    $email: String!
    $phone: String!
    $company: String
    $serviceType: String
    $approximateArea: String
    $frequency: String
    $approximateBudget: String
    $projectDetails: String!
    $urgency: UrgencyLevel!
  ) {
    createDevis(
      firstName: $firstName
      lastName: $lastName
      email: $email
      phone: $phone
      company: $company
      serviceType: $serviceType
      approximateArea: $approximateArea
      frequency: $frequency
      approximateBudget: $approximateBudget
      projectDetails: $projectDetails
      urgency: $urgency
    ) {
      id
      firstName
      lastName
      email
      phone
      serviceType
      urgency
      createdAt
    }
  }
`;

