# E-Commerce REST API (Spring Boot)

A clean, beginner-friendly **E-Commerce Backend REST API** built using **Java 21**, **Spring Boot**, **Spring Data JPA**, **H2 In-Memory Database**, and **Lombok**.

---

## 📖 1. Project Overview

The **E-Commerce REST API** application provides comprehensive backend capabilities to manage:
- **Products**: Full CRUD operations, category filtering, name search, and price filtering.
- **Customers**: Customer profile management and contact details.
- **Orders**: Placement of orders associating customers with purchased products, order status management, and total cost calculation.

All endpoints return JSON responses and support testing via **Postman** or any HTTP client.

---

## 🛠️ 2. Technologies Used

- **Java 21** (LTS)
- **Spring Boot 3.3.4**
- **Spring Web** (RESTful Web Services)
- **Spring Data JPA** (Hibernate ORM)
- **H2 Database** (In-Memory Data Store)
- **Spring Boot Validation** (Bean Validation)
- **Lombok** (Boilerplate Code Reduction)
- **Maven** (Dependency & Build Management)
- **JUnit 5 & MockMvc** (Unit & Integration Testing)

---

## 📂 3. Project Structure

```text
ecommerce
│
├── src/main/java/com/example/ecommerce
│   │
│   ├── config
│   │   └── DataInitializer.java        # Startup sample data seeder
│   │
│   ├── controller
│   │   ├── ProductController.java      # Product REST endpoints
│   │   ├── CustomerController.java     # Customer REST endpoints
│   │   └── OrderController.java        # Order REST endpoints
│   │
│   ├── dto
│   │   └── OrderRequest.java           # Order creation payload DTO
│   │
│   ├── entity
│   │   ├── Product.java                # Product JPA Entity
│   │   ├── Customer.java               # Customer JPA Entity
│   │   └── Order.java                  # Order JPA Entity
│   │
│   ├── exception
│   │   ├── ResourceNotFoundException.java # Custom 404 Exception
│   │   ├── ErrorResponse.java             # JSON Error Model
│   │   └── GlobalExceptionHandler.java   # @RestControllerAdvice
│   │
│   ├── repository
│   │   ├── ProductRepository.java      # Product Data Access
│   │   ├── CustomerRepository.java     # Customer Data Access
│   │   └── OrderRepository.java        # Order Data Access
│   │
│   ├── service
│   │   ├── ProductService.java         # Product Business Logic
│   │   ├── CustomerService.java        # Customer Business Logic
│   │   └── OrderService.java           # Order Business Logic
│   │
│   └── EcommerceApplication.java       # Main Spring Boot Application
│
├── src/main/resources
│   └── application.properties          # App & H2 Database Configuration
│
└── src/test/java/com/example/ecommerce
    └── controller
        └── ProductControllerTest.java  # Integration & CRUD Unit Tests
```

---

## 🚀 4. How to Run the Project

### Prerequisites
- Java JDK 21 installed (`java -version`)
- Maven installed (`mvn -version`)

### Build & Run Commands

1. **Compile and run unit tests**:
   ```bash
   mvn clean test
   ```

2. **Start the application**:
   ```bash
   mvn spring-boot:run
   ```

3. The application will start on port **`8080`**.

---

## 🛢️ 5. H2 Database Configuration & Console

The application uses an **H2 in-memory database**. Configuration in `application.properties`:

```properties
spring.datasource.url=jdbc:h2:mem:ecommerce
spring.datasource.driver-class-name=org.h2.Driver
spring.datasource.username=sa
spring.datasource.password=
spring.h2.console.enabled=true
spring.h2.console.path=/h2-console
```

