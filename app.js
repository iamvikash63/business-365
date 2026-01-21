// Data Storage
const productsData = [
  {id: 1, sku: "PRD001", name: "Wireless Mouse", category: "Electronics", description: "Ergonomic wireless mouse with USB receiver", quantity: 150, unitPrice: 25.99, costPrice: 15.00, reorderLevel: 50, warehouse: "Main Warehouse", status: "In Stock", dateAdded: "2025-10-01"},
  {id: 2, sku: "PRD002", name: "Mechanical Keyboard", category: "Electronics", description: "RGB mechanical gaming keyboard", quantity: 45, unitPrice: 89.99, costPrice: 55.00, reorderLevel: 30, warehouse: "Main Warehouse", status: "In Stock", dateAdded: "2025-10-05"},
  {id: 3, sku: "PRD003", name: "USB-C Cable", category: "Accessories", description: "Fast charging USB-C cable 2m", quantity: 25, unitPrice: 12.99, costPrice: 6.00, reorderLevel: 50, warehouse: "Warehouse B", status: "Low Stock", dateAdded: "2025-10-10"},
  {id: 4, sku: "PRD004", name: "Laptop Stand", category: "Accessories", description: "Adjustable aluminum laptop stand", quantity: 0, unitPrice: 45.50, costPrice: 28.00, reorderLevel: 20, warehouse: "Main Warehouse", status: "Out of Stock", dateAdded: "2025-10-12"},
  {id: 5, sku: "PRD005", name: "Webcam HD", category: "Electronics", description: "1080p HD webcam with microphone", quantity: 80, unitPrice: 65.00, costPrice: 40.00, reorderLevel: 40, warehouse: "Warehouse B", status: "In Stock", dateAdded: "2025-10-15"},
  {id: 6, sku: "PRD006", name: "Monitor 24 ", category: "Electronics", description: "Full HD 24 inch monitor", quantity: 35, unitPrice: 189.99, costPrice: 120.00, reorderLevel: 20, warehouse: "Main Warehouse", status: "In Stock", dateAdded: "2025-10-18"},
  {id: 7, sku: "PRD007", name: "Desk Lamp", category: "Office Supplies", description: "LED adjustable desk lamp", quantity: 60, unitPrice: 34.99, costPrice: 18.00, reorderLevel: 30, warehouse: "Warehouse B", status: "In Stock", dateAdded: "2025-10-20"},
  {id: 8, sku: "PRD008", name: "Office Chair", category: "Furniture", description: "Ergonomic office chair", quantity: 18, unitPrice: 299.99, costPrice: 180.00, reorderLevel: 25, warehouse: "Main Warehouse", status: "Low Stock", dateAdded: "2025-10-22"},
  {id: 9, sku: "PRD009", name: "Notebook Set", category: "Office Supplies", description: "Premium notebook set of 3", quantity: 120, unitPrice: 15.99, costPrice: 8.00, reorderLevel: 50, warehouse: "Warehouse C", status: "In Stock", dateAdded: "2025-10-25"},
  {id: 10, sku: "PRD010", name: "Wireless Headset", category: "Electronics", description: "Bluetooth wireless headset", quantity: 42, unitPrice: 79.99, costPrice: 48.00, reorderLevel: 30, warehouse: "Main Warehouse", status: "In Stock", dateAdded: "2025-10-28"}
];

let orders = [
  {id: 1, orderNumber: 'ORD-2025-001', customerName: 'John Smith', customerPhone: '+1-555-0123', items: [{productName: 'Wireless Mouse', quantity: 2, price: 25.99}, {productName: 'USB-C Cable', quantity: 1, price: 12.99}], subtotal: 64.97, tax: 5.85, discount: 0, total: 70.82, paymentStatus: 'Paid', deliveryStatus: 'Delivered', orderDate: '2025-11-05', deliveryDate: '2025-11-07'},
  {id: 2, orderNumber: 'ORD-2025-002', customerName: 'Sarah Johnson', customerPhone: '+1-555-0456', items: [{productName: 'Mechanical Keyboard', quantity: 1, price: 89.99}], subtotal: 89.99, tax: 8.10, discount: 5.00, total: 93.09, paymentStatus: 'Pending', deliveryStatus: 'Processing', orderDate: '2025-11-08', deliveryDate: '2025-11-12'},
  {id: 3, orderNumber: 'ORD-2025-003', customerName: 'Mike Brown', customerPhone: '+1-555-0789', items: [{productName: 'Webcam HD', quantity: 1, price: 65.00}, {productName: 'Monitor 24 inch', quantity: 1, price: 189.99}], subtotal: 254.99, tax: 22.95, discount: 10.00, total: 267.94, paymentStatus: 'Paid', deliveryStatus: 'Shipped', orderDate: '2025-11-06', deliveryDate: '2025-11-10'},
  {id: 4, orderNumber: 'ORD-2025-004', customerName: 'Emily Davis', customerPhone: '+1-555-0321', items: [{productName: 'Desk Lamp', quantity: 2, price: 34.99}], subtotal: 69.98, tax: 6.30, discount: 0, total: 76.28, paymentStatus: 'Pending', deliveryStatus: 'Pending', orderDate: '2025-11-09', deliveryDate: '2025-11-13'}
];

let employees = [
  {id: 1, employeeId: 'EMP001', name: 'Alice Williams', email: 'alice.w@business365.com', phone: '+1-555-1001', department: 'Sales', position: 'Sales Manager', joiningDate: '2023-01-15', salary: 65000, employmentType: 'Full-time', status: 'Active'},
  {id: 2, employeeId: 'EMP002', name: 'Bob Martin', email: 'bob.m@business365.com', phone: '+1-555-1002', department: 'IT', position: 'Software Developer', joiningDate: '2023-06-20', salary: 75000, employmentType: 'Full-time', status: 'Active'},
  {id: 3, employeeId: 'EMP003', name: 'Carol Davis', email: 'carol.d@business365.com', phone: '+1-555-1003', department: 'Marketing', position: 'Marketing Specialist', joiningDate: '2024-02-10', salary: 55000, employmentType: 'Full-time', status: 'Active'},
  {id: 4, employeeId: 'EMP004', name: 'David Wilson', email: 'david.w@business365.com', phone: '+1-555-1004', department: 'Finance', position: 'Accountant', joiningDate: '2023-09-01', salary: 60000, employmentType: 'Full-time', status: 'Active'},
  {id: 5, employeeId: 'EMP005', name: 'Eva Thompson', email: 'eva.t@business365.com', phone: '+1-555-1005', department: 'HR', position: 'HR Manager', joiningDate: '2023-03-15', salary: 68000, employmentType: 'Full-time', status: 'Active'},
  {id: 6, employeeId: 'EMP006', name: 'Frank Garcia', email: 'frank.g@business365.com', phone: '+1-555-1006', department: 'Operations', position: 'Operations Manager', joiningDate: '2024-01-10', salary: 70000, employmentType: 'Full-time', status: 'Active'},
  {id: 7, employeeId: 'EMP007', name: 'Grace Lee', email: 'grace.l@business365.com', phone: '+1-555-1007', department: 'Sales', position: 'Sales Representative', joiningDate: '2024-04-20', salary: 45000, employmentType: 'Full-time', status: 'Active'},
  {id: 8, employeeId: 'EMP008', name: 'Henry Martinez', email: 'henry.m@business365.com', phone: '+1-555-1008', department: 'IT', position: 'System Administrator', joiningDate: '2024-06-15', salary: 58000, employmentType: 'Full-time', status: 'Active'}
];

