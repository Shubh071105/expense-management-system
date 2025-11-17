# Expense Management System - Design Document

## Overview

The Expense Management System is a full-stack web application built with Spring Boot backend and HTML5/CSS3 frontend. It transforms the existing product management system into a comprehensive expense tracking solution with modern gradient-based UI design.

### Technology Stack

**Backend:**
- Spring Boot 3.5.5
- Spring Data JPA
- MySQL Database
- Java 21
- Maven

**Frontend:**
- HTML5
- CSS3 (with gradients and modern styling)
- Vanilla JavaScript (for API interactions)
- Responsive design

## Architecture

### System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Frontend Layer                          │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │  Dashboard   │  │  Add Expense │  │ Expense List │     │
│  │   (HTML)     │  │    Form      │  │   (Table)    │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
│         │                  │                  │             │
│         └──────────────────┴──────────────────┘             │
│                           │                                 │
│                    JavaScript API Client                    │
└───────────────────────────┬─────────────────────────────────┘
                            │ HTTP/REST
┌───────────────────────────┴─────────────────────────────────┐
│                    Controller Layer                         │
│              (ExpenseController.java)                       │
│  ┌────────────────────────────────────────────────────┐    │
│  │ GET /expenses, POST /expenses, PUT /expenses/{id}  │    │
│  │ DELETE /expenses/{id}, GET /expenses/stats         │    │
│  └────────────────────────────────────────────────────┘    │
└───────────────────────────┬─────────────────────────────────┘
                            │
┌───────────────────────────┴─────────────────────────────────┐
│                     Service Layer                           │
│               (ExpenseService.java)                         │
│  ┌────────────────────────────────────────────────────┐    │
│  │ Business Logic, Validation, Statistics Calculation │    │
│  └────────────────────────────────────────────────────┘    │
└───────────────────────────┬─────────────────────────────────┘
                            │
┌───────────────────────────┴─────────────────────────────────┐
│                   Repository Layer                          │
│              (ExpenseRepository.java)                       │
│  ┌────────────────────────────────────────────────────┐    │
│  │  JPA Repository with Custom Query Methods          │    │
│  └────────────────────────────────────────────────────┘    │
└───────────────────────────┬─────────────────────────────────┘
                            │
┌───────────────────────────┴─────────────────────────────────┐
│                      Data Layer                             │
│                   MySQL Database                            │
│  ┌────────────────────────────────────────────────────┐    │
│  │              expense table                         │    │
│  └────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────┘
```

## Components and Interfaces

### Backend Components

#### 1. Entity Layer

**Expense.java**
```java
@Entity
@Table(name = "expense")
public class Expense {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    
    @Column(nullable = false)
    private Double amount;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Category category;
    
    @Column(nullable = false)
    private LocalDate date;
    
    @Column(length = 200)
    private String description;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private PaymentMethod paymentMethod;
    
    // Getters, setters, constructors
}
```

**Category.java (Enum)**
```java
public enum Category {
    FOOD,
    TRANSPORT,
    ENTERTAINMENT,
    BILLS,
    HEALTHCARE,
    SHOPPING,
    TRAVEL,
    OTHER
}
```

**PaymentMethod.java (Enum)**
```java
public enum PaymentMethod {
    CASH,
    CREDIT_CARD,
    DEBIT_CARD,
    UPI,
    NET_BANKING
}
```

#### 2. Repository Layer

**ExpenseRepository.java**
```java
@Repository
public interface ExpenseRepository extends JpaRepository<Expense, Integer> {
    List<Expense> findByCategory(Category category);
    List<Expense> findByDateBetween(LocalDate startDate, LocalDate endDate);
    List<Expense> findAllByOrderByDateDesc();
    
    @Query("SELECT SUM(e.amount) FROM Expense e")
    Double getTotalExpenses();
    
