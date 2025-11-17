# 💰 Expense Management System

A modern, full-stack expense tracking application built with Spring Boot backend and beautiful gradient-styled HTML5/CSS3 frontend.

## 🌟 Features

- **Track Expenses**: Add, view, update, and delete expense records
- **Categorization**: Organize expenses into 8 categories (Food, Transport, Entertainment, Bills, Healthcare, Shopping, Travel, Other)
- **Payment Methods**: Support for Cash, Credit Card, Debit Card, UPI, and Net Banking
- **Statistics Dashboard**: View total spending, transaction counts, and category breakdowns
- **Filtering**: Filter expenses by category or date range
- **Modern UI**: Beautiful gradient designs with purple-blue, orange-pink, and green-teal color schemes
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Real-time Updates**: Dynamic content updates without page refresh

## 🛠️ Technology Stack

### Backend
- **Spring Boot 3.5.5** - Java framework
- **Spring Data JPA** - Database operations
- **MySQL** - Database
- **Java 21** - Programming language
- **Maven** - Build tool

### Frontend
- **HTML5** - Structure
- **CSS3** - Styling with gradients
- **Vanilla JavaScript** - API integration and interactivity
- **Fetch API** - HTTP requests

## 📋 Prerequisites

Before running the application, ensure you have:

- Java 21 or higher
- Maven 3.6+
- MySQL 8.0+
- A modern web browser (Chrome, Firefox, Edge)

## 🚀 Getting Started

### 1. Database Setup

First, create the database and tables:

```bash
mysql -u root -p < database_schema.sql
```

Or manually execute:

```sql
CREATE DATABASE IF NOT EXISTS expensedb;
USE expensedb;

CREATE TABLE IF NOT EXISTS expense (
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

### 2. Configure Database Connection

Update `src/main/resources/application.properties` if needed:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/expensedb
spring.datasource.username=root
spring.datasource.password=root
```

### 3. Build and Run

```bash
# Build the project
mvn clean install

# Run the application
mvn spring-boot:run
```

The application will start on `http://localhost:9080`

### 4. Access the Application

Open your browser and navigate to:
- **Frontend**: http://localhost:9080
- **API Base URL**: http://localhost:9080/api/expenses

## 📡 API Endpoints

### Get All Expenses
```http
GET /api/expenses
```

**Response:**
```json
[
  {
    "id": 1,
    "amount": 1500.00,
    "category": "FOOD",
    "date": "2025-11-15",
    "description": "Dinner at restaurant",
    "paymentMethod": "CREDIT_CARD"
  }
]
```

### Create New Expense
```http
POST /api/expenses
Content-Type: application/json

{
  "amount": 1500.00,
  "category": "FOOD",
  "date": "2025-11-15",
  "description": "Dinner at restaurant",
  "paymentMethod": "CREDIT_CARD"
}
```

**Response:** `201 Created` with expense object

### Get Expense by ID
```http
GET /api/expenses/{id}
```

### Update Expense
```http
PUT /api/expenses/{id}
Content-Type: application/json

{
  "amount": 1600.00,
  "category": "FOOD",
  "date": "2025-11-15",
  "description": "Updated description",
  "paymentMethod": "CREDIT_CARD"
}
```

### Delete Expense
```http
DELETE /api/expenses/{id}
```

**Response:** `204 No Content`

### Filter by Category
```http
GET /api/expenses/category/{category}
```

Example: `GET /api/expenses/category/FOOD`

### Filter by Date Range
```http
GET /api/expenses/date-range?start=2025-11-01&end=2025-11-30
```

### Get Statistics
```http
GET /api/expenses/stats
```

**Response:**
```json
{
  "totalExpenses": 45000.00,
  "categoryTotals": {
    "FOOD": 15000.00,
    "TRANSPORT": 8000.00,
    "ENTERTAINMENT": 5000.00
  },
  "monthlyTotals": {
    "2025-11": 45000.00
  }
}
```

## 🎨 Frontend Features

### Dashboard
- **Total Expenses**: Displays sum of all expenses
- **Total Transactions**: Shows number of expense records
- **Top Category**: Highlights the category with highest spending

### Category Breakdown
- Visual cards showing spending per category
- Color-coded with gradient backgrounds
- Hover effects for better interactivity

### Add Expense Form
- Input fields for amount, category, date, description, and payment method
- Client-side validation
- Date picker with future date restriction

### Filter Controls
- Filter by category dropdown
- Date range filtering
- Clear filters option