let transactions = [
  {id: 1, type: 'Expense', category: 'Office Supplies', amount: 450.00, date: '2025-11-01', paymentMethod: 'Credit Card', reference: 'INV-2025-1001', description: 'Office stationery and supplies'},
  {id: 2, type: 'Income', category: 'Product Sales', amount: 2500.00, date: '2025-11-05', paymentMethod: 'Bank Transfer', reference: 'ORD-2025-001', description: 'Sales revenue from orders'},
  {id: 3, type: 'Expense', category: 'Utilities', amount: 320.00, date: '2025-11-02', paymentMethod: 'Bank Transfer', reference: 'UTIL-2025-11', description: 'Electricity and water bills'},
  {id: 4, type: 'Income', category: 'Product Sales', amount: 1800.00, date: '2025-11-06', paymentMethod: 'Cash', reference: 'ORD-2025-002', description: 'Walk-in customer sales'},
  {id: 5, type: 'Expense', category: 'Salaries', amount: 15000.00, date: '2025-11-01', paymentMethod: 'Bank Transfer', reference: 'SAL-2025-11', description: 'Monthly staff salaries'},
  {id: 6, type: 'Income', category: 'Product Sales', amount: 3200.00, date: '2025-11-07', paymentMethod: 'Credit Card', reference: 'ORD-2025-003', description: 'Online order payment'},
  {id: 7, type: 'Expense', category: 'Inventory', amount: 5500.00, date: '2025-11-03', paymentMethod: 'Bank Transfer', reference: 'INV-2025-1002', description: 'Product restocking'},
  {id: 8, type: 'Expense', category: 'Marketing', amount: 800.00, date: '2025-11-04', paymentMethod: 'Credit Card', reference: 'MKT-2025-11', description: 'Social media advertising'},
  {id: 9, type: 'Income', category: 'Services', amount: 1200.00, date: '2025-11-08', paymentMethod: 'Bank Transfer', reference: 'SRV-2025-005', description: 'Consulting services'},
  {id: 10, type: 'Expense', category: 'Maintenance', amount: 650.00, date: '2025-11-05', paymentMethod: 'Cash', reference: 'MNT-2025-11', description: 'Equipment maintenance'}
];

let campaigns = [
  {id: 1, name: 'Black Friday Sale', type: 'Email', targetAudience: 'All Customers', startDate: '2025-11-20', endDate: '2025-11-30', budget: 5000, status: 'Scheduled', description: 'Annual Black Friday promotion'},
  {id: 2, name: 'New Product Launch', type: 'Social Media', targetAudience: 'Tech Enthusiasts', startDate: '2025-10-15', endDate: '2025-11-15', budget: 3500, status: 'Active', description: 'Launch campaign for new electronics'},
  {id: 3, name: 'Holiday Special', type: 'Email', targetAudience: 'Premium Customers', startDate: '2025-12-01', endDate: '2025-12-31', budget: 4000, status: 'Scheduled', description: 'Holiday season special offers'},
  {id: 4, name: 'Summer Clearance', type: 'SMS', targetAudience: 'All Customers', startDate: '2025-09-01', endDate: '2025-10-31', budget: 2500, status: 'Completed', description: 'Summer inventory clearance'},
  {id: 5, name: 'Back to School', type: 'Social Media', targetAudience: 'Students and Parents', startDate: '2025-08-15', endDate: '2025-09-15', budget: 3000, status: 'Completed', description: 'Back to school promotion'}
];

let transfers = [
  {id: 1, transferId: 'TRF-2025-001', sourceWarehouse: 'Main Warehouse', destinationWarehouse: 'Warehouse B', productName: 'Wireless Mouse', quantity: 50, transferDate: '2025-11-06', status: 'Completed', reason: 'Stock balancing'},
  {id: 2, transferId: 'TRF-2025-002', sourceWarehouse: 'Warehouse B', destinationWarehouse: 'Main Warehouse', productName: 'Webcam HD', quantity: 30, transferDate: '2025-11-09', status: 'In Transit', reason: 'High demand at main location'},
  {id: 3, transferId: 'TRF-2025-003', sourceWarehouse: 'Main Warehouse', destinationWarehouse: 'Warehouse C', productName: 'Notebook Set', quantity: 20, transferDate: '2025-11-08', status: 'Completed', reason: 'New warehouse stocking'},
  {id: 4, transferId: 'TRF-2025-004', sourceWarehouse: 'Warehouse C', destinationWarehouse: 'Warehouse B', productName: 'Desk Lamp', quantity: 15, transferDate: '2025-11-09', status: 'Requested', reason: 'Inventory redistribution'},
  {id: 5, transferId: 'TRF-2025-005', sourceWarehouse: 'Main Warehouse', destinationWarehouse: 'Warehouse B', productName: 'Monitor 24 inch', quantity: 10, transferDate: '2025-11-07', status: 'Completed', reason: 'Customer request at location B'}
];

const warehouses = ['Main Warehouse', 'Warehouse B', 'Warehouse C'];
const categories = ['Electronics', 'Accessories', 'Office Supplies', 'Furniture'];
const departments = ['Sales', 'Marketing', 'IT', 'HR', 'Finance', 'Operations'];

let nextProductId = 11;
let nextOrderId = 5;
let nextEmployeeId = 9;
let nextTransactionId = 11;
let nextCampaignId = 6;
let nextTransferId = 6;

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
  initializeNavigation();
  updateDashboard();
  renderProductsTable();
  populateFilters();
  initializeCharts();
});

// Navigation
function initializeNavigation() {
  const navItems = document.querySelectorAll('.nav-item');
  navItems.forEach(item => {
    item.addEventListener('click', function(e) {
      e.preventDefault();
      const module = this.getAttribute('data-module');
      showModule(module);
      
      navItems.forEach(nav => nav.classList.remove('active'));
      this.classList.add('active');
    });
  });
  
  // Menu toggle for mobile
  document.getElementById('menuToggle').addEventListener('click', function() {
    document.getElementById('sidebar').classList.toggle('active');
  });
}

function showModule(moduleName) {
  const modules = document.querySelectorAll('.module-content');
  modules.forEach(module => module.classList.remove('active'));
  
  const targetModule = document.getElementById(moduleName + '-module');
  if (targetModule) {
    targetModule.classList.add('active');
    
    // Refresh module data
    switch(moduleName) {
      case 'dashboard':
        updateDashboard();
        initializeCharts();
        break;
      case 'inventory':
        renderProductsTable();
        break;
      case 'sales':
        renderSalesTable();
        break;
      case 'marketing':
        renderCampaignsTable();
        break;
      case 'hr':
        renderEmployeesTable();
        break;
      case 'finance':
        renderTransactionsTable();
        break;
      case 'orders':
        renderOrdersTable();
        break;
      case 'transfers':
        renderTransfersTable();
        break;
    }
  }
}

// Dashboard
function updateDashboard() {
  document.getElementById('totalProducts').textContent = products.length;
  
  const totalSales = orders.reduce((sum, order) => sum + order.total, 0);
  document.getElementById('totalSales').textContent = '$' + totalSales.toFixed(2);
  
  const pendingOrders = orders.filter(o => o.deliveryStatus === 'Pending' || o.deliveryStatus === 'Processing').length;
  document.getElementById('pendingOrders').textContent = pendingOrders;
  
  const lowStockProducts = products.filter(p => p.quantity < p.reorderLevel).length;
  document.getElementById('lowStockAlerts').textContent = lowStockProducts;
  
  document.getElementById('totalEmployees').textContent = employees.length;
  
  const monthRevenue = transactions.filter(t => t.type === 'Income').reduce((sum, t) => sum + t.amount, 0);
  document.getElementById('monthRevenue').textContent = '$' + monthRevenue.toFixed(2);
  
  updateRecentActivities();
}

function updateRecentActivities() {
  const container = document.getElementById('recentActivities');
  const activities = [
    'New order #ORD-2025-004 received',
    'Product "Wireless Mouse" stock updated',
    'Transfer TRF-2025-002 in transit',
    'Campaign "New Product Launch" is active',
    'Employee Bob Martin completed training'
  ];
  
  container.innerHTML = activities.map(activity => 
    `<div class="activity-item"><i class="fas fa-circle" style="font-size: 6px; color: #10b981; margin-right: 8px;"></i>${activity}</div>`
  ).join('');
}

