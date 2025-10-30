// Global Variables
let currentUser = {
    name: 'Muhafiz Khairi',
    email: 'muhafiz@example.com',
    avatar: 'https://via.placeholder.com/40'
};

let transactions = [
    {
        id: 1,
        date: '2024-01-15',
        category: 'food',
        description: 'Makan Siang',
        amount: -45000,
        type: 'expense'
    },
    {
        id: 2,
        date: '2024-01-14',
        category: 'income',
        description: 'Gaji Bulanan',
        amount: 5000000,
        type: 'income'
    },
    {
        id: 3,
        date: '2024-01-13',
        category: 'transport',
        description: 'Bensin',
        amount: -150000,
        type: 'expense'
    }
];

// In-memory filter state for transactions page
let transactionSearchQuery = '';
let transactionFilterCategory = '';
let transactionFilterDate = '';

// Load goals from localStorage if available, otherwise use defaults
let goals = (() => {
    try {
        const saved = localStorage.getItem('goals');
        if (saved) {
            const parsed = JSON.parse(saved);
            if (Array.isArray(parsed)) return parsed;
        }
    } catch (_) {}
    return [
        {
            id: 1,
            name: 'Liburan ke Bali',
            target: 5000000,
            current: 3000000,
            deadline: '2024-04-15'
        },
        {
            id: 2,
            name: 'Laptop Baru',
            target: 8000000,
            current: 2000000,
            deadline: '2024-07-15'
        }
    ];
})();

// Chart.js Configuration
Chart.defaults.font.family = 'Poppins';
Chart.defaults.color = '#6c757d';

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing app...');
    initializeApp();
    
    // Test navigation after a short delay
    setTimeout(() => {
        console.log('Testing navigation...');
        // Test if all content sections exist
        const sections = ['dashboardContent', 'transactionsContent', 'reportsContent', 'goalsContent', 'profileContent', 'settingsContent'];
        sections.forEach(section => {
            const element = document.getElementById(section);
            console.log(`${section}:`, element ? 'Found' : 'Not found');
        });
    }, 1000);
});

function initializeApp() {
    // Check if user is logged in
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    
    if (isLoggedIn === 'true') {
        showPage('dashboard');
    } else {
        showPage('login');
    }
    
    // Initialize charts
    initializeCharts();
    
    // Setup event listeners
    setupEventListeners();

    // Ensure goals grid is rendered (replaces static HTML if any)
    updateGoalsGrid();

    // Ensure transactions table is rendered from state (replace static rows)
    applyTransactionFilters();
}

function setupEventListeners() {
    // Login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // Register form
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
    
    // Add transaction form
    const addTransactionForm = document.getElementById('addTransactionForm');
    if (addTransactionForm) {
        addTransactionForm.addEventListener('submit', handleAddTransaction);
    }
    
    // Add goal form
    const addGoalForm = document.getElementById('addGoalForm');
    if (addGoalForm) {
        addGoalForm.addEventListener('submit', handleAddGoal);
    }
    
    // Dark mode toggle
    const darkModeToggle = document.getElementById('darkMode');
    if (darkModeToggle) {
        darkModeToggle.addEventListener('change', toggleDarkMode);
    }
    
    // Load dark mode preference
    const darkMode = localStorage.getItem('darkMode') === 'true';
    if (darkMode) {
        document.body.classList.add('dark-mode');
        darkModeToggle.checked = true;
    }
}

