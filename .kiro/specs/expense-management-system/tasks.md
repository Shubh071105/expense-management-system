# Implementation Plan

- [x] 1. Clean up old product management files


  - Remove Product.java, ProductType.java, ProductRepository.java, ProductService.java, ProductController.java
  - Remove README_PRODUCT_MANAGEMENT.md
  - _Requirements: 10.1, 10.2, 10.3, 10.4_







- [x] 2. Create expense entity and enums


  - [ ] 2.1 Create Category enum with all expense categories
    - Define enum with values: FOOD, TRANSPORT, ENTERTAINMENT, BILLS, HEALTHCARE, SHOPPING, TRAVEL, OTHER
    - _Requirements: 1.2_
  - [x] 2.2 Create PaymentMethod enum




    - Define enum with values: CASH, CREDIT_CARD, DEBIT_CARD, UPI, NET_BANKING
    - _Requirements: 1.1_
  - [ ] 2.3 Create Expense entity class
    - Add JPA annotations (@Entity, @Table, @Id, @GeneratedValue)
    - Define fields: id, amount, category, date, description, paymentMethod




    - Add validation annotations (@Column nullable, length constraints)
    - Generate getters, setters, constructors


    - _Requirements: 1.1, 1.4, 2.3_

- [ ] 3. Create repository layer
  - [ ] 3.1 Create ExpenseRepository interface extending JpaRepository
    - Add method: findAllByOrderByDateDesc()
    - Add method: findByCategory(Category category)
    - Add method: findByDateBetween(LocalDate startDate, LocalDate endDate)



    - Add custom query: getTotalExpenses() using @Query
    - Add custom query: getExpensesByCategory() using @Query
    - _Requirements: 2.1, 2.2, 5.2, 6.2, 7.2, 7.3_



- [ ] 4. Create service layer with business logic
  - [ ] 4.1 Create ExpenseStats DTO class
    - Define fields: totalExpenses, categoryTotals (Map), monthlyTotals (Map)
    - Add getters and setters
    - _Requirements: 7.2, 7.3, 7.4_
  - [ ] 4.2 Create ExpenseService class
    - Implement getAllExpenses() method calling repository
    - Implement addExpense() with validation (amount > 0, date not future, valid category)
    - Implement updateExpense() with validation and existence check
    - Implement deleteExpense() with existence check
    - Implement getExpensesByCategory() method
    - Implement getExpensesByDateRange() with date validation
    - Implement getStatistics() method calculating totals and groupings
    - _Requirements: 1.1, 1.2, 1.3, 2.1, 3.1, 3.3, 4.1, 5.2, 6.2, 6.3, 7.2, 7.3, 7.4, 7.5_

- [ ] 5. Create controller layer with REST endpoints
  - [ ] 5.1 Create GlobalExceptionHandler for error handling
    - Handle IllegalArgumentException returning 400
    - Handle EntityNotFoundException returning 404
    - Handle generic Exception returning 500
    - Create ErrorResponse DTO with message and timestamp
    - _Requirements: 1.5, 3.2, 4.2, 5.3, 6.3_
  - [ ] 5.2 Create ExpenseController class
    - Add @RestController and @RequestMapping("/api/expenses")
    - Implement GET /api/expenses endpoint returning all expenses
    - Implement POST /api/expenses endpoint creating new expense
    - Implement GET /api/expenses/{id} endpoint returning single expense
    - Implement PUT /api/expenses/{id} endpoint updating expense
    - Implement DELETE /api/expenses/{id} endpoint deleting expense
    - Implement GET /api/expenses/category/{category} endpoint for filtering
    - Implement GET /api/expenses/date-range endpoint with query params
    - Implement GET /api/expenses/stats endpoint returning statistics
    - _Requirements: 1.5, 2.1, 2.4, 3.2, 3.4, 4.1, 4.3, 5.1, 5.2, 5.4, 6.1, 6.4, 7.1_

- [x] 6. Update database configuration


  - [x] 6.1 Update application.properties


    - Change database name from productdb to expensedb
    - Update spring.application.name to expense-management-system
    - Ensure JPA settings are correct (ddl-auto=update, show-sql=true)
    - _Requirements: 10.5_
  - [x] 6.2 Create new database_schema.sql


    - Write CREATE DATABASE statement for expensedb
    - Write CREATE TABLE statement for expense table with all constraints
    - Add sample INSERT statements for testing (5-10 diverse expenses)
    - _Requirements: 1.4, 2.3_

- [x] 7. Update Maven configuration


  - [x] 7.1 Update pom.xml


    - Change artifactId to expense-management-system
    - Update description to "Expense Management System with Spring Boot"
    - Verify all dependencies are present (web, jpa, mysql, devtools)
    - _Requirements: 10.1_





- [ ] 8. Create frontend HTML structure
  - [ ] 8.1 Create index.html in src/main/resources/static
    - Add HTML5 doctype and semantic structure
    - Create header section with gradient background and title
    - Create statistics dashboard section with cards for totals
    - Create add expense form with all fields (amount, category, date, description, payment method)
    - Create expense list section with table/cards for displaying expenses

    - Create filter controls section (category dropdown, date range inputs)
    - Add script tag linking to app.js
    - Add link tag for styles.css
    - _Requirements: 8.1, 8.3, 9.1, 9.2, 9.4_

- [x] 9. Create frontend CSS styling with gradients

  - [x] 9.1 Create styles.css in src/main/resources/static


    - Define CSS variables for gradient colors (purple-blue, orange-pink, green-teal)
    - Style body with neutral background color (#f5f7fa)
    - Create gradient header styles with linear-gradient
    - Style statistics cards with box shadows and hover effects
    - Style form inputs with focus states and borders
    - Style buttons with gradient backgrounds and hover transitions
    - Style expense table/cards with alternating rows and hover effects
    - Add responsive media queries for mobile (max-width: 768px)
    - Style filter controls with modern select and input styling
    - Add smooth transitions (0.3s) for all interactive elements
    - _Requirements: 8.2, 8.5, 9.3_





- [ ] 10. Create frontend JavaScript for API integration
  - [ ] 10.1 Create app.js in src/main/resources/static
    - Define API base URL constant
    - Create fetchExpenses() function calling GET /api/expenses
    - Create displayExpenses() function rendering expense list in DOM
    - Create addExpense() function calling POST /api/expenses with form data
    - Create updateExpense() function calling PUT /api/expenses/{id}
    - Create deleteExpense() function calling DELETE /api/expenses/{id}
    - Create fetchStatistics() function calling GET /api/expenses/stats
    - Create displayStatistics() function updating dashboard cards
    - Create filterByCategory() function calling category endpoint
    - Create filterByDateRange() function calling date-range endpoint
    - Add form validation before API calls (amount > 0, required fields)
    - Add event listeners for form submit, delete buttons, filter controls





    - Add error handling with user-friendly messages
    - Add loading states during API calls
    - Call fetchExpenses() and fetchStatistics() on page load
    - _Requirements: 8.3, 9.5, 2.1, 1.1, 3.1, 4.1, 5.1, 6.1, 7.1_

- [ ] 11. Create comprehensive README documentation
  - [ ] 11.1 Create README.md
    - Write overview section describing the expense management system
    - Document all API endpoints with request/response examples
    - Add database setup instructions with SQL commands
    - Add application running instructions (Maven commands)
    - Document frontend features and usage
    - Add screenshots section placeholders
    - Include technology stack list
    - Add troubleshooting section
    - _Requirements: 1.1, 2.1, 3.1, 4.1, 5.1, 6.1, 7.1, 8.1_
