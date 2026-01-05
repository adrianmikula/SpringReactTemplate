# Project Architecture Documentation

## Overview

This is a Spring Boot 3.x application template demonstrating modern Java development practices, reactive programming, and microservices patterns.

## Architectural Patterns

### 1. **Reactive Programming**
- Uses **Project Reactor** (Flux/Mono) for asynchronous, non-blocking operations
- Enables high concurrency with minimal resource overhead
- Applied to: API calls, webhook processing, event handling

### 2. **Domain-Driven Design (DDD)**
- Clear separation between domain models and persistence entities
- Domain objects are independent of JPA
- Mappers handle conversion between domain and entity layers

### 3. **Service Layer Pattern**
- Business logic encapsulated in service classes
- Services orchestrate interactions between repositories, external APIs, and infrastructure
- Clear boundaries: API clients, domain services, infrastructure services

### 4. **Circuit Breaker & Rate Limiting**
- **Resilience4j** provides fault tolerance patterns
- Circuit breakers protect against cascading failures from external APIs
- Rate limiters ensure compliance with API constraints

### 5. **Event-Driven Architecture**
- Webhook-based real-time notifications (e.g., GitHub push events)
- Polling-based discovery (scheduled tasks)
- Queue-based processing (Redis priority queues)

### 6. **Virtual Threads (Project Loom)**
- Java 21 virtual threads for high-concurrency I/O operations
- Enables efficient handling of thousands of concurrent operations
- Particularly effective for file operations and I/O-bound tasks

## System Components

### Package Structure

The project follows a domain-driven structure:

```
com.yourproject/
├── domain/          # Domain models (business logic)
├── entity/          # JPA entities (persistence layer)
├── repository/      # Data access layer
├── service/         # Business logic services
├── mapper/          # Domain-entity mapping
├── config/          # Configuration classes
└── web/             # Controllers and web layer
```

### Key Design Principles

- **Domain Models**: Pure business logic, no JPA annotations
- **Entities**: JPA persistence layer, separate from domain
- **Mappers**: Convert between domain and entity layers
- **Services**: Orchestrate domain operations

## Technology Stack

- **Framework**: Spring Boot 3.2+ with Java 21
- **Database**: PostgreSQL (persistent state) + Redis (queues/cache)
- **LLM**: Ollama (local inference) via Spring AI (optional)
- **Git Operations**: JGit
- **Reactive**: Spring WebFlux + Project Reactor
- **Resilience**: Resilience4j (circuit breakers, rate limiters)
- **Schema Management**: Liquibase
- **Monitoring**: Spring Boot Actuator

## Common Integrations

- **GitHub API**: Repository metadata and webhooks
- **External APIs**: Configurable API clients with rate limiting
- **Ollama**: Local LLM inference (optional, for AI features)