    @Query("SELECT e.category, SUM(e.amount) FROM Expense e GROUP BY e.category")
    List<Object[]> getExpensesByCategory();
}
```

#### 3. Service Layer

**ExpenseService.java**
- Business logic for CRUD operations
- Validation (amount > 0, date not in future, valid category)
- Statistics calculation (total, by category, monthly)
- Date range filtering

**ExpenseStats.java (DTO)**
```java
public class ExpenseStats {
    private Double totalExpenses;
    private Map<Category, Double> categoryTotals;
    private Map<String, Double> monthlyTotals;
    // Getters, setters
}
```

#### 4. Controller Layer

**ExpenseController.java**

REST Endpoints:
- `GET /api/expenses` - Get all expenses (ordered by date desc)
- `POST /api/expenses` - Create new expense
- `GET /api/expenses/{id}` - Get expense by ID
- `PUT /api/expenses/{id}` - Update expense
- `DELETE /api/expenses/{id}` - Delete expense
- `GET /api/expenses/category/{category}` - Filter by category
- `GET /api/expenses/date-range?start={start}&end={end}` - Filter by date range
- `GET /api/expenses/stats` - Get spending statistics

### Frontend Components

#### 1. Main Dashboard (index.html)

**Structure:**
- Header with gradient background
- Statistics cards (total spending, category breakdown)
- Add expense form
- Expense list/table
- Filter controls

**Key Features:**
- Responsive grid layout
- Gradient color schemes
- Interactive forms
- Dynamic content updates

#### 2. CSS Styling (styles.css)

**Design Elements:**
- Gradient backgrounds (linear and radial)
- Color palette:
  - Primary: Purple to Blue (#667eea → #764ba2)
  - Secondary: Orange to Pink (#f093fb → #f5576c)
  - Accent: Green to Teal (#11998e → #38ef7d)
- Card-based layout with shadows
- Smooth transitions and hover effects
- Responsive breakpoints

#### 3. JavaScript Client (app.js)

**Functionality:**
- Fetch API for REST calls
- DOM manipulation for dynamic updates
- Form validation
- Event handlers
- Statistics calculation and display

## Data Models

### Database Schema

**expense table:**
```sql
CREATE TABLE expense (
    id INT PRIMARY KEY AUTO_INCREMENT,
    amount DOUBLE NOT NULL CHECK (amount > 0),
    category VARCHAR(20) NOT NULL,
    date DATE NOT NULL,
    description VARCHAR(200),
    payment_method VARCHAR(20) NOT NULL,
    CONSTRAINT chk_category CHECK (category IN ('FOOD', 'TRANSPORT', 'ENTERTAINMENT', 'BILLS', 'HEALTHCARE', 'SHOPPING', 'TRAVEL', 'OTHER')),
    CONSTRAINT chk_payment CHECK (payment_method IN ('CASH', 'CREDIT_CARD', 'DEBIT_CARD', 'UPI', 'NET_BANKING'))
);
```

### API Request/Response Models

**Create/Update Expense Request:**
```json
{
  "amount": 1500.00,
  "category": "FOOD",
  "date": "2025-11-17",
  "description": "Dinner at restaurant",
  "paymentMethod": "CREDIT_CARD"
}
```

**Expense Response:**
```json
{
  "id": 1,
  "amount": 1500.00,
  "category": "FOOD",
  "date": "2025-11-17",
  "description": "Dinner at restaurant",
  "paymentMethod": "CREDIT_CARD"
}
```

**Statistics Response:**
```json
{
  "totalExpenses": 45000.00,
  "categoryTotals": {
    "FOOD": 15000.00,
    "TRANSPORT": 8000.00,
    "ENTERTAINMENT": 5000.00,
    "BILLS": 12000.00,
    "HEALTHCARE": 3000.00,
    "SHOPPING": 2000.00
  },
  "monthlyTotals": {
    "2025-01": 12000.00,
    "2025-02": 15000.00,
    "2025-03": 18000.00
  }
}
```

## Error Handling

### Backend Error Handling

**Validation Errors:**
- Amount <= 0: Return 400 with message "Amount must be greater than zero"
- Future date: Return 400 with message "Date cannot be in the future"
- Invalid category: Return 400 with message "Invalid category"
- Missing required fields: Return 400 with field-specific messages

**Not Found Errors:**
- Non-existent ID: Return 404 with message "Expense not found with id: {id}"

**Server Errors:**
- Database errors: Return 500 with generic message
- Log detailed error for debugging

**Exception Handler:**
```java
@ControllerAdvice
public class GlobalExceptionHandler {
    @ExceptionHandler(IllegalArgumentException.class)
    public ResponseEntity<ErrorResponse> handleValidationError(...)
    