// Page Navigation
function showPage(pageName) {
    console.log('Navigating to:', pageName); // Debug log
    
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));
    
    // Show dashboard page for all main sections
    if (['dashboard', 'transactions', 'reports', 'goals', 'profile', 'settings'].includes(pageName)) {
        const dashboardPage = document.getElementById('dashboardPage');
        if (dashboardPage) {
            dashboardPage.classList.add('active');
            console.log('Dashboard page shown'); // Debug log
        }
    } else {
        // Show specific page for login/register
        const targetPage = document.getElementById(pageName + 'Page');
        if (targetPage) {
            targetPage.classList.add('active');
            console.log('Page shown:', pageName + 'Page'); // Debug log
        } else {
            console.error('Page not found:', pageName + 'Page'); // Debug log
        }
    }
    
    // Update page title
    const pageTitle = document.getElementById('pageTitle');
    if (pageTitle) {
        const titles = {
            'login': 'Masuk',
            'register': 'Daftar',
            'dashboard': 'Dashboard',
            'transactions': 'Transaksi',
            'reports': 'Laporan',
            'goals': 'Tujuan Keuangan',
            'profile': 'Profil',
            'settings': 'Pengaturan'
        };
        pageTitle.textContent = titles[pageName] || pageName;
    }
    
    // Update active nav link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => link.classList.remove('active'));
    
    const activeLink = document.querySelector(`[onclick="showPage('${pageName}')"]`);
    if (activeLink) {
        activeLink.classList.add('active');
    }
    
    // Show/hide content sections
    const contentSections = document.querySelectorAll('.page-content');
    contentSections.forEach(section => section.classList.remove('active'));
    
    const targetContent = document.getElementById(pageName + 'Content');
    if (targetContent) {
        targetContent.classList.add('active');
        console.log('Content shown:', pageName + 'Content'); // Debug log
        
        // Trigger chart animations when reports page is opened
        if (pageName === 'reports') {
            setTimeout(() => {
                animateCharts();
            }, 300);
        }
        
        // Trigger dashboard animations when dashboard page is opened
        if (pageName === 'dashboard') {
            setTimeout(() => {
                animateDashboardCharts();
            }, 300);
        }

        // Ensure goals grid is rendered when navigating to goals
        if (pageName === 'goals') {
            updateGoalsGrid();
        }

        // Ensure transactions table is rendered when navigating to transactions
        if (pageName === 'transactions') {
            applyTransactionFilters();
        }
    } else {
        console.error('Content not found:', pageName + 'Content'); // Debug log
    }
    
    // Close mobile menu if open
    const sidebar = document.querySelector('.sidebar');
    if (sidebar && window.innerWidth <= 768) {
        sidebar.classList.remove('active');
    }
}

// Authentication Functions
function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    // Simple validation
    if (email && password) {
        // Simulate login
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userEmail', email);
        
        showPage('dashboard');
        showNotification('Berhasil masuk!', 'success');
    } else {
        showNotification('Email dan kata sandi harus diisi!', 'error');
    }
}

function handleRegister(e) {
    e.preventDefault();
    
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    if (password !== confirmPassword) {
        showNotification('Kata sandi tidak cocok!', 'error');
        return;
    }
    
    if (name && email && password) {
        // Simulate registration
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userEmail', email);
        localStorage.setItem('userName', name);
        
        showPage('dashboard');
        showNotification('Akun berhasil dibuat!', 'success');
    } else {
        showNotification('Semua field harus diisi!', 'error');
    }
}

function logout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');
    
    showPage('login');
    showNotification('Berhasil keluar!', 'success');
}

// Navigation Functions
function showLogin() {
    showPage('login');
}

function showRegister() {
    showPage('register');
}

function showForgotPassword() {
    showNotification('Fitur lupa kata sandi akan segera tersedia!', 'info');
}

// Transaction Functions
function handleAddTransaction(e) {
    e.preventDefault();
    
    const date = document.getElementById('transactionDate').value;
    const category = document.getElementById('transactionCategory').value;
    const amount = parseFloat(document.getElementById('transactionAmount').value);
    const note = document.getElementById('transactionNote').value;
    
    if (!date || !category || !amount) {
        showNotification('Tanggal, kategori, dan jumlah harus diisi!', 'error');
        return;
    }
    
    const normalizedAmount = category === 'income' ? Math.abs(amount) : -Math.abs(amount);
    const newTransaction = {
        id: transactions.length + 1,
        date: date,
        category: category,
        description: note || 'Transaksi',
        amount: normalizedAmount,
        type: normalizedAmount > 0 ? 'income' : 'expense'
    };
    
    transactions.unshift(newTransaction);
    closeModal('addTransactionModal');
    applyTransactionFilters();
    updateDashboard();
    showNotification('Transaksi berhasil ditambahkan!', 'success');
}

