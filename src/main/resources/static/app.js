// API Base URL
const API_BASE_URL = 'http://localhost:9080/api/expenses';

// Category Icons Mapping
const categoryIcons = {
    'FOOD': '🍔',
    'TRANSPORT': '🚗',
    'ENTERTAINMENT': '🎬',
    'BILLS': '📄',
    'HEALTHCARE': '🏥',
    'SHOPPING': '🛍️',
    'TRAVEL': '✈️',
    'OTHER': '📦'
};

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    loadExpenses();
    loadStatistics();
    setupFormSubmit();
    setTodayDate();
});

// Set today's date as default
function setTodayDate() {
    const dateInput = document.getElementById('date');
    const today = new Date().toISOString().split('T')[0];
    dateInput.value = today;
    dateInput.max = today;
}

// Show/Hide Loading Overlay
function showLoading() {
    document.getElementById('loadingOverlay').style.display = 'flex';
}

function hideLoading() {
    document.getElementById('loadingOverlay').style.display = 'none';
}

// Fetch all expenses
async function loadExpenses() {
    try {
        showLoading();
        const response = await fetch(API_BASE_URL);
        if (!response.ok) throw new Error('Failed to fetch expenses');
        
        const expenses = await response.json();
        displayExpenses(expenses);
    } catch (error) {
        console.error('Error loading expenses:', error);
        showError('Failed to load expenses. Please try again.');
    } finally {
        hideLoading();
    }
}

// Display expenses in table
function displayExpenses(expenses) {
    const tbody = document.getElementById('expenseTableBody');
    tbody.innerHTML = '';
    
    if (expenses.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 40px;">No expenses found. Add your first expense!</td></tr>';
        return;
    }
    
    expenses.forEach(expense => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${formatDate(expense.date)}</td>
            <td><span class="category-badge">${categoryIcons[expense.category]} ${expense.category}</span></td>
            <td>${expense.description || '-'}</td>
            <td>${formatPaymentMethod(expense.paymentMethod)}</td>
            <td class="amount-cell">₹${expense.amount.toFixed(2)}</td>
            <td>
                <button class="btn btn-delete" onclick="deleteExpense(${expense.id})">Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Fetch and display statistics
async function loadStatistics() {
    try {
        const response = await fetch(`${API_BASE_URL}/stats`);
        if (!response.ok) throw new Error('Failed to fetch statistics');
        
        const stats = await response.json();
        displayStatistics(stats);
    } catch (error) {
        console.error('Error loading statistics:', error);
    }
}

// Display statistics
function displayStatistics(stats) {
    // Total expenses
    document.getElementById('totalExpenses').textContent = 
        `₹${(stats.totalExpenses || 0).toFixed(2)}`;
    
    // Total transactions (count categories)
    const totalTransactions = Object.values(stats.categoryTotals || {}).length;
    document.getElementById('totalTransactions').textContent = totalTransactions;
    
    // Top category
    const categoryTotals = stats.categoryTotals || {};
    let topCategory = '-';
    let maxAmount = 0;
    
    for (const [category, amount] of Object.entries(categoryTotals)) {
        if (amount > maxAmount) {
            maxAmount = amount;
            topCategory = category;
        }
    }
    
    document.getElementById('topCategory').textContent = 
        topCategory !== '-' ? `${categoryIcons[topCategory]} ${topCategory}` : '-';
    
    // Display category breakdown
    displayCategoryBreakdown(categoryTotals);
}

// Display category breakdown
function displayCategoryBreakdown(categoryTotals) {
    const container = document.getElementById('categoryBreakdown');
    container.innerHTML = '';
    
    if (Object.keys(categoryTotals).length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #718096;">No expenses yet</p>';
        return;
    }
    
    for (const [category, amount] of Object.entries(categoryTotals)) {
        const card = document.createElement('div');
        card.className = 'category-card';
        card.innerHTML = `
            <div class="category-icon">${categoryIcons[category]}</div>
            <div class="category-name">${category}</div>
            <div class="category-amount">₹${amount.toFixed(2)}</div>
        `;
        container.appendChild(card);
    }
}

// Setup form submit handler
function setupFormSubmit() {
    const form = document.getElementById('expenseForm');
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const formData = {
            amount: parseFloat(document.getElementById('amount').value),
            category: document.getElementById('category').value,
            date: document.getElementById('date').value,
            description: document.getElementById('description').value,
            paymentMethod: document.getElementById('paymentMethod').value
        };
        
        // Validation
        if (formData.amount <= 0) {
            showError('Amount must be greater than zero');
            return;
        }
        
        const selectedDate = new Date(formData.date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        if (selectedDate > today) {
            showError('Date cannot be in the future');
            return;
        }
        
        await addExpense(formData);
    });
}

// Add new expense
async function addExpense(expenseData) {
    try {
        showLoading();
        const response = await fetch(API_BASE_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(expenseData)
        });
        
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Failed to add expense');
        }
        
        showSuccess('Expense added successfully!');
        document.getElementById('expenseForm').reset();
        setTodayDate();
        
        // Reload data
        await loadExpenses();
        await loadStatistics();
    } catch (error) {
        console.error('Error adding expense:', error);
        showError(error.message);
    } finally {
        hideLoading();
    }
}

// Delete expense
async function deleteExpense(id) {
    if (!confirm('Are you sure you want to delete this expense?')) {
        return;
    }
    
    try {
        showLoading();
        const response = await fetch(`${API_BASE_URL}/${id}`, {
            method: 'DELETE'
        });
        
        if (!response.ok) throw new Error('Failed to delete expense');
        
        showSuccess('Expense deleted successfully!');
        
        // Reload data
        await loadExpenses();
        await loadStatistics();
    } catch (error) {
        console.error('Error deleting expense:', error);
        showError('Failed to delete expense. Please try again.');
    } finally {
        hideLoading();
    }
}

// Apply filters
async function applyFilters() {
    const category = document.getElementById('filterCategory').value;
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;
    
    try {
        showLoading();
        let url = API_BASE_URL;
        
        if (category) {
            url = `${API_BASE_URL}/category/${category}`;
        } else if (startDate && endDate) {
            if (new Date(startDate) > new Date(endDate)) {
                showError('Start date cannot be after end date');
                hideLoading();
                return;
            }
            url = `${API_BASE_URL}/date-range?start=${startDate}&end=${endDate}`;
        } else if (startDate || endDate) {
            showError('Please provide both start and end dates');
            hideLoading();
            return;
        }
        
        const response = await fetch(url);
        if (!response.ok) throw new Error('Failed to fetch filtered expenses');
        
        const expenses = await response.json();
        displayExpenses(expenses);
    } catch (error) {
        console.error('Error applying filters:', error);
        showError('Failed to apply filters. Please try again.');
    } finally {
        hideLoading();
    }
}

// Clear filters
function clearFilters() {
    document.getElementById('filterCategory').value = '';
    document.getElementById('startDate').value = '';
    document.getElementById('endDate').value = '';
    loadExpenses();
}

// Utility functions
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
    });
}

function formatPaymentMethod(method) {
    return method.replace(/_/g, ' ').toLowerCase()
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}

function showError(message) {
    alert('❌ ' + message);
}

function showSuccess(message) {
    alert('✅ ' + message);
}