### Accessing the H2 Console:
- **URL**: [http://localhost:8080/h2-console](http://localhost:8080/h2-console)
- **JDBC URL**: `jdbc:h2:mem:ecommerce`
- **User Name**: `sa`
- **Password**: *(Leave empty)*

---

## 📑 6. REST API Endpoints

### 📦 Product APIs (`/api/products`)

| Method | Endpoint | Description | HTTP Status |
|---|---|---|---|
| `POST` | `/api/products` | Create a new product | `201 CREATED` |
| `GET` | `/api/products` | Get all products | `200 OK` |
| `GET` | `/api/products/{id}` | Get product by ID | `200 OK` / `404 NOT FOUND` |
| `PUT` | `/api/products/{id}` | Update product details | `200 OK` / `404 NOT FOUND` |
| `DELETE` | `/api/products/{id}` | Delete product by ID | `204 NO CONTENT` / `404 NOT FOUND` |
| `GET` | `/api/products/category/{category}` | Search products by category | `200 OK` |
| `GET` | `/api/products/search?name=...` | Search products by name keyword | `200 OK` |

### 👤 Customer APIs (`/api/customers`)

| Method | Endpoint | Description | HTTP Status |
|---|---|---|---|
| `POST` | `/api/customers` | Create a new customer | `201 CREATED` |
| `GET` | `/api/customers` | Get all customers | `200 OK` |
| `GET` | `/api/customers/{id}` | Get customer by ID | `200 OK` / `404 NOT FOUND` |
| `PUT` | `/api/customers/{id}` | Update customer details | `200 OK` / `404 NOT FOUND` |
| `DELETE` | `/api/customers/{id}` | Delete customer by ID | `204 NO CONTENT` / `404 NOT FOUND` |

### 🛒 Order APIs (`/api/orders`)

| Method | Endpoint | Description | HTTP Status |
|---|---|---|---|
| `POST` | `/api/orders` | Create an order for a customer | `201 CREATED` |
| `GET` | `/api/orders` | Get all orders | `200 OK` |
| `GET` | `/api/orders/{id}` | Get order by ID | `200 OK` / `404 NOT FOUND` |
| `GET` | `/api/orders/customer/{customerId}` | Get orders by customer ID | `200 OK` / `404 NOT FOUND` |
| `PUT` | `/api/orders/{id}/status?status=COMPLETED` | Update order status | `200 OK` / `404 NOT FOUND` |
| `DELETE` | `/api/orders/{id}` | Delete order by ID | `204 NO CONTENT` / `404 NOT FOUND` |

---

## 📮 7. Example Postman Requests & JSON Payloads

### 1. Create Product
- **HTTP Method**: `POST`
- **URL**: `http://localhost:8080/api/products`
- **Headers**: `Content-Type: application/json`
- **Request Body**:
```json
{
    "name": "Laptop",
    "description": "Gaming Laptop",
    "price": 75000,
    "quantity": 10,
    "category": "Electronics"
}
```
- **Response**: `201 CREATED`
```json
{
    "id": 1,
    "name": "Laptop",
    "description": "Gaming Laptop",
    "price": 75000.0,
    "quantity": 10,
    "category": "Electronics"
}
```

### 2. Get All Products
- **HTTP Method**: `GET`
- **URL**: `http://localhost:8080/api/products`
- **Response**: `200 OK`

### 3. Create Customer
- **HTTP Method**: `POST`
- **URL**: `http://localhost:8080/api/customers`
- **Request Body**:
```json
{
    "name": "John Doe",
    "email": "john.doe@example.com",
    "phone": "9876543210",
    "address": "123 Main St, Tech City"
}
```

### 4. Create Order
- **HTTP Method**: `POST`
- **URL**: `http://localhost:8080/api/orders`
- **Request Body**:
```json
{
    "customerId": 1,
    "productIds": [1, 3],
    "status": "PENDING"
}
```
- **Response**: `201 CREATED`
```json
{
    "id": 1,
    "orderDate": "2026-09-19T12:00:00",
    "totalAmount": 80000.0,
    "status": "PENDING",
    "customer": {
        "id": 1,
        "name": "John Doe",
        "email": "john.doe@example.com"
    },
    "products": [
        {
            "id": 1,
            "name": "Laptop",
            "price": 75000.0
        },
        {
            "id": 3,
            "name": "Wireless Headphones",
            "price": 5000.0
        }
    ]
}
```

### 5. Exception Response (Resource Not Found)
- **HTTP Method**: `GET`
- **URL**: `http://localhost:8080/api/products/99`
- **Response**: `404 NOT FOUND`
```json
{
    "message": "Product not found with id: 99"
}
```

---

## ⚡ 8. How CRUD Operations Work

1. **Controller Layer**: Handles incoming HTTP requests (`@RestController`), performs bean validation (`@Valid`), and maps responses with `ResponseEntity`.
2. **Service Layer**: Implements business rules (`@Service`), computes order totals, and throws `ResourceNotFoundException` when entities are missing.
3. **Repository Layer**: Extends Spring Data JPA's `JpaRepository` to perform standard database operations without boilerplate SQL.
4. **Exception Handling**: Global handler (`@RestControllerAdvice`) catches exceptions across all controllers and formats standardized error JSON objects with accurate HTTP status codes.
