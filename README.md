# NestJS Assignment 3 — `nestjs-dependency-injection`

A NestJS application demonstrating **Dependency Injection (DI)**, **shared services** (`LoggerService`), **inter-module dependencies** (`OrdersModule` depending on `UsersModule` and `ProductsModule`), and **repository-like service methods** (`findAll`, `findById`, `create`).

## Links

- **GitHub Repository**: https://github.com/neel281998/nestjs-dependency-injection
- **Live Deploy URL (Vercel)**: https://nestjs-dependency-injection.vercel.app

## Module Dependency Architecture

```text
LoggerModule (exports LoggerService)
  ├── imported by UsersModule    (UsersService injects LoggerService)
  ├── imported by ProductsModule (ProductsService injects LoggerService)
  └── imported by OrdersModule   (OrdersService injects LoggerService, UsersService, ProductsService)

OrdersModule
  ├── imports UsersModule        (exports UsersService)
  ├── imports ProductsModule     (exports ProductsService)
  └── imports LoggerModule       (exports LoggerService)
```

## API Endpoints

### Products (`ProductsController` → `ProductsService`)
| Method | Route           | Description                                         |
| ------ | --------------- | --------------------------------------------------- |
| `GET`  | `/products`     | Returns all products (`findAll()`)                  |
| `GET`  | `/products/:id` | Returns a single product by ID (`findById(id)`)     |
| `POST` | `/products`     | Creates a new product (`create(dto)`) & logs event  |

### Users (`UsersController` → `UsersService`)
| Method | Route        | Description                                      |
| ------ | ------------ | ------------------------------------------------ |
| `GET`  | `/users`     | Returns all users (`findAll()`)                  |
| `GET`  | `/users/:id` | Returns a single user by ID (`findById(id)`)     |
| `POST` | `/users`     | Creates a new user (`create(dto)`) & logs event  |

### Orders (`OrdersController` → `OrdersService`)
| Method | Route     | Description                                                                        |
| ------ | --------- | ---------------------------------------------------------------------------------- |
| `GET`  | `/orders` | Returns all created orders                                                         |
| `POST` | `/orders` | Combines user (`UsersService`) & product (`ProductsService`), calculates total, logs event |

*(Storage is in-memory for assignment purposes, so newly created records persist within a running instance.)*

## How Dependency Injection Improves Code Reusability in NestJS

1. **Single source of truth for shared logic**: Exporting `LoggerService` from `LoggerModule` allows `UsersModule`, `ProductsModule`, and `OrdersModule` to reuse the exact same logging service without duplicating code or manually instantiating objects (`new LoggerService()`).
2. **Loose coupling between modules**: `OrdersService` declares its dependencies (`UsersService`, `ProductsService`, `LoggerService`) in its constructor, and NestJS's IoC container resolves and injects them automatically. Modules stay focused on their own domain while collaborating cleanly through exported providers.
3. **Easier maintenance & evolution**: Replacing an in-memory repository array with a real database (TypeORM/Prisma) or swapping `LoggerService` for Winston/Pino only requires updating that single provider—consumers like `OrdersService` and controllers remain unchanged.
4. **Simplified unit testing**: Because dependencies are injected through constructors, unit tests can supply mocks or isolated instances inside `Test.createTestingModule()` without touching global state or real infrastructure.

## Deliverables (Screenshots)

### 1. `GET /products` & `POST /products` Outputs
![Products GET and POST](screenshots/screenshot-1-products-get-post.png)

### 2. Shared `LoggerService` Console Output
![LoggerService Console Output](screenshots/screenshot-2-logger-console.png)

### 3. `POST /orders` (Combined User & Product Data)
![POST /orders Output](screenshots/screenshot-3-post-orders.png)

## Local Development & Commands

```bash
npm install          # Install dependencies
npm run start:dev    # Run dev server with watch mode on http://localhost:3000
npm run format       # Format TypeScript files with Prettier
npm run lint         # Lint with oxlint --type-aware
npm test             # Run unit tests (Vitest)
npm run build        # Compile production build
```