// Charts
function initializeCharts() {
  // Monthly Sales Chart
  const salesCtx = document.getElementById('monthlySalesChart');
  if (salesCtx) {
    new Chart(salesCtx, {
      type: 'bar',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'],
        datasets: [{
          label: 'Sales',
          data: [12000, 15000, 13500, 18000, 16000, 19000, 21000, 17500, 20000, 22000, 24500],
          backgroundColor: '#2563eb'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: { y: { beginAtZero: true } }
      }
    });
  }
  
  // Revenue Trend Chart
  const revenueCtx = document.getElementById('revenueTrendChart');
  if (revenueCtx) {
    new Chart(revenueCtx, {
      type: 'line',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'],
        datasets: [{
          label: 'Revenue',
          data: [10000, 14000, 12000, 16000, 15000, 17500, 19000, 16500, 18500, 20000, 22000],
          borderColor: '#10b981',
          backgroundColor: 'rgba(16, 185, 129, 0.1)',
          tension: 0.4,
          fill: true
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: { y: { beginAtZero: true } }
      }
    });
  }
  
  // Categories Pie Chart
  const categoriesCtx = document.getElementById('categoriesChart');
  if (categoriesCtx) {
    const categoryCounts = {};
    products.forEach(p => {
      categoryCounts[p.category] = (categoryCounts[p.category] || 0) + 1;
    });
    
    new Chart(categoriesCtx, {
      type: 'pie',
      data: {
        labels: Object.keys(categoryCounts),
        datasets: [{
          data: Object.values(categoryCounts),
          backgroundColor: ['#2563eb', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6']
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false
      }
    });
  }
}

// Products/Inventory
function renderProductsTable() {
  const tbody = document.getElementById('productsTableBody');
  if (!tbody) return;
  
  let filteredProducts = [...products];
  
  // Apply filters
  const searchTerm = document.getElementById('productSearch')?.value.toLowerCase() || '';
  const categoryFilter = document.getElementById('categoryFilter')?.value || '';
  const warehouseFilter = document.getElementById('warehouseFilter')?.value || '';
  const statusFilter = document.getElementById('statusFilter')?.value || '';
  
  if (searchTerm) {
    filteredProducts = filteredProducts.filter(p => 
      p.name.toLowerCase().includes(searchTerm) || 
      p.sku.toLowerCase().includes(searchTerm)
    );
  }
  if (categoryFilter) {
    filteredProducts = filteredProducts.filter(p => p.category === categoryFilter);
  }
  if (warehouseFilter) {
    filteredProducts = filteredProducts.filter(p => p.warehouse === warehouseFilter);
  }
  if (statusFilter) {
    filteredProducts = filteredProducts.filter(p => p.status === statusFilter);
  }
  
  tbody.innerHTML = filteredProducts.map(product => `
    <tr>
      <td>${product.sku}</td>
      <td>${product.name}</td>
      <td>${product.category}</td>
      <td>${product.quantity}</td>
      <td>$${product.unitPrice.toFixed(2)}</td>
      <td>${product.warehouse}</td>
      <td>${product.reorderLevel}</td>
      <td><span class="status-badge ${getStatusClass(product.status)}">${product.status}</span></td>
      <td>
        <div class="action-btns">
          <button class="action-btn edit" onclick="editProduct(${product.id})" title="Edit">
            <i class="fas fa-edit"></i>
          </button>
          <button class="action-btn delete" onclick="deleteProduct(${product.id})" title="Delete">
            <i class="fas fa-trash"></i>
          </button>
        </div>
      </td>
    </tr>
  `).join('');
}

function getStatusClass(status) {
  switch(status) {
    case 'In Stock': return 'status-success';
    case 'Low Stock': return 'status-warning';
    case 'Out of Stock': return 'status-danger';
    default: return 'status-info';
  }
}

function populateFilters() {
  const categoryFilter = document.getElementById('categoryFilter');
  const warehouseFilter = document.getElementById('warehouseFilter');
  
  if (categoryFilter) {
    categories.forEach(cat => {
      const option = document.createElement('option');
      option.value = cat;
      option.textContent = cat;
      categoryFilter.appendChild(option);
    });
  }
  
  if (warehouseFilter) {
    warehouses.forEach(wh => {
      const option = document.createElement('option');
      option.value = wh;
      option.textContent = wh;
      warehouseFilter.appendChild(option);
    });
  }
  
  // Add event listeners
  document.getElementById('productSearch')?.addEventListener('input', renderProductsTable);
  categoryFilter?.addEventListener('change', renderProductsTable);
  warehouseFilter?.addEventListener('change', renderProductsTable);
  document.getElementById('statusFilter')?.addEventListener('change', renderProductsTable);
}

function showAddProductModal() {
  const modal = createModal('Add Product', `
    <form id="productForm">
      <div class="form-group">
        <label class="form-label">Product Name</label>
        <input type="text" class="form-control" id="productName" required>
      </div>
      <div class="form-group">
        <label class="form-label">SKU</label>
        <input type="text" class="form-control" id="productSku" value="PRD${String(nextProductId).padStart(3, '0')}" required>
      </div>
      <div class="form-group">
        <label class="form-label">Category</label>
        <select class="form-control" id="productCategory" required>
          ${categories.map(cat => `<option value="${cat}">${cat}</option>`).join('')}
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Description</label>
        <textarea class="form-control" id="productDescription"></textarea>
      </div>
      <div class="form-group">
        <label class="form-label">Unit Price</label>
        <input type="number" step="0.01" class="form-control" id="productUnitPrice" required>
      </div>
      <div class="form-group">
        <label class="form-label">Cost Price</label>
        <input type="number" step="0.01" class="form-control" id="productCostPrice" required>
      </div>
      <div class="form-group">
        <label class="form-label">Quantity</label>
        <input type="number" class="form-control" id="productQuantity" required>
      </div>
      <div class="form-group">
        <label class="form-label">Reorder Level</label>
        <input type="number" class="form-control" id="productReorderLevel" required>
      </div>
      <div class="form-group">
        <label class="form-label">Warehouse</label>
        <select class="form-control" id="productWarehouse" required>
          ${warehouses.map(wh => `<option value="${wh}">${wh}</option>`).join('')}
        </select>
      </div>
    </form>
  `, () => saveProduct());
}

function saveProduct(editId = null) {
  const name = document.getElementById('productName').value;
  const sku = document.getElementById('productSku').value;
  const category = document.getElementById('productCategory').value;
  const description = document.getElementById('productDescription').value;
  const unitPrice = parseFloat(document.getElementById('productUnitPrice').value);
  const costPrice = parseFloat(document.getElementById('productCostPrice').value);
  const quantity = parseInt(document.getElementById('productQuantity').value);
  const reorderLevel = parseInt(document.getElementById('productReorderLevel').value);
  const warehouse = document.getElementById('productWarehouse').value;
  
  if (!name || !sku || !category) {
    showToast('Please fill all required fields', 'error');
    return;
  }
  
  const status = quantity === 0 ? 'Out of Stock' : quantity < reorderLevel ? 'Low Stock' : 'In Stock';
  
  if (editId) {
    const index = products.findIndex(p => p.id === editId);
    if (index !== -1) {
      products[index] = {
        ...products[index],
        name, sku, category, description, unitPrice, costPrice, quantity, reorderLevel, warehouse, status
      };
    }
  } else {
    products.push({
      id: nextProductId++,
      sku, name, category, description, quantity, unitPrice, costPrice, reorderLevel, warehouse, status,
      dateAdded: new Date().toISOString().split('T')[0]
    });
  }
  
  closeModal();
  renderProductsTable();
  updateDashboard();
  showToast(editId ? 'Product updated successfully' : 'Product added successfully', 'success');
}

function editProduct(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;
  
  const modal = createModal('Edit Product', `
    <form id="productForm">
      <div class="form-group">
        <label class="form-label">Product Name</label>
        <input type="text" class="form-control" id="productName" value="${product.name}" required>
      </div>
      <div class="form-group">
        <label class="form-label">SKU</label>
        <input type="text" class="form-control" id="productSku" value="${product.sku}" required>
      </div>
      <div class="form-group">
        <label class="form-label">Category</label>
        <select class="form-control" id="productCategory" required>
          ${categories.map(cat => `<option value="${cat}" ${cat === product.category ? 'selected' : ''}>${cat}</option>`).join('')}
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Description</label>
        <textarea class="form-control" id="productDescription">${product.description}</textarea>
      </div>
      <div class="form-group">
        <label class="form-label">Unit Price</label>
        <input type="number" step="0.01" class="form-control" id="productUnitPrice" value="${product.unitPrice}" required>
      </div>
      <div class="form-group">
        <label class="form-label">Cost Price</label>
        <input type="number" step="0.01" class="form-control" id="productCostPrice" value="${product.costPrice}" required>
      </div>
      <div class="form-group">
        <label class="form-label">Quantity</label>
        <input type="number" class="form-control" id="productQuantity" value="${product.quantity}" required>
      </div>
      <div class="form-group">
        <label class="form-label">Reorder Level</label>
        <input type="number" class="form-control" id="productReorderLevel" value="${product.reorderLevel}" required>
      </div>
      <div class="form-group">
        <label class="form-label">Warehouse</label>
        <select class="form-control" id="productWarehouse" required>
          ${warehouses.map(wh => `<option value="${wh}" ${wh === product.warehouse ? 'selected' : ''}>${wh}</option>`).join('')}
        </select>
      </div>
    </form>
  `, () => saveProduct(id));
}

function deleteProduct(id) {
  if (confirm('Are you sure you want to delete this product?')) {
    products = products.filter(p => p.id !== id);
    renderProductsTable();
    updateDashboard();
    showToast('Product deleted successfully', 'success');
  }
}

// Sales
function renderSalesTable() {
  const tbody = document.getElementById('salesTableBody');
  if (!tbody) return;
  
  const totalSales = orders.reduce((sum, order) => sum + order.total, 0);
  const avgOrder = orders.length > 0 ? totalSales / orders.length : 0;
  
  document.getElementById('salesTotal').textContent = '$' + totalSales.toFixed(2);
  document.getElementById('salesCount').textContent = orders.length;
  document.getElementById('avgOrderValue').textContent = '$' + avgOrder.toFixed(2);
  
  tbody.innerHTML = orders.map(order => `
    <tr>
      <td>${order.orderNumber}</td>
      <td>${order.customerName}</td>
      <td>${order.orderDate}</td>
      <td>${order.items.length} items</td>
      <td>$${order.total.toFixed(2)}</td>
      <td><span class="status-badge ${getStatusClass(order.paymentStatus === 'Paid' ? 'In Stock' : 'Low Stock')}">${order.paymentStatus}</span></td>
      <td>
        <div class="action-btns">
          <button class="action-btn view" onclick="viewOrder(${order.id})" title="View">
            <i class="fas fa-eye"></i>
          </button>
        </div>
      </td>
    </tr>
  `).join('');
}

function showAddSaleModal() {
  showAddOrderModal();
}

// Marketing
function renderCampaignsTable() {
  const tbody = document.getElementById('campaignsTableBody');
  if (!tbody) return;
  
  tbody.innerHTML = campaigns.map(campaign => `
    <tr>
      <td>${campaign.name}</td>
      <td>${campaign.type}</td>
      <td>${campaign.targetAudience}</td>
      <td>${campaign.startDate}</td>
      <td>${campaign.endDate}</td>
      <td>$${campaign.budget.toFixed(2)}</td>
      <td><span class="status-badge ${getCampaignStatusClass(campaign.status)}">${campaign.status}</span></td>
      <td>
        <div class="action-btns">
          <button class="action-btn edit" onclick="editCampaign(${campaign.id})" title="Edit">
            <i class="fas fa-edit"></i>
          </button>
          <button class="action-btn delete" onclick="deleteCampaign(${campaign.id})" title="Delete">
            <i class="fas fa-trash"></i>
          </button>
        </div>
      </td>
    </tr>
  `).join('');
}

function getCampaignStatusClass(status) {
  switch(status) {
    case 'Active': return 'status-success';
    case 'Scheduled': return 'status-info';
    case 'Completed': return 'status-warning';
    default: return 'status-info';
  }
}

function showAddCampaignModal() {
  const modal = createModal('Create Campaign', `
    <form id="campaignForm">
      <div class="form-group">
        <label class="form-label">Campaign Name</label>
        <input type="text" class="form-control" id="campaignName" required>
      </div>
      <div class="form-group">
        <label class="form-label">Type</label>
        <select class="form-control" id="campaignType" required>
          <option value="Email">Email</option>
          <option value="Social Media">Social Media</option>
          <option value="SMS">SMS</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Target Audience</label>
        <input type="text" class="form-control" id="campaignAudience" required>
      </div>
      <div class="form-group">
        <label class="form-label">Start Date</label>
        <input type="date" class="form-control" id="campaignStartDate" required>
      </div>
      <div class="form-group">
        <label class="form-label">End Date</label>
        <input type="date" class="form-control" id="campaignEndDate" required>
      </div>
      <div class="form-group">
        <label class="form-label">Budget</label>
        <input type="number" step="0.01" class="form-control" id="campaignBudget" required>
      </div>
      <div class="form-group">
        <label class="form-label">Status</label>
        <select class="form-control" id="campaignStatus" required>
          <option value="Scheduled">Scheduled</option>
          <option value="Active">Active</option>
          <option value="Completed">Completed</option>
        </select>
      </div>
    </form>
  `, () => saveCampaign());
}

function saveCampaign(editId = null) {
  const name = document.getElementById('campaignName').value;
  const type = document.getElementById('campaignType').value;
  const targetAudience = document.getElementById('campaignAudience').value;
  const startDate = document.getElementById('campaignStartDate').value;
  const endDate = document.getElementById('campaignEndDate').value;
  const budget = parseFloat(document.getElementById('campaignBudget').value);
  const status = document.getElementById('campaignStatus').value;
  
  if (!name || !type || !targetAudience || !startDate || !endDate) {
    showToast('Please fill all required fields', 'error');
    return;
  }
  
  if (editId) {
    const index = campaigns.findIndex(c => c.id === editId);
    if (index !== -1) {
      campaigns[index] = {...campaigns[index], name, type, targetAudience, startDate, endDate, budget, status};
    }
  } else {
    campaigns.push({id: nextCampaignId++, name, type, targetAudience, startDate, endDate, budget, status, description: name});
  }
  
  closeModal();
  renderCampaignsTable();
  showToast(editId ? 'Campaign updated successfully' : 'Campaign created successfully', 'success');
}

function editCampaign(id) {
  const campaign = campaigns.find(c => c.id === id);
  if (!campaign) return;
  
  const modal = createModal('Edit Campaign', `
    <form id="campaignForm">
      <div class="form-group">
        <label class="form-label">Campaign Name</label>
        <input type="text" class="form-control" id="campaignName" value="${campaign.name}" required>
      </div>
      <div class="form-group">
        <label class="form-label">Type</label>
        <select class="form-control" id="campaignType" required>
          <option value="Email" ${campaign.type === 'Email' ? 'selected' : ''}>Email</option>
          <option value="Social Media" ${campaign.type === 'Social Media' ? 'selected' : ''}>Social Media</option>
          <option value="SMS" ${campaign.type === 'SMS' ? 'selected' : ''}>SMS</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Target Audience</label>
        <input type="text" class="form-control" id="campaignAudience" value="${campaign.targetAudience}" required>
      </div>
      <div class="form-group">
        <label class="form-label">Start Date</label>
        <input type="date" class="form-control" id="campaignStartDate" value="${campaign.startDate}" required>
      </div>
      <div class="form-group">
        <label class="form-label">End Date</label>
        <input type="date" class="form-control" id="campaignEndDate" value="${campaign.endDate}" required>
      </div>
      <div class="form-group">
        <label class="form-label">Budget</label>
        <input type="number" step="0.01" class="form-control" id="campaignBudget" value="${campaign.budget}" required>
      </div>
      <div class="form-group">
        <label class="form-label">Status</label>
        <select class="form-control" id="campaignStatus" required>
          <option value="Scheduled" ${campaign.status === 'Scheduled' ? 'selected' : ''}>Scheduled</option>
          <option value="Active" ${campaign.status === 'Active' ? 'selected' : ''}>Active</option>
          <option value="Completed" ${campaign.status === 'Completed' ? 'selected' : ''}>Completed</option>
        </select>
      </div>
    </form>
  `, () => saveCampaign(id));
}

function deleteCampaign(id) {
  if (confirm('Are you sure you want to delete this campaign?')) {
    campaigns = campaigns.filter(c => c.id !== id);
    renderCampaignsTable();
    showToast('Campaign deleted successfully', 'success');
  }
}

// HR
function renderEmployeesTable() {
  const tbody = document.getElementById('employeesTableBody');
  if (!tbody) return;
  
  tbody.innerHTML = employees.map(employee => `
    <tr>
      <td>${employee.employeeId}</td>
      <td>${employee.name}</td>
      <td>${employee.department}</td>
      <td>${employee.position}</td>
      <td>${employee.email}</td>
      <td>${employee.phone}</td>
      <td>${employee.joiningDate}</td>
      <td><span class="status-badge status-success">${employee.status}</span></td>
      <td>
        <div class="action-btns">
          <button class="action-btn edit" onclick="editEmployee(${employee.id})" title="Edit">
            <i class="fas fa-edit"></i>
          </button>
          <button class="action-btn delete" onclick="deleteEmployee(${employee.id})" title="Delete">
            <i class="fas fa-trash"></i>
          </button>
        </div>
      </td>
    </tr>
  `).join('');
}

function showAddEmployeeModal() {
  const modal = createModal('Add Employee', `
    <form id="employeeForm">
      <div class="form-group">
        <label class="form-label">Full Name</label>
        <input type="text" class="form-control" id="employeeName" required>
      </div>
      <div class="form-group">
        <label class="form-label">Employee ID</label>
        <input type="text" class="form-control" id="employeeEmpId" value="EMP${String(nextEmployeeId).padStart(3, '0')}" required>
      </div>
      <div class="form-group">
        <label class="form-label">Email</label>
        <input type="email" class="form-control" id="employeeEmail" required>
      </div>
      <div class="form-group">
        <label class="form-label">Phone</label>
        <input type="tel" class="form-control" id="employeePhone" required>
      </div>
      <div class="form-group">
        <label class="form-label">Department</label>
        <select class="form-control" id="employeeDepartment" required>
          ${departments.map(dept => `<option value="${dept}">${dept}</option>`).join('')}
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Position</label>
        <input type="text" class="form-control" id="employeePosition" required>
      </div>
      <div class="form-group">
        <label class="form-label">Joining Date</label>
        <input type="date" class="form-control" id="employeeJoiningDate" required>
      </div>
      <div class="form-group">
        <label class="form-label">Salary</label>
        <input type="number" step="1000" class="form-control" id="employeeSalary" required>
      </div>
      <div class="form-group">
        <label class="form-label">Employment Type</label>
        <select class="form-control" id="employeeType" required>
          <option value="Full-time">Full-time</option>
          <option value="Part-time">Part-time</option>
          <option value="Contract">Contract</option>
        </select>
      </div>
    </form>
  `, () => saveEmployee());
}

function saveEmployee(editId = null) {
  const name = document.getElementById('employeeName').value;
  const employeeId = document.getElementById('employeeEmpId').value;
  const email = document.getElementById('employeeEmail').value;
  const phone = document.getElementById('employeePhone').value;
  const department = document.getElementById('employeeDepartment').value;
  const position = document.getElementById('employeePosition').value;
  const joiningDate = document.getElementById('employeeJoiningDate').value;
  const salary = parseFloat(document.getElementById('employeeSalary').value);
  const employmentType = document.getElementById('employeeType').value;
  
  if (!name || !employeeId || !email || !phone) {
    showToast('Please fill all required fields', 'error');
    return;
  }
  
  if (editId) {
    const index = employees.findIndex(e => e.id === editId);
    if (index !== -1) {
      employees[index] = {...employees[index], name, employeeId, email, phone, department, position, joiningDate, salary, employmentType};
    }
  } else {
    employees.push({id: nextEmployeeId++, employeeId, name, email, phone, department, position, joiningDate, salary, employmentType, status: 'Active'});
  }
  
  closeModal();
  renderEmployeesTable();
  updateDashboard();
  showToast(editId ? 'Employee updated successfully' : 'Employee added successfully', 'success');
}

function editEmployee(id) {
  const employee = employees.find(e => e.id === id);
  if (!employee) return;
  
  const modal = createModal('Edit Employee', `
    <form id="employeeForm">
      <div class="form-group">
        <label class="form-label">Full Name</label>
        <input type="text" class="form-control" id="employeeName" value="${employee.name}" required>
      </div>
      <div class="form-group">
        <label class="form-label">Employee ID</label>
        <input type="text" class="form-control" id="employeeEmpId" value="${employee.employeeId}" required>
      </div>
      <div class="form-group">
        <label class="form-label">Email</label>
        <input type="email" class="form-control" id="employeeEmail" value="${employee.email}" required>
      </div>
      <div class="form-group">
        <label class="form-label">Phone</label>
        <input type="tel" class="form-control" id="employeePhone" value="${employee.phone}" required>
      </div>
      <div class="form-group">
        <label class="form-label">Department</label>
        <select class="form-control" id="employeeDepartment" required>
          ${departments.map(dept => `<option value="${dept}" ${dept === employee.department ? 'selected' : ''}>${dept}</option>`).join('')}
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Position</label>
        <input type="text" class="form-control" id="employeePosition" value="${employee.position}" required>
      </div>
      <div class="form-group">
        <label class="form-label">Joining Date</label>
        <input type="date" class="form-control" id="employeeJoiningDate" value="${employee.joiningDate}" required>
      </div>
      <div class="form-group">
        <label class="form-label">Salary</label>
        <input type="number" step="1000" class="form-control" id="employeeSalary" value="${employee.salary}" required>
      </div>
      <div class="form-group">
        <label class="form-label">Employment Type</label>
        <select class="form-control" id="employeeType" required>
          <option value="Full-time" ${employee.employmentType === 'Full-time' ? 'selected' : ''}>Full-time</option>
          <option value="Part-time" ${employee.employmentType === 'Part-time' ? 'selected' : ''}>Part-time</option>
          <option value="Contract" ${employee.employmentType === 'Contract' ? 'selected' : ''}>Contract</option>
        </select>
      </div>
    </form>
  `, () => saveEmployee(id));
}

function deleteEmployee(id) {
  if (confirm('Are you sure you want to delete this employee?')) {
    employees = employees.filter(e => e.id !== id);
    renderEmployeesTable();
    updateDashboard();
    showToast('Employee deleted successfully', 'success');
  }
}

// Finance
function renderTransactionsTable() {
  const tbody = document.getElementById('transactionsTableBody');
  if (!tbody) return;
  
  const revenue = transactions.filter(t => t.type === 'Income').reduce((sum, t) => sum + t.amount, 0);
  const expenses = transactions.filter(t => t.type === 'Expense').reduce((sum, t) => sum + t.amount, 0);
  const profit = revenue - expenses;
  
  document.getElementById('totalRevenue').textContent = '$' + revenue.toFixed(2);
  document.getElementById('totalExpenses').textContent = '$' + expenses.toFixed(2);
  document.getElementById('netProfit').textContent = '$' + profit.toFixed(2);
  
  tbody.innerHTML = transactions.map(txn => `
    <tr>
      <td>${txn.date}</td>
      <td><span class="status-badge ${txn.type === 'Income' ? 'status-success' : 'status-danger'}">${txn.type}</span></td>
      <td>${txn.category}</td>
      <td>$${txn.amount.toFixed(2)}</td>
      <td>${txn.paymentMethod}</td>
      <td>${txn.reference}</td>
      <td>${txn.description}</td>
      <td>
        <div class="action-btns">
          <button class="action-btn delete" onclick="deleteTransaction(${txn.id})" title="Delete">
            <i class="fas fa-trash"></i>
          </button>
        </div>
      </td>
    </tr>
  `).join('');
}

function showAddTransactionModal() {
  const modal = createModal('Add Transaction', `
    <form id="transactionForm">
      <div class="form-group">
        <label class="form-label">Type</label>
        <select class="form-control" id="txnType" required>
          <option value="Income">Income</option>
          <option value="Expense">Expense</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Category</label>
        <input type="text" class="form-control" id="txnCategory" required>
      </div>
      <div class="form-group">
        <label class="form-label">Amount</label>
        <input type="number" step="0.01" class="form-control" id="txnAmount" required>
      </div>
      <div class="form-group">
        <label class="form-label">Date</label>
        <input type="date" class="form-control" id="txnDate" required>
      </div>
      <div class="form-group">
        <label class="form-label">Payment Method</label>
        <select class="form-control" id="txnPaymentMethod" required>
          <option value="Cash">Cash</option>
          <option value="Credit Card">Credit Card</option>
          <option value="Bank Transfer">Bank Transfer</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Reference</label>
        <input type="text" class="form-control" id="txnReference" required>
      </div>
      <div class="form-group">
        <label class="form-label">Description</label>
        <textarea class="form-control" id="txnDescription"></textarea>
      </div>
    </form>
  `, () => saveTransaction());
}

function saveTransaction() {
  const type = document.getElementById('txnType').value;
  const category = document.getElementById('txnCategory').value;
  const amount = parseFloat(document.getElementById('txnAmount').value);
  const date = document.getElementById('txnDate').value;
  const paymentMethod = document.getElementById('txnPaymentMethod').value;
  const reference = document.getElementById('txnReference').value;
  const description = document.getElementById('txnDescription').value;
  
  if (!type || !category || !amount || !date) {
    showToast('Please fill all required fields', 'error');
    return;
  }
  
  transactions.push({id: nextTransactionId++, type, category, amount, date, paymentMethod, reference, description});
  
  closeModal();
  renderTransactionsTable();
  showToast('Transaction added successfully', 'success');
}

function deleteTransaction(id) {
  if (confirm('Are you sure you want to delete this transaction?')) {
    transactions = transactions.filter(t => t.id !== id);
    renderTransactionsTable();
    showToast('Transaction deleted successfully', 'success');
  }
}

// Orders
function renderOrdersTable() {
  const tbody = document.getElementById('ordersTableBody');
  if (!tbody) return;
  
  tbody.innerHTML = orders.map(order => `
    <tr>
      <td>${order.orderNumber}</td>
      <td>${order.customerName}</td>
      <td>${order.orderDate}</td>
      <td>${order.items.length} items</td>
      <td>$${order.total.toFixed(2)}</td>
      <td><span class="status-badge ${getStatusClass(order.paymentStatus === 'Paid' ? 'In Stock' : 'Low Stock')}">${order.paymentStatus}</span></td>
      <td><span class="status-badge ${getDeliveryStatusClass(order.deliveryStatus)}">${order.deliveryStatus}</span></td>
      <td>
        <div class="action-btns">
          <button class="action-btn view" onclick="viewOrder(${order.id})" title="View">
            <i class="fas fa-eye"></i>
          </button>
          <button class="action-btn" onclick="printInvoice(${order.id})" title="Print">
            <i class="fas fa-print"></i>
          </button>
          <button class="action-btn delete" onclick="deleteOrder(${order.id})" title="Delete">
            <i class="fas fa-trash"></i>
          </button>
        </div>
      </td>
    </tr>
  `).join('');
}

function getDeliveryStatusClass(status) {
  switch(status) {
    case 'Delivered': return 'status-success';
    case 'Shipped': return 'status-info';
    case 'Processing': return 'status-warning';
    case 'Pending': return 'status-danger';
    default: return 'status-info';
  }
}

function showAddOrderModal() {
  const modal = createModal('Create Order', `
    <form id="orderForm">
      <div class="form-group">
        <label class="form-label">Customer Name</label>
        <input type="text" class="form-control" id="orderCustomerName" required>
      </div>
      <div class="form-group">
        <label class="form-label">Customer Phone</label>
        <input type="tel" class="form-control" id="orderCustomerPhone" required>
      </div>
      <div class="form-group">
        <label class="form-label">Add Products</label>
        <select class="form-control" id="orderProductSelect">
          <option value="">Select a product</option>
          ${products.filter(p => p.quantity > 0).map(p => `<option value="${p.id}">${p.name} - $${p.unitPrice.toFixed(2)} (Stock: ${p.quantity})</option>`).join('')}
        </select>
        <button type="button" class="btn btn-secondary btn-sm" style="margin-top: 10px;" onclick="addProductToOrder()">Add Product</button>
      </div>
      <div class="form-group">
        <label class="form-label">Order Items</label>
        <table class="order-items-table" id="orderItemsTable">
          <thead>
            <tr>
              <th>Product</th>
              <th>Quantity</th>
              <th>Price</th>
              <th>Total</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody id="orderItemsBody"></tbody>
        </table>
      </div>
      <div class="form-group">
        <label class="form-label">Tax (%)</label>
        <input type="number" step="0.01" class="form-control" id="orderTax" value="9" oninput="calculateOrderTotal()">
      </div>
      <div class="form-group">
        <label class="form-label">Discount ($)</label>
        <input type="number" step="0.01" class="form-control" id="orderDiscount" value="0" oninput="calculateOrderTotal()">
      </div>
      <div class="form-group">
        <label class="form-label">Payment Status</label>
        <select class="form-control" id="orderPaymentStatus">
          <option value="Pending">Pending</option>
          <option value="Paid">Paid</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Delivery Date</label>
        <input type="date" class="form-control" id="orderDeliveryDate" required>
      </div>
      <div class="form-group">
        <h4>Total: $<span id="orderTotalDisplay">0.00</span></h4>
      </div>
    </form>
  `, () => saveOrder());
  
  // Initialize order items array
  window.currentOrderItems = [];
}

function addProductToOrder() {
  const selectEl = document.getElementById('orderProductSelect');
  const productId = parseInt(selectEl.value);
  
  if (!productId) {
    showToast('Please select a product', 'error');
    return;
  }
  
  const product = products.find(p => p.id === productId);
  if (!product) return;
  
  // Check if product already added
  const existingItem = window.currentOrderItems.find(item => item.productId === productId);
  if (existingItem) {
    showToast('Product already added', 'error');
    return;
  }
  
  window.currentOrderItems.push({
    productId: product.id,
    productName: product.name,
    price: product.unitPrice,
    quantity: 1,
    maxQuantity: product.quantity
  });
  
  renderOrderItems();
  calculateOrderTotal();
  selectEl.value = '';
}

function removeOrderItem(index) {
  window.currentOrderItems.splice(index, 1);
  renderOrderItems();
  calculateOrderTotal();
}

function updateOrderItemQuantity(index, quantity) {
  const item = window.currentOrderItems[index];
  if (quantity > item.maxQuantity) {
    showToast(`Only ${item.maxQuantity} units available`, 'error');
    return;
  }
  if (quantity < 1) return;
  
  item.quantity = quantity;
  renderOrderItems();
  calculateOrderTotal();
}

function renderOrderItems() {
  const tbody = document.getElementById('orderItemsBody');
  tbody.innerHTML = window.currentOrderItems.map((item, index) => `
    <tr>
      <td>${item.productName}</td>
      <td>
        <input type="number" min="1" max="${item.maxQuantity}" value="${item.quantity}" 
               style="width: 70px; padding: 5px;" 
               onchange="updateOrderItemQuantity(${index}, parseInt(this.value))">
      </td>
      <td>$${item.price.toFixed(2)}</td>
      <td>$${(item.price * item.quantity).toFixed(2)}</td>
      <td>
        <button type="button" class="action-btn delete" onclick="removeOrderItem(${index})">
          <i class="fas fa-trash"></i>
        </button>
      </td>
    </tr>
  `).join('');
}

function calculateOrderTotal() {
  const subtotal = window.currentOrderItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const taxRate = parseFloat(document.getElementById('orderTax')?.value || 0) / 100;
  const discount = parseFloat(document.getElementById('orderDiscount')?.value || 0);
  
  const tax = subtotal * taxRate;
  const total = subtotal + tax - discount;
  
  document.getElementById('orderTotalDisplay').textContent = total.toFixed(2);
}

function saveOrder() {
  const customerName = document.getElementById('orderCustomerName').value;
  const customerPhone = document.getElementById('orderCustomerPhone').value;
  const paymentStatus = document.getElementById('orderPaymentStatus').value;
  const deliveryDate = document.getElementById('orderDeliveryDate').value;
  
  if (!customerName || !customerPhone || window.currentOrderItems.length === 0) {
    showToast('Please fill all required fields and add at least one product', 'error');
    return;
  }
  
  const subtotal = window.currentOrderItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const taxRate = parseFloat(document.getElementById('orderTax').value) / 100;
  const discount = parseFloat(document.getElementById('orderDiscount').value);
  const tax = subtotal * taxRate;
  const total = subtotal + tax - discount;
  
  const orderNumber = `ORD-2025-${String(nextOrderId).padStart(3, '0')}`;
  const orderDate = new Date().toISOString().split('T')[0];
  
  const newOrder = {
    id: nextOrderId++,
    orderNumber,
    customerName,
    customerPhone,
    items: window.currentOrderItems.map(item => ({
      productName: item.productName,
      quantity: item.quantity,
      price: item.price
    })),
    subtotal,
    tax,
    discount,
    total,
    paymentStatus,
    deliveryStatus: 'Pending',
    orderDate,
    deliveryDate
  };
  
  // Update product quantities
  window.currentOrderItems.forEach(item => {
    const product = products.find(p => p.id === item.productId);
    if (product) {
      product.quantity -= item.quantity;
      if (product.quantity === 0) {
        product.status = 'Out of Stock';
      } else if (product.quantity < product.reorderLevel) {
        product.status = 'Low Stock';
      }
    }
  });
  
  orders.push(newOrder);
  
  closeModal();
  renderOrdersTable();
  renderProductsTable();
  updateDashboard();
  showToast('Order created successfully', 'success');
}

function viewOrder(id) {
  const order = orders.find(o => o.id === id);
  if (!order) return;
  
  const itemsHTML = order.items.map(item => `
    <tr>
      <td>${item.productName}</td>
      <td>${item.quantity}</td>
      <td>$${item.price.toFixed(2)}</td>
      <td>$${(item.price * item.quantity).toFixed(2)}</td>
    </tr>
  `).join('');
  
  createModal('Order Details', `
    <div>
      <p><strong>Order Number:</strong> ${order.orderNumber}</p>
      <p><strong>Customer:</strong> ${order.customerName}</p>
      <p><strong>Phone:</strong> ${order.customerPhone}</p>
      <p><strong>Order Date:</strong> ${order.orderDate}</p>
      <p><strong>Delivery Date:</strong> ${order.deliveryDate}</p>
      <p><strong>Payment Status:</strong> <span class="status-badge ${getStatusClass(order.paymentStatus === 'Paid' ? 'In Stock' : 'Low Stock')}">${order.paymentStatus}</span></p>
      <p><strong>Delivery Status:</strong> <span class="status-badge ${getDeliveryStatusClass(order.deliveryStatus)}">${order.deliveryStatus}</span></p>
      <hr>
      <h4>Items:</h4>
      <table class="order-items-table">
        <thead>
          <tr><th>Product</th><th>Quantity</th><th>Price</th><th>Total</th></tr>
        </thead>
        <tbody>${itemsHTML}</tbody>
      </table>
      <hr>
      <p><strong>Subtotal:</strong> $${order.subtotal.toFixed(2)}</p>
      <p><strong>Tax:</strong> $${order.tax.toFixed(2)}</p>
      <p><strong>Discount:</strong> $${order.discount.toFixed(2)}</p>
      <h3><strong>Total:</strong> $${order.total.toFixed(2)}</h3>
    </div>
  `, null, false);
}

function deleteOrder(id) {
  if (confirm('Are you sure you want to delete this order?')) {
    orders = orders.filter(o => o.id !== id);
    renderOrdersTable();
    showToast('Order deleted successfully', 'success');
  }
}

function printInvoice(id) {
  const order = orders.find(o => o.id === id);
  if (!order) return;
  
  const itemsHTML = order.items.map(item => `
    <tr>
      <td>${item.productName}</td>
      <td>${item.quantity}</td>
      <td>$${item.price.toFixed(2)}</td>
      <td>$${(item.price * item.quantity).toFixed(2)}</td>
    </tr>
  `).join('');
  
  const printContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Invoice - ${order.orderNumber}</title>
      <style>
        body { font-family: Arial, sans-serif; padding: 40px; }
        .invoice-header { display: flex; justify-content: space-between; margin-bottom: 30px; padding-bottom: 20px; border-bottom: 2px solid #333; }
        .company-name { font-size: 24px; font-weight: bold; color: #2563eb; }
        table { width: 100%; border-collapse: collapse; margin: 20px 0; }
        th, td { padding: 12px; text-align: left; border-bottom: 1px solid #ddd; }
        th { background: #f1f5f9; font-weight: 600; }
        .totals { text-align: right; margin-top: 20px; }
        .totals div { padding: 8px 0; }
        .grand-total { font-size: 20px; font-weight: bold; border-top: 2px solid #333; padding-top: 15px; margin-top: 10px; }
        .footer { text-align: center; margin-top: 40px; padding-top: 20px; border-top: 1px solid #ddd; color: #666; }
      </style>
    </head>
    <body>
      <div class="invoice-header">
        <div>
          <div class="company-name">Business 365</div>
          <p>Complete ERP Solution</p>
        </div>
        <div style="text-align: right;">
          <h2>INVOICE</h2>
          <p><strong>Invoice #:</strong> ${order.orderNumber}</p>
          <p><strong>Date:</strong> ${order.orderDate}</p>
        </div>
      </div>
      
      <div style="margin-bottom: 30px;">
        <h3>Bill To:</h3>
        <p><strong>${order.customerName}</strong></p>
        <p>Phone: ${order.customerPhone}</p>
      </div>
      
      <table>
        <thead>
          <tr>
            <th>Product</th>
            <th>Quantity</th>
            <th>Unit Price</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          ${itemsHTML}
        </tbody>
      </table>
      
      <div class="totals">
        <div><strong>Subtotal:</strong> $${order.subtotal.toFixed(2)}</div>
        <div><strong>Tax:</strong> $${order.tax.toFixed(2)}</div>
        <div><strong>Discount:</strong> -$${order.discount.toFixed(2)}</div>
        <div class="grand-total"><strong>Grand Total:</strong> $${order.total.toFixed(2)}</div>
      </div>
      
      <div class="footer">
        <p><strong>Payment Status:</strong> ${order.paymentStatus}</p>
        <p>Thank you for your business!</p>
      </div>
    </body>
    </html>
  `;
  
  const printWindow = window.open('', '', 'height=600,width=800');
  printWindow.document.write(printContent);
  printWindow.document.close();
  printWindow.focus();
  setTimeout(() => {
    printWindow.print();
    printWindow.close();
  }, 250);
}

// Transfers
function renderTransfersTable() {
  const tbody = document.getElementById('transfersTableBody');
  if (!tbody) return;
  
  tbody.innerHTML = transfers.map(transfer => `
    <tr>
      <td>${transfer.transferId}</td>
      <td>${transfer.productName}</td>
      <td>${transfer.sourceWarehouse}</td>
      <td>${transfer.destinationWarehouse}</td>
      <td>${transfer.quantity}</td>
      <td>${transfer.transferDate}</td>
      <td><span class="status-badge ${getTransferStatusClass(transfer.status)}">${transfer.status}</span></td>
      <td>${transfer.reason}</td>
      <td>
        <div class="action-btns">
          <button class="action-btn delete" onclick="deleteTransfer(${transfer.id})" title="Delete">
            <i class="fas fa-trash"></i>
          </button>
        </div>
      </td>
    </tr>
  `).join('');
}

function getTransferStatusClass(status) {
  switch(status) {
    case 'Completed': return 'status-success';
    case 'In Transit': return 'status-info';
    case 'Requested': return 'status-warning';
    default: return 'status-info';
  }
}

function showAddTransferModal() {
  const modal = createModal('Create Transfer', `
    <form id="transferForm">
      <div class="form-group">
        <label class="form-label">Product</label>
        <select class="form-control" id="transferProduct" required>
          <option value="">Select a product</option>
          ${products.filter(p => p.quantity > 0).map(p => `<option value="${p.id}">${p.name} (${p.warehouse} - Stock: ${p.quantity})</option>`).join('')}
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Source Warehouse</label>
        <select class="form-control" id="transferSource" required>
          ${warehouses.map(wh => `<option value="${wh}">${wh}</option>`).join('')}
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Destination Warehouse</label>
        <select class="form-control" id="transferDestination" required>
          ${warehouses.map(wh => `<option value="${wh}">${wh}</option>`).join('')}
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Quantity</label>
        <input type="number" min="1" class="form-control" id="transferQuantity" required>
      </div>
      <div class="form-group">
        <label class="form-label">Transfer Date</label>
        <input type="date" class="form-control" id="transferDate" required>
      </div>
      <div class="form-group">
        <label class="form-label">Status</label>
        <select class="form-control" id="transferStatus" required>
          <option value="Requested">Requested</option>
          <option value="In Transit">In Transit</option>
          <option value="Completed">Completed</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Reason</label>
        <textarea class="form-control" id="transferReason"></textarea>
      </div>
    </form>
  `, () => saveTransfer());
}

function saveTransfer() {
  const productId = parseInt(document.getElementById('transferProduct').value);
  const sourceWarehouse = document.getElementById('transferSource').value;
  const destinationWarehouse = document.getElementById('transferDestination').value;
  const quantity = parseInt(document.getElementById('transferQuantity').value);
  const transferDate = document.getElementById('transferDate').value;
  const status = document.getElementById('transferStatus').value;
  const reason = document.getElementById('transferReason').value;
  
  if (!productId || !sourceWarehouse || !destinationWarehouse || !quantity || !transferDate) {
    showToast('Please fill all required fields', 'error');
    return;
  }
  
  if (sourceWarehouse === destinationWarehouse) {
    showToast('Source and destination warehouses must be different', 'error');
    return;
  }
  
  const product = products.find(p => p.id === productId);
  if (!product) return;
  
  if (product.warehouse !== sourceWarehouse) {
    showToast('Product not available in selected source warehouse', 'error');
    return;
  }
  
  if (quantity > product.quantity) {
    showToast(`Only ${product.quantity} units available`, 'error');
    return;
  }
  
  const transferId = `TRF-2025-${String(nextTransferId).padStart(3, '0')}`;
  
  transfers.push({
    id: nextTransferId++,
    transferId,
    sourceWarehouse,
    destinationWarehouse,
    productName: product.name,
    quantity,
    transferDate,
    status,
    reason
  });
  
  closeModal();
  renderTransfersTable();
  showToast('Transfer created successfully', 'success');
}

function deleteTransfer(id) {
  if (confirm('Are you sure you want to delete this transfer?')) {
    transfers = transfers.filter(t => t.id !== id);
    renderTransfersTable();
    showToast('Transfer deleted successfully', 'success');
  }
}

// Reports
function generateReport() {
  const reportType = document.getElementById('reportType').value;
  const startDate = document.getElementById('reportStartDate').value;
  const endDate = document.getElementById('reportEndDate').value;
  
  let reportData = [];
  let headers = [];
  let summaryHTML = '';
  
  switch(reportType) {
    case 'inventory':
      headers = ['SKU', 'Product Name', 'Category', 'Quantity', 'Unit Price', 'Warehouse', 'Status'];
      reportData = products.map(p => ({
        SKU: p.sku,
        'Product Name': p.name,
        Category: p.category,
        Quantity: p.quantity,
        'Unit Price': p.unitPrice,
        Warehouse: p.warehouse,
        Status: p.status
      }));
      summaryHTML = `
        <div class="summary-item">
          <h4>${products.length}</h4>
          <p>Total Products</p>
        </div>
        <div class="summary-item">
          <h4>${products.filter(p => p.status === 'Low Stock').length}</h4>
          <p>Low Stock Items</p>
        </div>
        <div class="summary-item">
          <h4>${products.filter(p => p.status === 'Out of Stock').length}</h4>
          <p>Out of Stock</p>
        </div>
      `;
      break;
      
    case 'sales':
      headers = ['Order Number', 'Customer', 'Date', 'Items', 'Subtotal', 'Tax', 'Total', 'Status'];
      reportData = orders.map(o => ({
        'Order Number': o.orderNumber,
        Customer: o.customerName,
        Date: o.orderDate,
        Items: o.items.length,
        Subtotal: o.subtotal,
        Tax: o.tax,
        Total: o.total,
        Status: o.paymentStatus
      }));
      const totalSalesAmount = orders.reduce((sum, o) => sum + o.total, 0);
      summaryHTML = `
        <div class="summary-item">
          <h4>${orders.length}</h4>
          <p>Total Orders</p>
        </div>
        <div class="summary-item">
          <h4>$${totalSalesAmount.toFixed(2)}</h4>
          <p>Total Revenue</p>
        </div>
        <div class="summary-item">
          <h4>$${(totalSalesAmount / orders.length).toFixed(2)}</h4>
          <p>Average Order</p>
        </div>
      `;
      break;
      
    case 'financial':
      headers = ['Date', 'Type', 'Category', 'Amount', 'Payment Method', 'Reference'];
      reportData = transactions.map(t => ({
        Date: t.date,
        Type: t.type,
        Category: t.category,
        Amount: t.amount,
        'Payment Method': t.paymentMethod,
        Reference: t.reference
      }));
      const revenue = transactions.filter(t => t.type === 'Income').reduce((sum, t) => sum + t.amount, 0);
      const expenses = transactions.filter(t => t.type === 'Expense').reduce((sum, t) => sum + t.amount, 0);
      summaryHTML = `
        <div class="summary-item">
          <h4>$${revenue.toFixed(2)}</h4>
          <p>Total Revenue</p>
        </div>
        <div class="summary-item">
          <h4>$${expenses.toFixed(2)}</h4>
          <p>Total Expenses</p>
        </div>
        <div class="summary-item">
          <h4>$${(revenue - expenses).toFixed(2)}</h4>
          <p>Net Profit</p>
        </div>
      `;
      break;
      
    case 'hr':
      headers = ['Employee ID', 'Name', 'Department', 'Position', 'Email', 'Joining Date', 'Status'];
      reportData = employees.map(e => ({
        'Employee ID': e.employeeId,
        Name: e.name,
        Department: e.department,
        Position: e.position,
        Email: e.email,
        'Joining Date': e.joiningDate,
        Status: e.status
      }));
      summaryHTML = `
        <div class="summary-item">
          <h4>${employees.length}</h4>
          <p>Total Employees</p>
        </div>
        <div class="summary-item">
          <h4>${departments.length}</h4>
          <p>Departments</p>
        </div>
        <div class="summary-item">
          <h4>${employees.filter(e => e.status === 'Active').length}</h4>
          <p>Active Employees</p>
        </div>
      `;
      break;
      
    case 'orders':
      headers = ['Order Number', 'Customer', 'Phone', 'Date', 'Total', 'Payment Status', 'Delivery Status'];
      reportData = orders.map(o => ({
        'Order Number': o.orderNumber,
        Customer: o.customerName,
        Phone: o.customerPhone,
        Date: o.orderDate,
        Total: o.total,
        'Payment Status': o.paymentStatus,
        'Delivery Status': o.deliveryStatus
      }));
      summaryHTML = `
        <div class="summary-item">
          <h4>${orders.length}</h4>
          <p>Total Orders</p>
        </div>
        <div class="summary-item">
          <h4>${orders.filter(o => o.deliveryStatus === 'Pending').length}</h4>
          <p>Pending</p>
        </div>
        <div class="summary-item">
          <h4>${orders.filter(o => o.deliveryStatus === 'Delivered').length}</h4>
          <p>Delivered</p>
        </div>
      `;
      break;
      
    case 'marketing':
      headers = ['Campaign Name', 'Type', 'Target Audience', 'Start Date', 'End Date', 'Budget', 'Status'];
      reportData = campaigns.map(c => ({
        'Campaign Name': c.name,
        Type: c.type,
        'Target Audience': c.targetAudience,
        'Start Date': c.startDate,
        'End Date': c.endDate,
        Budget: c.budget,
        Status: c.status
      }));
      const totalBudget = campaigns.reduce((sum, c) => sum + c.budget, 0);
      summaryHTML = `
        <div class="summary-item">
          <h4>${campaigns.length}</h4>
          <p>Total Campaigns</p>
        </div>
        <div class="summary-item">
          <h4>$${totalBudget.toFixed(2)}</h4>
          <p>Total Budget</p>
        </div>
        <div class="summary-item">
          <h4>${campaigns.filter(c => c.status === 'Active').length}</h4>
          <p>Active Campaigns</p>
        </div>
      `;
      break;
  }
  
  // Store for export
  window.currentReportData = reportData;
  window.currentReportType = reportType;
  
  // Render summary
  document.getElementById('reportSummary').innerHTML = summaryHTML;
  
  // Render table
  const tableHead = document.getElementById('reportTableHead');
  const tableBody = document.getElementById('reportTableBody');
  
  tableHead.innerHTML = '<tr>' + headers.map(h => `<th>${h}</th>`).join('') + '</tr>';
  
  tableBody.innerHTML = reportData.map(row => {
    return '<tr>' + headers.map(header => {
      const value = row[header];
      return `<td>${typeof value === 'number' && header.toLowerCase().includes('price') || header.toLowerCase().includes('amount') || header.toLowerCase().includes('total') || header.toLowerCase().includes('budget') ? '$' + value.toFixed(2) : value}</td>`;
    }).join('') + '</tr>';
  }).join('');
}

function exportToExcel() {
  if (!window.currentReportData || window.currentReportData.length === 0) {
    showToast('Please generate a report first', 'error');
    return;
  }
  
  const ws = XLSX.utils.json_to_sheet(window.currentReportData);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Report');
  
  const reportType = window.currentReportType || 'report';
  const date = new Date().toISOString().split('T')[0];
  const filename = `${reportType}_Report_${date}.xlsx`;
  
  XLSX.writeFile(wb, filename);
  showToast('Report exported successfully', 'success');
}

function exportToPDF() {
  showToast('PDF export functionality would require a PDF library', 'info');
}

// Modal System
function createModal(title, content, onSave = null, showSaveButton = true) {
  const modalHTML = `
    <div class="modal-overlay" id="modalOverlay">
      <div class="modal">
        <div class="modal-header">
          <h3>${title}</h3>
          <button class="modal-close" onclick="closeModal()">&times;</button>
        </div>
        <div class="modal-body">
          ${content}
        </div>
        ${showSaveButton ? `
        <div class="modal-footer">
          <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
          <button class="btn btn-primary" id="modalSaveBtn">Save</button>
        </div>
        ` : `
        <div class="modal-footer">
          <button class="btn btn-secondary" onclick="closeModal()">Close</button>
        </div>
        `}
      </div>
    </div>
  `;
  
  document.getElementById('modalContainer').innerHTML = modalHTML;
  
  if (onSave && showSaveButton) {
    document.getElementById('modalSaveBtn').addEventListener('click', onSave);
  }
  
  // Close on overlay click
  document.getElementById('modalOverlay').addEventListener('click', function(e) {
    if (e.target === this) closeModal();
  });
}

function closeModal() {
  document.getElementById('modalContainer').innerHTML = '';
}

// Toast Notifications
function showToast(message, type = 'success') {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.className = 'toast ' + type;
  toast.classList.add('show');
  
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}