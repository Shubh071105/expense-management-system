package mssu.in.restapi_app.dto;

import mssu.in.restapi_app.entity.Category;
import java.util.Map;

public class ExpenseStats {
    
    private Double totalExpenses;
    private Map<Category, Double> categoryTotals;
    private Map<String, Double> monthlyTotals;
    
    public ExpenseStats() {
    }
    
    public ExpenseStats(Double totalExpenses, Map<Category, Double> categoryTotals, Map<String, Double> monthlyTotals) {
        this.totalExpenses = totalExpenses;
        this.categoryTotals = categoryTotals;
        this.monthlyTotals = monthlyTotals;
    }
    
    public Double getTotalExpenses() {
        return totalExpenses;
    }
    
    public void setTotalExpenses(Double totalExpenses) {
        this.totalExpenses = totalExpenses;
    }
    
    public Map<Category, Double> getCategoryTotals() {
        return categoryTotals;
    }
    
    public void setCategoryTotals(Map<Category, Double> categoryTotals) {
        this.categoryTotals = categoryTotals;
    }
    
    public Map<String, Double> getMonthlyTotals() {
        return monthlyTotals;
    }
    
    public void setMonthlyTotals(Map<String, Double> monthlyTotals) {
        this.monthlyTotals = monthlyTotals;
    }
}