function editTransaction(id) {
    const transaction = transactions.find(t => t.id === id);
    if (transaction) {
        // Pre-fill form with transaction data
        document.getElementById('transactionDate').value = transaction.date;
        document.getElementById('transactionCategory').value = transaction.category;
        document.getElementById('transactionAmount').value = Math.abs(transaction.amount);
        document.getElementById('transactionNote').value = transaction.description;
        
        openAddTransactionModal();
        showNotification('Edit transaksi (fitur akan segera tersedia)', 'info');
    }
}

function deleteTransaction(id) {
    if (confirm('Apakah Anda yakin ingin menghapus transaksi ini?')) {
        transactions = transactions.filter(t => t.id !== id);
        applyTransactionFilters();
        updateDashboard();
        showNotification('Transaksi berhasil dihapus!', 'success');
    }
}

function updateTransactionsTable(list) {
    const tbody = document.querySelector('.transactions-table tbody');
    if (!tbody) return;
    
    const data = Array.isArray(list) ? list : transactions;
    
    tbody.innerHTML = '';
    
    data.forEach(transaction => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${formatDate(transaction.date)}</td>
            <td><span class="category-tag ${transaction.category}">${getCategoryName(transaction.category)}</span></td>
            <td>${transaction.description}</td>
            <td class="amount ${transaction.type}">${formatCurrency(transaction.amount)}</td>
            <td>
                <button class="btn-icon" onclick="editTransaction(${transaction.id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn-icon delete" onclick="deleteTransaction(${transaction.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Goal Functions
function handleAddGoal(e) {
    e.preventDefault();
    
    const name = document.getElementById('goalName').value;
    const target = parseFloat(document.getElementById('goalTarget').value);
    const deadline = document.getElementById('goalDeadline').value;
    
    if (!name || !target || !deadline) {
        showNotification('Semua field harus diisi!', 'error');
        return;
    }
    
    const newGoal = {
        id: goals.length + 1,
        name: name,
        target: target,
        current: 0,
        deadline: deadline
    };
    
    goals.push(newGoal);
    try { localStorage.setItem('goals', JSON.stringify(goals)); } catch (_) {}
    closeModal('addGoalModal');
    updateGoalsGrid();
    showNotification('Tujuan keuangan berhasil ditambahkan!', 'success');
}

function updateGoalsGrid() {
    const goalsGrid = document.querySelector('.goals-grid');
    if (!goalsGrid) return;
    
    goalsGrid.innerHTML = '';
    
    goals.forEach(goal => {
        const progress = (goal.current / goal.target) * 100;
        const daysLeft = Math.ceil((new Date(goal.deadline) - new Date()) / (1000 * 60 * 60 * 24));
        
        const goalCard = document.createElement('div');
        goalCard.className = 'goal-card';
        goalCard.innerHTML = `
            <div class="goal-header">
                <h3>${goal.name}</h3>
                <span class="goal-target">${formatCurrency(goal.target)}</span>
            </div>
            <div class="goal-progress">
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${progress}%"></div>
                </div>
                <div class="progress-info">
                    <span>${formatCurrency(goal.current)} terkumpul</span>
                    <span>${Math.round(progress)}%</span>
                </div>
            </div>
            <div class="goal-time">
                <i class="fas fa-calendar"></i>
                <span>Sisa ${daysLeft} hari</span>
            </div>
            <div class="goal-actions" style="margin-top: 12px; display: flex; gap: 8px; justify-content: flex-end;">
                <button class="btn-icon delete" title="Hapus Tujuan" onclick="deleteGoal(${goal.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
        goalsGrid.appendChild(goalCard);
    });
}

function deleteGoal(goalId) {
    if (!confirm('Hapus tujuan ini? Tindakan ini tidak dapat dibatalkan.')) return;
    goals = goals.filter(g => g.id !== goalId);
    try { localStorage.setItem('goals', JSON.stringify(goals)); } catch (_) {}
    updateGoalsGrid();
    showNotification('Tujuan keuangan berhasil dihapus!', 'success');
}

// Chart Functions
function initializeCharts() {
    initializeCashFlowChart();
    initializeExpenseChart();
    initializeTrendChart();
}

// Function to animate charts when reports page is opened
function animateCharts() {
    console.log('Animating charts...');
    
    // Destroy existing charts to recreate them with animation
    const expenseChartElement = document.getElementById('expenseChart');
    const trendChartElement = document.getElementById('trendChart');
    
    if (expenseChartElement) {
        // Destroy existing chart if it exists
        if (window.expenseChartInstance) {
            window.expenseChartInstance.destroy();
        }
        // Recreate with animation
        setTimeout(() => {
            initializeExpenseChart();
        }, 100);
    }
    
    if (trendChartElement) {
        // Destroy existing chart if it exists
        if (window.trendChartInstance) {
            window.trendChartInstance.destroy();
        }
        // Recreate with animation
        setTimeout(() => {
            initializeTrendChart();
        }, 200);
    }
}

// Function to animate dashboard charts
function animateDashboardCharts() {
    console.log('Animating dashboard charts...');
    
    // Destroy existing cash flow chart to recreate with animation
    const cashFlowChartElement = document.getElementById('cashFlowChart');
    
    if (cashFlowChartElement) {
        // Destroy existing chart if it exists
        if (window.cashFlowChartInstance) {
            window.cashFlowChartInstance.destroy();
        }
        // Recreate with animation
        setTimeout(() => {
            initializeCashFlowChart();
        }, 100);
    }
}

function initializeCashFlowChart() {
    const ctx = document.getElementById('cashFlowChart');
    if (!ctx) return;
    
    window.cashFlowChartInstance = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun'],
            datasets: [{
                label: 'Pemasukan',
                data: [12000000, 15000000, 13000000, 16000000, 14000000, 15000000],
                borderColor: '#28a745',
                backgroundColor: 'rgba(40, 167, 69, 0.1)',
                tension: 0.4,
                fill: false,
                pointBackgroundColor: '#28a745',
                pointBorderColor: '#28a745',
                pointRadius: 6,
                pointHoverRadius: 8
            }, {
                label: 'Pengeluaran',
                data: [8000000, 8500000, 9000000, 7500000, 8200000, 8500000],
                borderColor: '#dc3545',
                backgroundColor: 'rgba(220, 53, 69, 0.1)',
                tension: 0.4,
                fill: false,
                pointBackgroundColor: '#dc3545',
                pointBorderColor: '#dc3545',
                pointRadius: 6,
                pointHoverRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            animation: {
                duration: 3000,
                easing: 'easeInOutQuart',
                delay: (context) => {
                    let delay = 0;
                    if (context.type === 'data' && context.mode === 'default') {
                        delay = context.dataIndex * 200;
                    }
                    return delay;
                }
            },
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        usePointStyle: true,
                        padding: 20,
                        font: {
                            size: 12,
                            family: 'Poppins'
                        }
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: 'white',
                    bodyColor: 'white',
                    borderColor: '#667eea',
                    borderWidth: 1,
                    cornerRadius: 8,
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': Rp ' + (context.parsed.y / 1000000).toFixed(1) + ' jt';
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        font: {
                            family: 'Poppins',
                            size: 11
                        }
                    }
                },
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)',
                        drawBorder: false
                    },
                    ticks: {
                        font: {
                            family: 'Poppins',
                            size: 11
                        },
                        callback: function(value) {
                            return 'Rp ' + (value / 1000000).toFixed(0) + ' jt';
                        }
                    }
                }
            },
            interaction: {
                intersect: false,
                mode: 'index'
            }
        }
    });
}

function initializeExpenseChart() {
    const ctx = document.getElementById('expenseChart');
    if (!ctx) return;
    
    window.expenseChartInstance = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: ['Makanan', 'Transportasi', 'Belanja', 'Hiburan', 'Lainnya'],
            datasets: [{
                data: [30, 25, 20, 15, 10],
                backgroundColor: [
                    '#fd7e14',
                    '#007bff',
                    '#6f42c1',
                    '#20c997',
                    '#6c757d'
                ],
                borderWidth: 0,
                hoverOffset: 10
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            animation: {
                animateRotate: true,
                animateScale: false,
                duration: 2500,
                easing: 'easeInOutQuart'
            },
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        usePointStyle: true,
                        padding: 20,
                        font: {
                            size: 12,
                            family: 'Poppins'
                        }
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: 'white',
                    bodyColor: 'white',
                    borderColor: '#667eea',
                    borderWidth: 1,
                    cornerRadius: 8,
                    displayColors: true,
                    callbacks: {
                        label: function(context) {
                            return context.label + ': ' + context.parsed + '%';
                        }
                    }
                }
            },
            elements: {
                arc: {
                    borderWidth: 0
                }
            }
        }
    });
}

function initializeTrendChart() {
    const ctx = document.getElementById('trendChart');
    if (!ctx) return;
    
    window.trendChartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun'],
            datasets: [{
                label: 'Pemasukan',
                data: [12000000, 15000000, 13000000, 16000000, 14000000, 15000000],
                backgroundColor: '#28a745',
                borderColor: '#1e7e34',
                borderWidth: 2,
                borderRadius: 8,
                borderSkipped: false,
            }, {
                label: 'Pengeluaran',
                data: [8000000, 8500000, 9000000, 7500000, 8200000, 8500000],
                backgroundColor: '#dc3545',
                borderColor: '#c82333',
                borderWidth: 2,
                borderRadius: 8,
                borderSkipped: false,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            animation: {
                duration: 2000,
                easing: 'easeOutQuart',
                delay: (context) => {
                    let delay = 0;
                    if (context.type === 'data' && context.mode === 'default') {
                        delay = context.dataIndex * 150 + context.datasetIndex * 100;
                    }
                    return delay;
                }
            },
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        usePointStyle: true,
                        padding: 20,
                        font: {
                            size: 12,
                            family: 'Poppins'
                        }
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: 'white',
                    bodyColor: 'white',
                    borderColor: '#667eea',
                    borderWidth: 1,
                    cornerRadius: 8,
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': Rp ' + (context.parsed.y / 1000000).toFixed(1) + ' jt';
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        font: {
                            family: 'Poppins',
                            size: 11
                        }
                    }
                },
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)',
                        drawBorder: false
                    },
                    ticks: {
                        font: {
                            family: 'Poppins',
                            size: 11
                        },
                        callback: function(value) {
                            return 'Rp ' + (value / 1000000).toFixed(0) + ' jt';
                        }
                    }
                }
            },
            interaction: {
                intersect: false,
                mode: 'index'
            }
        }
    });
}

// Dashboard Functions
function updateDashboard() {
    const totalIncome = transactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);
    
    const totalExpense = Math.abs(transactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0));
    
    const balance = totalIncome - totalExpense;
    
    // Update summary cards
    const incomeCard = document.querySelector('.card-icon.income').parentElement;
    const expenseCard = document.querySelector('.card-icon.expense').parentElement;
    const balanceCard = document.querySelector('.card-icon.balance').parentElement;
    
    if (incomeCard) {
        incomeCard.querySelector('.amount').textContent = formatCurrency(totalIncome);
    }
    if (expenseCard) {
        expenseCard.querySelector('.amount').textContent = formatCurrency(totalExpense);
    }
    if (balanceCard) {
        balanceCard.querySelector('.amount').textContent = formatCurrency(balance);
    }
    
    // Update recent transactions
    updateRecentTransactions();
}

function updateRecentTransactions() {
    const transactionsList = document.querySelector('.transactions-list');
    if (!transactionsList) return;
    
    transactionsList.innerHTML = '';
    
    const recentTransactions = transactions.slice(0, 3);
    
    recentTransactions.forEach(transaction => {
        const item = document.createElement('div');
        item.className = 'transaction-item';
        
        const iconClass = getCategoryIcon(transaction.category);
        const amountClass = transaction.type;
        
        item.innerHTML = `
            <div class="transaction-icon ${transaction.category}">
                <i class="fas fa-${iconClass}"></i>
            </div>
            <div class="transaction-details">
                <h4>${transaction.description}</h4>
                <p>${formatDate(transaction.date)}</p>
            </div>
            <div class="transaction-amount ${amountClass}">
                ${formatCurrency(transaction.amount)}
            </div>
        `;
        
        transactionsList.appendChild(item);
    });
}

// Modal Functions
function openAddTransactionModal() {
    document.getElementById('addTransactionModal').classList.add('active');
    document.getElementById('transactionDate').value = new Date().toISOString().split('T')[0];
}

function openAddGoalModal() {
    document.getElementById('addGoalModal').classList.add('active');
}

function openChangePasswordModal() {
    showNotification('Fitur ubah kata sandi akan segera tersedia!', 'info');
}

function changeProfilePhoto() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    
    input.onchange = function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                // Update all profile images
                const profileImages = document.querySelectorAll('.profile-img, .profile-avatar img');
                profileImages.forEach(img => {
                    img.src = e.target.result;
                });
                showNotification('Foto profil berhasil diubah!', 'success');
            };
            reader.readAsDataURL(file);
        }
    };
    
    input.click();
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
    
    // Reset form
    const form = document.querySelector(`#${modalId} form`);
    if (form) {
        form.reset();
    }
}

// Print Functions
function printReport() {
    document.getElementById('printPreviewModal').classList.add('active');
}

// Settings Functions
function toggleDarkMode() {
    const darkModeToggle = document.getElementById('darkMode');
    const isDarkMode = darkModeToggle.checked;
    
    if (isDarkMode) {
        document.body.classList.add('dark-mode');
        localStorage.setItem('darkMode', 'true');
    } else {
        document.body.classList.remove('dark-mode');
        localStorage.setItem('darkMode', 'false');
    }
}

// Utility Functions
function formatCurrency(amount) {
    const formatted = Math.abs(amount).toLocaleString('id-ID');
    return amount >= 0 ? `+Rp ${formatted}` : `-Rp ${formatted}`;
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });
}

function getCategoryName(category) {
    const names = {
        'food': 'Makanan',
        'transport': 'Transportasi',
        'shopping': 'Belanja',
        'income': 'Pemasukan',
        'entertainment': 'Hiburan'
    };
    return names[category] || category;
}

function getCategoryIcon(category) {
    const icons = {
        'food': 'utensils',
        'transport': 'car',
        'shopping': 'shopping-bag',
        'income': 'briefcase',
        'entertainment': 'gamepad'
    };
    return icons[category] || 'receipt';
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${getNotificationIcon(type)}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${getNotificationColor(type)};
        color: white;
        padding: 16px 20px;
        border-radius: 12px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
        z-index: 3000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

function getNotificationIcon(type) {
    const icons = {
        'success': 'check-circle',
        'error': 'exclamation-circle',
        'warning': 'exclamation-triangle',
        'info': 'info-circle'
    };
    return icons[type] || 'info-circle';
}

function getNotificationColor(type) {
    const colors = {
        'success': '#28a745',
        'error': '#dc3545',
        'warning': '#ffc107',
        'info': '#17a2b8'
    };
    return colors[type] || '#17a2b8';
}

// Search and Filter Functions
function applyTransactionFilters() {
    let result = [...transactions];
    // Category
    if (transactionFilterCategory) {
        result = result.filter(t => String(t.category).toLowerCase() === String(transactionFilterCategory).toLowerCase());
    }
    // Date (YYYY-MM-DD)
    if (transactionFilterDate) {
        result = result.filter(t => t.date === transactionFilterDate);
    }
    // Search query
    if (transactionSearchQuery) {
        const q = transactionSearchQuery.toLowerCase();
        result = result.filter(t =>
            String(t.description || '').toLowerCase().includes(q) ||
            String(t.category || '').toLowerCase().includes(q)
        );
    }
    updateTransactionsTable(result);
}

function searchTransactions(query) {
    transactionSearchQuery = query || '';
    applyTransactionFilters();
}

function filterTransactionsByCategory(category) {
    // empty string means all
    transactionFilterCategory = category || '';
    applyTransactionFilters();
}

function filterTransactionsByDate(date) {
    transactionFilterDate = date || '';
    applyTransactionFilters();
}

// Initialize search functionality
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.querySelector('.search-box input');
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            searchTransactions(e.target.value);
        });
    }
    
    const categoryFilter = document.querySelector('.filter-select');
    if (categoryFilter) {
        categoryFilter.addEventListener('change', function(e) {
            filterTransactionsByCategory(e.target.value);
        });
    }
    
    const dateFilter = document.querySelector('.filter-date');
    if (dateFilter) {
        dateFilter.addEventListener('change', function(e) {
            filterTransactionsByDate(e.target.value);
        });
    }
});

