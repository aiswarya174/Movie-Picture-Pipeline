# Frontend Development Notes

## React & JavaScript

The frontend of our Movie Picture application is built using JavaScript and the React framework. React provides a component-based structure for building the user interface.

## ESLint

This project uses ESLint for code quality. It checks the code for style issues and potential problems.

## React Testing Library

Our application uses React Testing Library for unit testing. The tests focus on how users interact with the application.

## GitHub Actions

GitHub Actions is used to automate the continuous integration process. The CI workflow runs frontend linting, tests, and Docker image builds when a pull request targets the main branch or when manually triggered.

## Docker

Docker is used to containerize the frontend application.

## Kubernetes

The frontend application is deployed to an AWS EKS Kubernetes cluster. Automated deployment through GitHub Actions is planned as part of the continuous deployment setup.

## AWS & Terraform

AWS is used to host the Kubernetes cluster, and Terraform is used to manage infrastructure as code.

---

As you work on this project, make sure the workflows are correctly configured and tested. Follow software development best practices and keep the code clean and maintainable.
