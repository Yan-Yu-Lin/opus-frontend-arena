/* ============================================
   NEXUS DASHBOARD - Interactive JavaScript
   ============================================ */

// ============================================
// DATA
// ============================================

const transactions = [
    { id: 'ORD-7291', customer: 'Sarah Mitchell', email: 'sarah@company.co', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face', product: 'Enterprise Plan', amount: 2499.00, status: 'completed', date: '2024-01-15' },
    { id: 'ORD-7290', customer: 'James Wilson', email: 'james.w@email.com', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face', product: 'Pro Subscription', amount: 149.00, status: 'completed', date: '2024-01-15' },
    { id: 'ORD-7289', customer: 'Emily Chen', email: 'emily.chen@tech.io', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face', product: 'Team License', amount: 799.00, status: 'pending', date: '2024-01-14' },
    { id: 'ORD-7288', customer: 'Michael Brown', email: 'mbrown@startup.com', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face', product: 'Starter Pack', amount: 49.00, status: 'completed', date: '2024-01-14' },
    { id: 'ORD-7287', customer: 'Lisa Anderson', email: 'lisa.a@corp.net', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop&crop=face', product: 'Enterprise Plan', amount: 2499.00, status: 'failed', date: '2024-01-13' },
    { id: 'ORD-7286', customer: 'David Kim', email: 'dkim@agency.co', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face', product: 'Pro Subscription', amount: 149.00, status: 'completed', date: '2024-01-13' },
    { id: 'ORD-7285', customer: 'Rachel Green', email: 'rachel@design.co', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=80&h=80&fit=crop&crop=face', product: 'Team License', amount: 799.00, status: 'completed', date: '2024-01-12' },
    { id: 'ORD-7284', customer: 'Tom Harris', email: 'tom.h@tech.io', avatar: 'https://images.unsplash.com/photo-1463453091185-61582044d556?w=80&h=80&fit=crop&crop=face', product: 'Starter Pack', amount: 49.00, status: 'pending', date: '2024-01-12' },
    { id: 'ORD-7283', customer: 'Anna Martinez', email: 'anna.m@media.com', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop&crop=face', product: 'Enterprise Plan', amount: 2499.00, status: 'completed', date: '2024-01-11' },
    { id: 'ORD-7282', customer: 'Chris Taylor', email: 'chris@startup.io', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=80&h=80&fit=crop&crop=face', product: 'Pro Subscription', amount: 149.00, status: 'completed', date: '2024-01-11' },
    { id: 'ORD-7281', customer: 'Sophie Williams', email: 'sophie@brand.co', avatar: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=80&h=80&fit=crop&crop=face', product: 'Team License', amount: 799.00, status: 'pending', date: '2024-01-10' },
    { id: 'ORD-7280', customer: 'Mark Johnson', email: 'mark.j@corp.net', avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=80&h=80&fit=crop&crop=face', product: 'Starter Pack', amount: 49.00, status: 'completed', date: '2024-01-10' },
    { id: 'ORD-7279', customer: 'Nina Patel', email: 'nina@creative.io', avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=80&h=80&fit=crop&crop=face', product: 'Enterprise Plan', amount: 2499.00, status: 'completed', date: '2024-01-09' },
    { id: 'ORD-7278', customer: 'Alex Turner', email: 'alex.t@tech.com', avatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=80&h=80&fit=crop&crop=face', product: 'Pro Subscription', amount: 149.00, status: 'failed', date: '2024-01-09' },
    { id: 'ORD-7277', customer: 'Emma Davis', email: 'emma.d@startup.co', avatar: 'https://images.unsplash.com/photo-1502685104226-ee32379fefbe?w=80&h=80&fit=crop&crop=face', product: 'Team License', amount: 799.00, status: 'completed', date: '2024-01-08' },
    { id: 'ORD-7276', customer: 'Ryan Cooper', email: 'ryan@agency.net', avatar: 'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=80&h=80&fit=crop&crop=face', product: 'Starter Pack', amount: 49.00, status: 'completed', date: '2024-01-08' },
    { id: 'ORD-7275', customer: 'Olivia Scott', email: 'olivia@design.io', avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=80&h=80&fit=crop&crop=face', product: 'Enterprise Plan', amount: 2499.00, status: 'pending', date: '2024-01-07' },
    { id: 'ORD-7274', customer: 'Daniel Lee', email: 'daniel.l@corp.com', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face', product: 'Pro Subscription', amount: 149.00, status: 'completed', date: '2024-01-07' },
    { id: 'ORD-7273', customer: 'Grace Miller', email: 'grace@media.co', avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=80&h=80&fit=crop&crop=face', product: 'Team License', amount: 799.00, status: 'completed', date: '2024-01-06' },
    { id: 'ORD-7272', customer: 'Kevin White', email: 'kevin@tech.io', avatar: 'https://images.unsplash.com/photo-1504257432389-52343af06ae3?w=80&h=80&fit=crop&crop=face', product: 'Starter Pack', amount: 49.00, status: 'completed', date: '2024-01-06' },
];

const activities = [
    { type: 'order', icon: 'order', text: '<strong>New order</strong> received from Sarah Mitchell', time: '2 minutes ago' },
    { type: 'user', icon: 'user', text: '<strong>James Wilson</strong> created an account', time: '15 minutes ago' },
    { type: 'payment', icon: 'payment', text: 'Payment of <strong>$2,499</strong> processed successfully', time: '1 hour ago' },
    { type: 'alert', icon: 'alert', text: 'Server load reached <strong>85%</strong> capacity', time: '2 hours ago' },
    { type: 'order', icon: 'order', text: '<strong>Refund request</strong> from Lisa Anderson', time: '3 hours ago' },
    { type: 'user', icon: 'user', text: '<strong>5 new users</strong> signed up today', time: '4 hours ago' },
    { type: 'payment', icon: 'payment', text: 'Subscription renewed for <strong>Team License</strong>', time: '5 hours ago' },
    { type: 'order', icon: 'order', text: '<strong>Order shipped</strong> to Michael Brown', time: '6 hours ago' },
];

const notifications = [
    { title: 'New Order Received', text: 'Sarah Mitchell placed an order for Enterprise Plan', time: '2 min ago', unread: true, icon: 'order' },
    { title: 'Payment Successful', text: 'Payment of $149.00 from James Wilson', time: '15 min ago', unread: true, icon: 'payment' },
    { title: 'User Registration', text: '3 new users signed up in the last hour', time: '1 hour ago', unread: true, icon: 'user' },
    { title: 'System Alert', text: 'Database backup completed successfully', time: '2 hours ago', unread: false, icon: 'alert' },
    { title: 'Order Shipped', text: 'Order ORD-7288 has been shipped', time: '3 hours ago', unread: false, icon: 'order' },
];

const revenueData = {
    '12m': {
        labels: ['Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan'],
        values: [65000, 72000, 68000, 85000, 92000, 88000, 95000, 102000, 98000, 115000, 108000, 124592]
    },
    '6m': {
        labels: ['Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan'],
        values: [95000, 102000, 98000, 115000, 108000, 124592]
    },
    '30d': {
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
        values: [28000, 32000, 29500, 35092]
    }
};

const categoryData = [
    { label: 'Enterprise', value: 45, color: '#6366f1' },
    { label: 'Team License', value: 28, color: '#0ea5e9' },
    { label: 'Pro', value: 18, color: '#22c55e' },
    { label: 'Starter', value: 9, color: '#f59e0b' }
];

// ============================================
// DOM ELEMENTS
// ============================================

const sidebar = document.getElementById('sidebar');
const sidebarToggle = document.getElementById('sidebarToggle');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const themeToggle = document.getElementById('themeToggle');
const userDropdown = document.getElementById('userDropdown');
const userBtn = document.getElementById('userBtn');
const notificationBtn = document.getElementById('notificationBtn');
const notificationPanel = document.getElementById('notificationPanel');
const overlay = document.getElementById('overlay');
const tableBody = document.getElementById('tableBody');
const tableSearch = document.getElementById('tableSearch');
const tableFilter = document.getElementById('tableFilter');
const pagination = document.getElementById('pagination');
const tableInfo = document.getElementById('tableInfo');
const activityList = document.getElementById('activityList');
const notificationList = document.getElementById('notificationList');
const lineChartCanvas = document.getElementById('lineChart');
const donutChartCanvas = document.getElementById('donutChart');
const donutLegend = document.getElementById('donutLegend');

// ============================================
// STATE
// ============================================

let currentPage = 1;
const itemsPerPage = 10;
let filteredTransactions = [...transactions];
let currentSort = { column: 'date', direction: 'desc' };
let currentPeriod = '12m';

// ============================================
// THEME TOGGLE
// ============================================

function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
}

function toggleTheme() {
    const html = document.documentElement;
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);

    // Redraw charts with new theme colors
    setTimeout(() => {
        drawLineChart(currentPeriod);
        drawDonutChart();
    }, 100);
}

themeToggle.addEventListener('click', toggleTheme);

// ============================================
// SIDEBAR
// ============================================

sidebarToggle.addEventListener('click', () => {
    sidebar.classList.toggle('collapsed');
});

mobileMenuBtn.addEventListener('click', () => {
    sidebar.classList.add('mobile-open');
    overlay.classList.add('active');
});

overlay.addEventListener('click', () => {
    sidebar.classList.remove('mobile-open');
    notificationPanel.classList.remove('open');
    overlay.classList.remove('active');
});

// Collapsible sections
document.querySelectorAll('.nav-label-toggle').forEach(toggle => {
    toggle.addEventListener('click', () => {
        const section = toggle.closest('.nav-section');
        section.classList.toggle('collapsed');
    });
});

// ============================================
// USER DROPDOWN
// ============================================

userBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    userDropdown.classList.toggle('open');
});

document.addEventListener('click', () => {
    userDropdown.classList.remove('open');
});

// ============================================
// NOTIFICATION PANEL
// ============================================

notificationBtn.addEventListener('click', () => {
    notificationPanel.classList.toggle('open');
    if (notificationPanel.classList.contains('open')) {
        overlay.classList.add('active');
    } else {
        overlay.classList.remove('active');
    }
});

function renderNotifications() {
    notificationList.innerHTML = notifications.map(notification => `
        <div class="notification-item ${notification.unread ? 'unread' : ''}">
            <div class="notification-item-icon activity-icon-${notification.icon}">
                ${getActivityIcon(notification.icon)}
            </div>
            <div class="notification-item-content">
                <div class="notification-item-title">${notification.title}</div>
                <div class="notification-item-text">${notification.text}</div>
                <div class="notification-item-time">${notification.time}</div>
            </div>
        </div>
    `).join('');
}

// ============================================
// ACTIVITY LIST
// ============================================

function getActivityIcon(type) {
    const icons = {
        order: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
            <line x1="3" y1="6" x2="21" y2="6"/>
            <path d="M16 10a4 4 0 01-8 0"/>
        </svg>`,
        user: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
            <circle cx="12" cy="7" r="4"/>
        </svg>`,
        payment: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <rect x="2" y="4" width="20" height="16" rx="2"/>
            <path d="M2 10h20"/>
        </svg>`,
        alert: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>
            <line x1="12" y1="9" x2="12" y2="13"/>
            <line x1="12" y1="17" x2="12.01" y2="17"/>
        </svg>`
    };
    return icons[type] || icons.order;
}

function renderActivities() {
    activityList.innerHTML = activities.map(activity => `
        <div class="activity-item">
            <div class="activity-icon activity-icon-${activity.icon}">
                ${getActivityIcon(activity.icon)}
            </div>
            <div class="activity-content">
                <div class="activity-text">${activity.text}</div>
                <div class="activity-time">${activity.time}</div>
            </div>
        </div>
    `).join('');
}

// ============================================
// DATA TABLE
// ============================================

function renderTable() {
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const paginatedData = filteredTransactions.slice(start, end);

    tableBody.innerHTML = paginatedData.map(transaction => `
        <tr>
            <td><span class="order-id">${transaction.id}</span></td>
            <td>
                <div class="customer-cell">
                    <img src="${transaction.avatar}" alt="${transaction.customer}" class="customer-avatar">
                    <div>
                        <div class="customer-name">${transaction.customer}</div>
                        <div class="customer-email">${transaction.email}</div>
                    </div>
                </div>
            </td>
            <td>${transaction.product}</td>
            <td class="amount-cell">$${transaction.amount.toFixed(2)}</td>
            <td><span class="status-badge status-${transaction.status}">${transaction.status}</span></td>
            <td class="date-cell">${formatDate(transaction.date)}</td>
        </tr>
    `).join('');

    updateTableInfo();
    renderPagination();
}

function formatDate(dateStr) {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function updateTableInfo() {
    const start = (currentPage - 1) * itemsPerPage + 1;
    const end = Math.min(currentPage * itemsPerPage, filteredTransactions.length);
    tableInfo.textContent = `Showing ${start}-${end} of ${filteredTransactions.length} transactions`;
}

function renderPagination() {
    const totalPages = Math.ceil(filteredTransactions.length / itemsPerPage);
    let html = '';

    html += `<button class="pagination-btn" ${currentPage === 1 ? 'disabled' : ''} data-page="prev">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14">
            <path d="M15 18l-6-6 6-6"/>
        </svg>
    </button>`;

    for (let i = 1; i <= totalPages; i++) {
        if (
            i === 1 ||
            i === totalPages ||
            (i >= currentPage - 1 && i <= currentPage + 1)
        ) {
            html += `<button class="pagination-btn ${i === currentPage ? 'active' : ''}" data-page="${i}">${i}</button>`;
        } else if (i === currentPage - 2 || i === currentPage + 2) {
            html += `<span class="pagination-btn" style="cursor: default;">...</span>`;
        }
    }

    html += `<button class="pagination-btn" ${currentPage === totalPages ? 'disabled' : ''} data-page="next">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14">
            <path d="M9 18l6-6-6-6"/>
        </svg>
    </button>`;

    pagination.innerHTML = html;
}

pagination.addEventListener('click', (e) => {
    const btn = e.target.closest('.pagination-btn');
    if (!btn || btn.disabled) return;

    const page = btn.dataset.page;
    const totalPages = Math.ceil(filteredTransactions.length / itemsPerPage);

    if (page === 'prev') {
        currentPage = Math.max(1, currentPage - 1);
    } else if (page === 'next') {
        currentPage = Math.min(totalPages, currentPage + 1);
    } else {
        currentPage = parseInt(page);
    }

    renderTable();
});

// Search functionality
tableSearch.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    filterTable(query, tableFilter.value);
});

// Filter functionality
tableFilter.addEventListener('change', (e) => {
    filterTable(tableSearch.value.toLowerCase(), e.target.value);
});

function filterTable(query, status) {
    filteredTransactions = transactions.filter(t => {
        const matchesQuery = !query ||
            t.id.toLowerCase().includes(query) ||
            t.customer.toLowerCase().includes(query) ||
            t.product.toLowerCase().includes(query);
        const matchesStatus = status === 'all' || t.status === status;
        return matchesQuery && matchesStatus;
    });
    currentPage = 1;
    sortTable(currentSort.column, currentSort.direction);
}

// Sorting functionality
document.querySelectorAll('.data-table th.sortable').forEach(th => {
    th.addEventListener('click', () => {
        const column = th.dataset.sort;
        let direction = 'asc';

        if (currentSort.column === column && currentSort.direction === 'asc') {
            direction = 'desc';
        }

        document.querySelectorAll('.data-table th').forEach(header => {
            header.classList.remove('sorted-asc', 'sorted-desc');
        });
        th.classList.add(`sorted-${direction}`);

        currentSort = { column, direction };
        sortTable(column, direction);
    });
});

function sortTable(column, direction) {
    const modifier = direction === 'asc' ? 1 : -1;

    filteredTransactions.sort((a, b) => {
        let aVal, bVal;

        switch (column) {
            case 'id':
                aVal = a.id;
                bVal = b.id;
                break;
            case 'customer':
                aVal = a.customer.toLowerCase();
                bVal = b.customer.toLowerCase();
                break;
            case 'product':
                aVal = a.product.toLowerCase();
                bVal = b.product.toLowerCase();
                break;
            case 'amount':
                aVal = a.amount;
                bVal = b.amount;
                break;
            case 'status':
                aVal = a.status;
                bVal = b.status;
                break;
            case 'date':
                aVal = new Date(a.date);
                bVal = new Date(b.date);
                break;
            default:
                return 0;
        }

        if (aVal < bVal) return -1 * modifier;
        if (aVal > bVal) return 1 * modifier;
        return 0;
    });

    renderTable();
}

// ============================================
// CHARTS - LINE CHART
// ============================================

function getChartColors() {
    const computedStyle = getComputedStyle(document.documentElement);
    return {
        line: computedStyle.getPropertyValue('--chart-line').trim(),
        gradientStart: computedStyle.getPropertyValue('--chart-gradient-start').trim(),
        gradientEnd: computedStyle.getPropertyValue('--chart-gradient-end').trim(),
        grid: computedStyle.getPropertyValue('--chart-grid').trim(),
        textPrimary: computedStyle.getPropertyValue('--text-primary').trim(),
        textTertiary: computedStyle.getPropertyValue('--text-tertiary').trim(),
    };
}

function drawLineChart(period = '12m') {
    const canvas = lineChartCanvas;
    const ctx = canvas.getContext('2d');
    const data = revenueData[period];
    const colors = getChartColors();

    // Set canvas size with device pixel ratio for sharp rendering
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const width = rect.width;
    const height = rect.height;
    const padding = { top: 20, right: 20, bottom: 40, left: 60 };
    const chartWidth = width - padding.left - padding.right;
    const chartHeight = height - padding.top - padding.bottom;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Calculate scales
    const maxValue = Math.max(...data.values) * 1.1;
    const minValue = 0;
    const valueRange = maxValue - minValue;

    const xStep = chartWidth / (data.labels.length - 1);
    const yScale = chartHeight / valueRange;

    // Draw grid lines
    ctx.strokeStyle = colors.grid;
    ctx.lineWidth = 1;
    const gridLines = 5;

    for (let i = 0; i <= gridLines; i++) {
        const y = padding.top + (chartHeight / gridLines) * i;
        ctx.beginPath();
        ctx.moveTo(padding.left, y);
        ctx.lineTo(width - padding.right, y);
        ctx.stroke();

        // Y-axis labels
        const value = maxValue - (valueRange / gridLines) * i;
        ctx.fillStyle = colors.textTertiary;
        ctx.font = '11px DM Sans';
        ctx.textAlign = 'right';
        ctx.fillText(`$${(value / 1000).toFixed(0)}k`, padding.left - 10, y + 4);
    }

    // Draw X-axis labels
    ctx.fillStyle = colors.textTertiary;
    ctx.textAlign = 'center';
    data.labels.forEach((label, i) => {
        const x = padding.left + xStep * i;
        ctx.fillText(label, x, height - 15);
    });

    // Create gradient for area fill
    const gradient = ctx.createLinearGradient(0, padding.top, 0, height - padding.bottom);
    gradient.addColorStop(0, colors.gradientStart);
    gradient.addColorStop(1, colors.gradientEnd);

    // Calculate points
    const points = data.values.map((value, i) => ({
        x: padding.left + xStep * i,
        y: padding.top + chartHeight - (value - minValue) * yScale
    }));

    // Draw area fill
    ctx.beginPath();
    ctx.moveTo(points[0].x, height - padding.bottom);
    points.forEach(point => ctx.lineTo(point.x, point.y));
    ctx.lineTo(points[points.length - 1].x, height - padding.bottom);
    ctx.closePath();
    ctx.fillStyle = gradient;
    ctx.fill();

    // Draw line
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);

    // Smooth curve using bezier
    for (let i = 1; i < points.length; i++) {
        const prev = points[i - 1];
        const curr = points[i];
        const cpx = (prev.x + curr.x) / 2;
        ctx.bezierCurveTo(cpx, prev.y, cpx, curr.y, curr.x, curr.y);
    }

    ctx.strokeStyle = colors.line;
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();

    // Draw points
    points.forEach((point, i) => {
        ctx.beginPath();
        ctx.arc(point.x, point.y, 4, 0, Math.PI * 2);
        ctx.fillStyle = colors.line;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(point.x, point.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = '#fff';
        ctx.fill();
    });
}

// Chart period buttons
document.querySelectorAll('.chart-period').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.chart-period').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentPeriod = btn.dataset.period;
        drawLineChart(currentPeriod);
    });
});

// ============================================
// CHARTS - DONUT CHART
// ============================================

function drawDonutChart() {
    const canvas = donutChartCanvas;
    const ctx = canvas.getContext('2d');

    // Set canvas size
    const dpr = window.devicePixelRatio || 1;
    const size = 180;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    canvas.style.width = size + 'px';
    canvas.style.height = size + 'px';
    ctx.scale(dpr, dpr);

    const centerX = size / 2;
    const centerY = size / 2;
    const radius = 70;
    const innerRadius = 50;

    // Clear canvas
    ctx.clearRect(0, 0, size, size);

    // Draw donut segments
    let currentAngle = -Math.PI / 2; // Start from top
    const total = categoryData.reduce((sum, item) => sum + item.value, 0);

    categoryData.forEach((item, i) => {
        const sliceAngle = (item.value / total) * Math.PI * 2;

        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle);
        ctx.closePath();
        ctx.fillStyle = item.color;
        ctx.fill();

        currentAngle += sliceAngle;
    });

    // Draw inner circle (donut hole)
    const colors = getChartColors();
    ctx.beginPath();
    ctx.arc(centerX, centerY, innerRadius, 0, Math.PI * 2);
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--bg-secondary').trim();
    ctx.fill();

    // Draw center text
    ctx.fillStyle = colors.textPrimary;
    ctx.font = '600 20px DM Sans';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('$124k', centerX, centerY - 8);

    ctx.fillStyle = colors.textTertiary;
    ctx.font = '11px DM Sans';
    ctx.fillText('Total', centerX, centerY + 12);

    // Render legend
    donutLegend.innerHTML = categoryData.map(item => `
        <div class="legend-item">
            <span class="legend-color" style="background: ${item.color}"></span>
            <span class="legend-label">${item.label}</span>
            <span class="legend-value">${item.value}%</span>
        </div>
    `).join('');
}

// ============================================
// KEYBOARD SHORTCUTS
// ============================================

document.addEventListener('keydown', (e) => {
    // Focus search with /
    if (e.key === '/' && document.activeElement.tagName !== 'INPUT') {
        e.preventDefault();
        document.querySelector('.search-input').focus();
    }

    // Close modals with Escape
    if (e.key === 'Escape') {
        userDropdown.classList.remove('open');
        notificationPanel.classList.remove('open');
        sidebar.classList.remove('mobile-open');
        overlay.classList.remove('active');
    }
});

// ============================================
// RESIZE HANDLER
// ============================================

let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        drawLineChart(currentPeriod);
        drawDonutChart();
    }, 100);
});

// ============================================
// INITIALIZATION
// ============================================

function init() {
    initTheme();
    renderTable();
    renderActivities();
    renderNotifications();

    // Delay chart rendering to ensure proper sizing
    setTimeout(() => {
        drawLineChart(currentPeriod);
        drawDonutChart();
    }, 100);
}

// Run initialization when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