    @ExceptionHandler(EntityNotFoundException.class)
    public ResponseEntity<ErrorResponse> handleNotFound(...)
    
    @ExceptionHandler(Exception.class)
    public ResponseEntity<ErrorResponse> handleGenericError(...)
}
```

### Frontend Error Handling

- Display user-friendly error messages
- Form validation before submission
- Network error handling with retry option
- Loading states during API calls

## Testing Strategy

### Backend Testing

**Unit Tests:**
- Service layer validation logic
- Statistics calculation methods
- Date range filtering logic

**Integration Tests:**
- Repository query methods
- Controller endpoints with MockMvc
- End-to-end API flows

**Test Coverage Focus:**
- CRUD operations
- Validation rules
- Edge cases (empty lists, invalid data)
- Date boundary conditions

### Frontend Testing

**Manual Testing:**
- Form submission and validation
- API integration
- Responsive design across devices
- Browser compatibility (Chrome, Firefox, Edge)

**Test Scenarios:**
- Add expense with all fields
- Edit existing expense
- Delete expense
- Filter by category
- Filter by date range
- View statistics
- Handle API errors gracefully

## Migration Strategy

### Files to Remove

**Old Product Management Files:**
- `src/main/java/.../Product.java`
- `src/main/java/.../ProductType.java`
- `src/main/java/.../ProductRepository.java`
- `src/main/java/.../ProductService.java`
- `src/main/java/.../ProductController.java`
- `README_PRODUCT_MANAGEMENT.md`

### Files to Create

**Backend:**
- `Expense.java`
- `Category.java`
- `PaymentMethod.java`
- `ExpenseRepository.java`
- `ExpenseService.java`
- `ExpenseController.java`
- `ExpenseStats.java`
- `GlobalExceptionHandler.java`

**Frontend:**
- `src/main/resources/static/index.html`
- `src/main/resources/static/styles.css`
- `src/main/resources/static/app.js`

**Database:**
- `database_schema.sql` (updated for expense table)

**Configuration:**
- Update `application.properties` (database name to expensedb)
- Update `pom.xml` (artifact name and description)

### Database Migration

1. Create new database: `expensedb`
2. Drop old database: `productdb` (optional)
3. Run new schema script
4. No data migration needed (fresh start)

## Configuration

### application.properties

```properties
spring.application.name=expense-management-system
server.port=9080

# Database Configuration
spring.datasource.url=jdbc:mysql://localhost:3306/expensedb
spring.datasource.username=root
spring.datasource.password=root
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

# JPA Configuration
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQLDialect

# Static Resources
spring.web.resources.static-locations=classpath:/static/
```

### CORS Configuration (if needed)

```java
@Configuration
public class WebConfig implements WebMvcConfigurer {
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOrigins("*")
                .allowedMethods("GET", "POST", "PUT", "DELETE");
    }
}
```

## UI Design Specifications

### Color Palette

**Primary Gradient:**
- Start: #667eea (Purple)
- End: #764ba2 (Deep Purple)

**Secondary Gradient:**
- Start: #f093fb (Pink)
- End: #f5576c (Coral)

**Accent Gradient:**
- Start: #11998e (Teal)
- End: #38ef7d (Green)

**Neutral Colors:**
- Background: #f5f7fa
- Card Background: #ffffff
- Text: #2d3748
- Border: #e2e8f0

### Typography

- Font Family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif
- Headings: Bold, 24-32px
- Body: Regular, 14-16px
- Small Text: 12-14px

### Layout

- Max Width: 1200px
- Padding: 20px
- Card Border Radius: 12px
- Box Shadow: 0 4px 6px rgba(0,0,0,0.1)
- Responsive Breakpoints: 768px, 1024px

### Interactive Elements

- Button Hover: Scale 1.05, brightness 110%
- Transition Duration: 0.3s
- Input Focus: Border color change, box shadow
- Card Hover: Lift effect with shadow increase
