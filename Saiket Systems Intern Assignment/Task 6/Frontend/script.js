// Full Stack User Management System - Frontend JavaScript

const API_BASE = '/api/users';
let currentEditId = null;

// DOM Elements
const userForm = document.getElementById('userForm');
const formTitle = document.getElementById('formTitle');
const submitBtn = document.getElementById('submitBtn');
const cancelBtn = document.getElementById('cancelBtn');
const formMessage = document.getElementById('formMessage');
const usersTableBody = document.getElementById('usersTableBody');
const loading = document.getElementById('loading');
const noUsers = document.getElementById('noUsers');

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    loadUsers();
    setupEventListeners();
});

// Event Listeners
function setupEventListeners() {
    userForm.addEventListener('submit', handleFormSubmit);
    cancelBtn.addEventListener('click', resetForm);
}

// Load all users from API
async function loadUsers() {
    showLoading(true);
    try {
        const response = await fetch(API_BASE);
        const result = await response.json();
        
        if (result.success) {
            displayUsers(result.data);
        } else {
            showMessage('Error loading users', 'danger');
        }
    } catch (error) {
        showMessage('Failed to connect to server', 'danger');
        console.error('Error:', error);
    }
    showLoading(false);
}

// Display users in table
function displayUsers(users) {
    if (users.length === 0) {
        usersTableBody.innerHTML = '';
        noUsers.style.display = 'block';
        return;
    }
    
    noUsers.style.display = 'none';
    usersTableBody.innerHTML = users.map(user => `
        <tr class="fade-in">
            <td>${user.id}</td>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${user.age}</td>
            <td>${new Date(user.created_at).toLocaleDateString()}</td>
            <td>
                <div class="btn-group" role="group">
                    <button class="btn btn-warning btn-sm" onclick="editUser(${user.id})">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                    <button class="btn btn-danger btn-sm" onclick="deleteUser(${user.id})">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

// Handle form submission (Add/Update)
async function handleFormSubmit(e) {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('name').value.trim(),
        email: document.getElementById('email').value.trim(),
        age: parseInt(document.getElementById('age').value)
    };
    
    // Client-side validation
    if (!validateForm(formData)) return;
    
    try {
        let response;
        if (currentEditId) {
            // Update user
            response = await fetch(`${API_BASE}/${currentEditId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
        } else {
            // Create user
            response = await fetch(API_BASE, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
        }
        
        const result = await response.json();
        
        if (result.success) {
            showMessage(
                currentEditId ? 'User updated successfully!' : 'User created successfully!', 
                'success'
            );
            resetForm();
            loadUsers();
        } else {
            showMessage(result.message || result.errors?.join(', '), 'danger');
        }
    } catch (error) {
        showMessage('Failed to save user', 'danger');
        console.error('Error:', error);
    }
}

// Edit user
async function editUser(id) {
    try {
        const response = await fetch(`${API_BASE}/${id}`);
        const result = await response.json();
        
        if (result.success) {
            const user = result.data;
            document.getElementById('userId').value = user.id;
            document.getElementById('name').value = user.name;
            document.getElementById('email').value = user.email;
            document.getElementById('age').value = user.age;
            
            currentEditId = id;
            formTitle.textContent = 'Edit User';
            submitBtn.innerHTML = '<i class="fas fa-save"></i> Update';
            cancelBtn.style.display = 'inline-block';
            
            // Scroll to form
            document.querySelector('.card').scrollIntoView({ behavior: 'smooth' });
        } else {
            showMessage('Failed to load user data', 'danger');
        }
    } catch (error) {
        showMessage('Failed to load user data', 'danger');
        console.error('Error:', error);
    }
}

// Delete user
function deleteUser(id) {
    const modal = new bootstrap.Modal(document.getElementById('deleteModal'));
    modal.show();
    
    document.getElementById('confirmDelete').onclick = async () => {
        try {
            const response = await fetch(`${API_BASE}/${id}`, {
                method: 'DELETE'
            });
            
            const result = await response.json();
            
            if (result.success) {
                showMessage('User deleted successfully!', 'success');
                loadUsers();
                modal.hide();
            } else {
                showMessage('Failed to delete user', 'danger');
            }
        } catch (error) {
            showMessage('Failed to delete user', 'danger');
            console.error('Error:', error);
        }
    };
}

// Reset form to add mode
function resetForm() {
    userForm.reset();
    currentEditId = null;
    formTitle.textContent = 'Add New User';
    submitBtn.innerHTML = '<i class="fas fa-plus"></i> Add';
    cancelBtn.style.display = 'none';
    clearMessage();
}

// Form validation
function validateForm(data) {
    if (data.name.length < 2) {
        showMessage('Name must be at least 2 characters', 'danger');
        return false;
    }
    
    if (!/\S+@\S+\.\S+/.test(data.email)) {
        showMessage('Please enter a valid email address', 'danger');
        return false;
    }
    
    if (data.age < 1 || data.age > 120) {
        showMessage('Age must be between 1 and 120', 'danger');
        return false;
    }
    
    return true;
}

// Show loading spinner
function showLoading(show) {
    loading.style.display = show ? 'block' : 'none';
}

// Show message
function showMessage(message, type) {
    formMessage.innerHTML = `
        <div class="alert alert-${type} alert-dismissible fade show" role="alert">
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `;
    
    // Auto-hide success messages
    if (type === 'success') {
        setTimeout(clearMessage, 3000);
    }
}

// Clear message
function clearMessage() {
    formMessage.innerHTML = '';
}