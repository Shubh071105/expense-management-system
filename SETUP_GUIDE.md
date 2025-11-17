# 🚀 Quick Setup Guide

## Step-by-Step Instructions

### 1. Setup Database (5 minutes)

Open MySQL command line or MySQL Workbench and run:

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

Or simply run:
```bash
mysql -u root -p < database_schema.sql
```

### 2. Configure Database Credentials

Open `src/main/resources/application.properties` and update if needed:

```properties
spring.datasource.username=root
spring.datasource.password=your_password
```

### 3. Run the Application

```bash
mvn spring-boot:run
```

Or if using an IDE:
- Right-click on `RestapiAppApplication.java`
- Select "Run As" → "Spring Boot App"

### 4. Access the Application

Open your browser and go to:
```
http://localhost:9080
```

## ✅ Verification Checklist

- [ ] MySQL is running
- [ ] Database `expensedb` is created
- [ ] Table `expense` exists
- [ ] Application starts without errors
- [ ] Browser shows the expense management interface
- [ ] Can add a new expense
- [ ] Can view expenses in the table
- [ ] Statistics dashboard shows data

## 🎨 What You'll See

### Beautiful Gradient UI
- **Purple-Blue gradient** header
- **Orange-Pink gradient** buttons
- **Green-Teal gradient** accents
- Smooth animations and hover effects
- Responsive design for all devices

### Features Ready to Use
1. **Dashboard** - View total expenses and statistics
2. **Add Expense** - Beautiful form with validation
3. **Expense List** - Table with all your expenses
4. **Filters** - Filter by category or date range
5. **Category Breakdown** - Visual cards showing spending per category

## 🐛 Common Issues

### Issue: Port 9080 already in use
**Solution**: Change port in `application.properties`:
```properties
server.port=8080
```
Then update `app.js` line 2:
```javascript
const API_BASE_URL = 'http://localhost:8080/api/expenses';
```

### Issue: Database connection failed
**Solution**: 
1. Check MySQL is running
2. Verify credentials in `application.properties`
3. Ensure database `expensedb` exists

### Issue: Frontend not loading
**Solution**:
1. Clear browser cache (Ctrl+Shift+Delete)
2. Try incognito/private mode
3. Check browser console for errors (F12)

## 📱 Test the Application

1. **Add an expense**:
   - Amount: 500
   - Category: Food
   - Date: Today
   - Payment: UPI
   - Description: Lunch

2. **View statistics**: Dashboard should update automatically

3. **Filter expenses**: Try filtering by "Food" category

4. **Delete expense**: Click delete button on any expense

## 🎉 You're All Set!

Your expense management system is now running with:
- ✅ Modern gradient UI
- ✅ Full CRUD operations
- ✅ Real-time statistics
- ✅ Category filtering
- ✅ Date range filtering
- ✅ Responsive design

Enjoy tracking your expenses! 💰
