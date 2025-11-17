package mssu.in.restapi_app.service;

import mssu.in.restapi_app.dto.ExpenseStats;
import mssu.in.restapi_app.entity.Category;
import mssu.in.restapi_app.entity.Expense;
import mssu.in.restapi_app.exception.ResourceNotFoundException;
import mssu.in.restapi_app.repository.ExpenseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class ExpenseService {
    
    @Autowired
    private ExpenseRepository expenseRepository;
    
    public List<Expense> getAllExpenses() {
        return expenseRepository.findAllByOrderByDateDesc();
    }
    
    public Expense addExpense(Expense expense) {
        validateExpense(expense);
        return expenseRepository.save(expense);
    }
    
    public Expense updateExpense(Integer id, Expense expenseDetails) {
        Expense expense = expenseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Expense not found with id: " + id));
        
        validateExpense(expenseDetails);
        
        expense.setAmount(expenseDetails.getAmount());
        expense.setCategory(expenseDetails.getCategory());
        expense.setDate(expenseDetails.getDate());
        expense.setDescription(expenseDetails.getDescription());
        expense.setPaymentMethod(expenseDetails.getPaymentMethod());
        
        return expenseRepository.save(expense);
    }
    
    public void deleteExpense(Integer id) {
        Expense expense = expenseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Expense not found with id: " + id));
        expenseRepository.delete(expense);
    }
    
    public Expense getExpenseById(Integer id) {
        return expenseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Expense not found with id: " + id));
    }
    
    public List<Expense> getExpensesByCategory(Category category) {
        return expenseRepository.findByCategory(category);
    }
    
    public List<Expense> getExpensesByDateRange(LocalDate startDate, LocalDate endDate) {
        if (startDate.isAfter(endDate)) {
            throw new IllegalArgumentException("Start date cannot be after end date");
        }
        return expenseRepository.findByDateBetween(startDate, endDate);
    }
    
    public ExpenseStats getStatistics() {
        Double totalExpenses = expenseRepository.getTotalExpenses();
        if (totalExpenses == null) {
            totalExpenses = 0.0;
        }
        
        // Get category totals
        List<Object[]> categoryData = expenseRepository.getExpensesByCategory();
        Map<Category, Double> categoryTotals = new HashMap<>();
        for (Object[] row : categoryData) {
            Category category = (Category) row[0];
            Double amount = (Double) row[1];
            categoryTotals.put(category, amount);
        }
        
        // Get monthly totals for current year
        List<Expense> allExpenses = expenseRepository.findAll();
        Map<String, Double> monthlyTotals = new HashMap<>();
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM");
        
        for (Expense expense : allExpenses) {
            String monthKey = expense.getDate().format(formatter);
            monthlyTotals.put(monthKey, monthlyTotals.getOrDefault(monthKey, 0.0) + expense.getAmount());
        }
        
        return new ExpenseStats(totalExpenses, categoryTotals, monthlyTotals);
    }
    
    private void validateExpense(Expense expense) {
        if (expense.getAmount() == null || expense.getAmount() <= 0) {
            throw new IllegalArgumentException("Amount must be greater than zero");
        }
        
        if (expense.getCategory() == null) {
            throw new IllegalArgumentException("Category is required");
        }
        
        if (expense.getDate() == null) {
            throw new IllegalArgumentException("Date is required");
        }
        
        if (expense.getDate().isAfter(LocalDate.now())) {
            throw new IllegalArgumentException("Date cannot be in the future");
        }
        
        if (expense.getPaymentMethod() == null) {
            throw new IllegalArgumentException("Payment method is required");
        }
    }
}