### Expense Table
- Sortable columns
- Delete functionality
- Responsive design with horizontal scroll on mobile

## 🎨 Design Highlights

### Color Palette
- **Primary Gradient**: Purple to Blue (#667eea → #764ba2)
- **Secondary Gradient**: Orange to Pink (#f093fb → #f5576c)
- **Accent Gradient**: Green to Teal (#11998e → #38ef7d)

### UI Elements
- Smooth transitions (0.3s)
- Box shadows for depth
- Hover effects with scale transforms
- Responsive grid layouts
- Modern card-based design

## 📱 Responsive Design

The application is fully responsive with breakpoints at:
- **Desktop**: 1024px and above
- **Tablet**: 768px - 1023px
- **Mobile**: Below 768px

## 🔒 Validation Rules

### Backend Validation
- Amount must be greater than zero
- Category must be one of the predefined types
- Date cannot be in the future
- Payment method is required
- Description is optional (max 200 characters)

### Frontend Validation
- Form fields are validated before submission
- User-friendly error messages
- Date picker prevents future date selection

## 🐛 Error Handling

The application includes comprehensive error handling:

- **400 Bad Request**: Invalid input data
- **404 Not Found**: Expense not found
- **500 Internal Server Error**: Server-side errors

All errors return a JSON response:
```json
{
  "message": "Error description",
  "timestamp": "2025-11-17T10:30:00"
}
```

## 📂 Project Structure

```
expense-management-system/
├── src/
│   ├── main/
│   │   ├── java/mssu/in/restapi_app/
│   │   │   ├── controller/
│   │   │   │   └── ExpenseController.java
│   │   │   ├── dto/
│   │   │   │   ├── ExpenseStats.java
│   │   │   │   └── ErrorResponse.java
│   │   │   ├── entity/
│   │   │   │   ├── Expense.java
│   │   │   │   ├── Category.java
│   │   │   │   └── PaymentMethod.java
│   │   │   ├── exception/
│   │   │   │   ├── GlobalExceptionHandler.java
│   │   │   │   └── ResourceNotFoundException.java
│   │   │   ├── repository/
│   │   │   │   └── ExpenseRepository.java
│   │   │   ├── service/
│   │   │   │   └── ExpenseService.java
│   │   │   └── RestapiAppApplication.java
│   │   └── resources/
│   │       ├── static/
│   │       │   ├── index.html
│   │       │   ├── styles.css
│   │       │   └── app.js
│   │       └── application.properties
├── database_schema.sql
├── pom.xml
└── README.md
```

## 🧪 Testing the Application

### Using the Frontend
1. Open http://localhost:9080 in your browser
2. Add a new expense using the form
3. View expenses in the table
4. Try filtering by category or date range
5. Delete an expense
6. Check the statistics dashboard

### Using API Tools (Postman/cURL)

```bash
# Get all expenses
curl http://localhost:9080/api/expenses

# Add new expense
curl -X POST http://localhost:9080/api/expenses \
  -H "Content-Type: application/json" \
  -d '{
    "amount": 500,
    "category": "FOOD",
    "date": "2025-11-17",
    "description": "Lunch",
    "paymentMethod": "UPI"
  }'

# Get statistics
curl http://localhost:9080/api/expenses/stats
```

## 🔧 Troubleshooting

### Database Connection Issues
- Verify MySQL is running: `mysql -u root -p`
- Check database exists: `SHOW DATABASES;`
- Verify credentials in `application.properties`

### Port Already in Use
- Change port in `application.properties`: `server.port=8080`
- Update API_BASE_URL in `app.js` accordingly

### CORS Issues
- The controller includes `@CrossOrigin(origins = "*")`
- For production, specify allowed origins

### Frontend Not Loading
- Clear browser cache
- Check browser console for errors
- Verify static resources path in `application.properties`

## 📝 Sample Data

The `database_schema.sql` includes 10 sample expense records covering all categories and payment methods for testing purposes.

## 🚀 Future Enhancements

- User authentication and authorization
- Export expenses to CSV/PDF
- Budget setting and alerts
- Recurring expenses
- Multi-currency support
- Charts and graphs for visualization
- Mobile app (React Native/Flutter)

## 👨‍💻 Development

### Running in Development Mode
```bash
mvn spring-boot:run
```

### Building for Production
```bash
mvn clean package
java -jar target/expense-management-system-0.0.1-SNAPSHOT.jar
```

## 📄 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📧 Contact

For questions or support, please open an issue in the repository.

---

**Built with ❤️ using Spring Boot and Modern CSS**
