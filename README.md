# 🚀 Microservices Architecture – Backend Project

A backend project demonstrating the concept of **Microservices Architecture**, where application functionality is divided into smaller, independent services.

The project is organized into separate services, making the application modular, maintainable, and easier to extend.

---

## 📌 Project Overview

This repository contains a microservices-based backend project with separate services for authentication and order management.

Each service is responsible for a specific business functionality, following the principle of separation of concerns.

## 🏗️ Project Structure

```text
MicroService/
│
├── common/
│   └── Shared components and utilities
│
├── login-service/
│   └── Authentication and login functionality
│
└── order-service/
    └── Order management functionality
```

## 🔧 Services Overview

| Service | Responsibility |
|---|---|
| Common | Shared components and reusable functionality |
| Login Service | Handles user login and authentication-related operations |
| Order Service | Handles order-related business operations |

## 🧩 Microservices Architecture

The project follows a modular architecture in which different application responsibilities are separated into individual services.

**Key architectural principles:**

- **Separation of Concerns:** Each service handles a specific responsibility.
- **Modularity:** Services are organized independently.
- **Reusability:** Common functionality can be maintained in a shared module.
- **Maintainability:** Individual services can be developed and maintained separately.
- **Scalability:** The architecture can be extended with additional services.

## ⚙️ Getting Started

### Prerequisites

Install the tools and dependencies required by the individual services before running the project.

### Clone the Repository

```bash
git clone https://github.com/nehaJariyal/MicroService.git
```

### Navigate to the Project

```bash
cd MicroService
```

### Explore Individual Services

```bash
cd login-service
```

Or:

```bash
cd order-service
```

Follow the setup instructions and dependency requirements for each service.

## 🎯 Learning Objectives

This project helps explore:

- Microservices Architecture.
- Service separation and modular design.
- Authentication service implementation.
- Order management.
- Shared components and code reusability.
- Communication between independent services.

 ---

⭐ If you find this project interesting, consider giving it a star!

**Happy Coding! 🚀**