// Mobile Menu Toggle
function toggleMobileMenu() {
    const sidebar = document.querySelector('.sidebar');
    sidebar.classList.toggle('active');
}

// Add mobile menu button for small screens
document.addEventListener('DOMContentLoaded', function() {
    ensureMobileMenuButton();
});

window.addEventListener('resize', function() {
    ensureMobileMenuButton();
});

function ensureMobileMenuButton() {
    const topBar = document.querySelector('.top-bar');
    if (!topBar) return;

    let btn = document.querySelector('.mobile-menu-btn');
    const isMobile = window.innerWidth <= 768;

    if (isMobile && !btn) {
        btn = document.createElement('button');
        btn.innerHTML = '<i class="fas fa-bars"></i>';
        btn.className = 'mobile-menu-btn';
        btn.style.cssText = `
            background: none;
            border: none;
            font-size: 20px;
            color: #333;
            cursor: pointer;
            padding: 8px;
            border-radius: 8px;
            margin-right: 16px;
        `;
        btn.onclick = toggleMobileMenu;
        topBar.insertBefore(btn, topBar.firstChild);
    }

    if (!isMobile && btn) {
        const sidebar = document.querySelector('.sidebar');
        if (sidebar) sidebar.classList.remove('active');
        btn.remove();
    }
}

// Close mobile menu when clicking outside
document.addEventListener('click', function(e) {
    const sidebar = document.querySelector('.sidebar');
    const menuButton = document.querySelector('.mobile-menu-btn');
    
    if (window.innerWidth <= 768 && 
        sidebar && 
        sidebar.classList.contains('active') && 
        !sidebar.contains(e.target) && 
        (!menuButton || !menuButton.contains(e.target))) {
        sidebar.classList.remove('active');
    }
});

// Export functions for global access
window.showPage = showPage;
window.showLogin = showLogin;
window.showRegister = showRegister;
window.showForgotPassword = showForgotPassword;
window.logout = logout;
window.openAddTransactionModal = openAddTransactionModal;
window.openAddGoalModal = openAddGoalModal;
window.openChangePasswordModal = openChangePasswordModal;
window.closeModal = closeModal;
window.editTransaction = editTransaction;
window.deleteTransaction = deleteTransaction;
window.printReport = printReport;
window.toggleDarkMode = toggleDarkMode;
