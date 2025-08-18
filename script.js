// Theme Toggle Functionality
document.addEventListener('DOMContentLoaded', function() {
    const themeToggle = document.getElementById('themeToggle');
    const lightIcon = document.getElementById('lightIcon');
    const darkIcon = document.getElementById('darkIcon');
    const body = document.body;
    
    // Check for saved theme preference or default to light mode
    const savedTheme = localStorage.getItem('theme') || 'light';
    
    // Apply saved theme on page load
    if (savedTheme === 'dark') {
        body.setAttribute('data-bs-theme', 'dark');
        lightIcon.classList.add('d-none');
        darkIcon.classList.remove('d-none');
    } else {
        body.setAttribute('data-bs-theme', 'light');
        lightIcon.classList.remove('d-none');
        darkIcon.classList.add('d-none');
    }
    
    // Theme toggle event listener
    themeToggle.addEventListener('click', function() {
        const currentTheme = body.getAttribute('data-bs-theme');
        
        if (currentTheme === 'dark') {
            // Switch to light mode
            body.setAttribute('data-bs-theme', 'light');
            lightIcon.classList.remove('d-none');
            darkIcon.classList.add('d-none');
            localStorage.setItem('theme', 'light');
        } else {
            // Switch to dark mode
            body.setAttribute('data-bs-theme', 'dark');
            lightIcon.classList.add('d-none');
            darkIcon.classList.remove('d-none');
            localStorage.setItem('theme', 'dark');
        }
    });
});

// Auto theme switcher for [data-bs-theme] on <html>
function setThemeBySystem() {
  const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.setAttribute('data-bs-theme', isDark ? 'dark' : 'light');
}
setThemeBySystem();
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', setThemeBySystem);


// Smooth scrolling for anchor links
document.addEventListener('DOMContentLoaded', function() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
});

// Navbar background change on scroll
document.addEventListener('DOMContentLoaded', function() {
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
});

// Animation on scroll (optional enhancement)
document.addEventListener('DOMContentLoaded', function() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements with fade-in animation
    const animatedElements = document.querySelectorAll('.service-card, .pricing-card, .contact-item');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// --- THEME MODE FIX ---
const themeToggleBtn = document.getElementById('themeToggle');
const lightIcon = document.getElementById('lightIcon');
const darkIcon = document.getElementById('darkIcon');

function applyTheme(theme) {
  document.documentElement.setAttribute('data-bs-theme', theme);
  if (lightIcon && darkIcon) {
    if (theme === 'dark') {
      lightIcon.classList.add('d-none');
      darkIcon.classList.remove('d-none');
    } else {
      lightIcon.classList.remove('d-none');
      darkIcon.classList.add('d-none');
    }
  }
}

function getPreferredTheme() {
  return localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
}

function setTheme(theme) {
  localStorage.setItem('theme', theme);
  applyTheme(theme);
}

// On load, set theme
applyTheme(getPreferredTheme());

// Listen for OS theme changes if user hasn't chosen
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
  if (!localStorage.getItem('theme')) {
    applyTheme(e.matches ? 'dark' : 'light');
  }
});

// Theme toggle button
if (themeToggleBtn) {
  themeToggleBtn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-bs-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    setTheme(next);
  });
}
// --- END THEME MODE FIX ---

// === ADMIN DASHBOARD FUNCTIONALITY ===

// Purchase tracking and subscription management functions
function exportPurchaseData() {
    // Simulate data export
    const data = [
        ['User', 'Package', 'Purchase Date', 'Start Date', 'End Date', 'Status', 'Revenue'],
        ['John Doe', 'Pro', '2024-12-15', '2025-01-01', '2025-12-31', 'Active', '$29,988'],
        ['Sarah Miller', 'Starter', '2024-11-28', '2024-12-01', '2025-05-31', 'Active', '$5,994'],
        ['Mike Johnson', 'Enterprise', '2024-12-08', '2024-12-15', '2025-12-14', 'Pending', '$59,988'],
        ['Alice Cooper', 'Pro', '2024-10-01', '2024-10-01', '2024-12-31', 'Expired', '$7,497']
    ];
    
    const csvContent = data.map(row => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'purchase_data_' + new Date().toISOString().split('T')[0] + '.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    
    // Show success message
    showNotification('Purchase data exported successfully!', 'success');
}

function refreshPurchaseData() {
    // Simulate data refresh
    showNotification('Refreshing purchase data...', 'info');
    
    setTimeout(() => {
        showNotification('Purchase data refreshed successfully!', 'success');
        // In a real application, this would reload the table data
    }, 1500);
}

function viewUserDetails(userId) {
    // Simulate opening user details modal
    showNotification(`Opening details for user ${userId}...`, 'info');
    
    // In a real application, this would open a modal with detailed user information
    setTimeout(() => {
        alert(`User Details for ${userId}:\n\n• Purchase History\n• Payment Methods\n• Subscription Timeline\n• Support Tickets\n• Usage Analytics`);
    }, 500);
}

function editSubscription(userId) {
    // Simulate opening subscription edit modal
    showNotification(`Opening subscription editor for user ${userId}...`, 'info');
    
    setTimeout(() => {
        const action = confirm(`Edit subscription for user ${userId}?\n\nOptions:\n• Change package\n• Modify dates\n• Update billing\n• Toggle auto-renewal\n\nProceed?`);
        if (action) {
            showNotification(`Subscription updated for user ${userId}`, 'success');
        }
    }, 500);
}

function cancelSubscription(userId) {
    // Simulate subscription cancellation
    const confirmed = confirm(`Are you sure you want to cancel the subscription for user ${userId}?\n\nThis action cannot be undone.`);
    
    if (confirmed) {
        showNotification(`Cancelling subscription for user ${userId}...`, 'warning');
        
        setTimeout(() => {
            showNotification(`Subscription cancelled for user ${userId}`, 'success');
            // In a real application, this would update the table row
        }, 1000);
    }
}

function activateSubscription(userId) {
    // Simulate subscription activation
    const confirmed = confirm(`Activate subscription for user ${userId}?\n\nThis will process the pending payment and start the subscription.`);
    
    if (confirmed) {
        showNotification(`Activating subscription for user ${userId}...`, 'info');
        
        setTimeout(() => {
            showNotification(`Subscription activated for user ${userId}`, 'success');
            // In a real application, this would update the table row
        }, 1500);
    }
}

function renewSubscription(userId) {
    // Simulate subscription renewal
    const confirmed = confirm(`Renew subscription for user ${userId}?\n\nThis will extend the subscription for another billing period.`);
    
    if (confirmed) {
        showNotification(`Processing renewal for user ${userId}...`, 'info');
        
        setTimeout(() => {
            showNotification(`Subscription renewed for user ${userId}`, 'success');
            // In a real application, this would update the table row
        }, 1500);
    }
}

function sendRenewalReminder(userId) {
    // Simulate sending renewal reminder
    showNotification(`Sending renewal reminder to user ${userId}...`, 'info');
    
    setTimeout(() => {
        showNotification(`Renewal reminder sent to user ${userId}`, 'success');
    }, 1000);
}

// Filter functionality
document.addEventListener('DOMContentLoaded', function() {
    const packageFilter = document.getElementById('packageFilter');
    const statusFilter = document.getElementById('statusFilter');
    const dateFilter = document.getElementById('dateFilter');
    const searchFilter = document.getElementById('searchFilter');
    const purchaseTable = document.getElementById('purchaseTable');
    
    if (packageFilter && statusFilter && dateFilter && searchFilter && purchaseTable) {
        // Add event listeners for filters
        [packageFilter, statusFilter, dateFilter, searchFilter].forEach(filter => {
            filter.addEventListener('change', applyFilters);
            filter.addEventListener('input', applyFilters);
        });
        
        function applyFilters() {
            const packageValue = packageFilter.value.toLowerCase();
            const statusValue = statusFilter.value.toLowerCase();
            const dateValue = dateFilter.value;
            const searchValue = searchFilter.value.toLowerCase();
            
            const rows = purchaseTable.querySelectorAll('tbody tr');
            
            rows.forEach(row => {
                const packageText = row.cells[1].textContent.toLowerCase();
                const statusText = row.cells[6].textContent.toLowerCase();
                const userText = row.cells[0].textContent.toLowerCase();
                const purchaseDate = row.cells[2].textContent;
                
                let showRow = true;
                
                // Package filter
                if (packageValue !== 'all' && !packageText.includes(packageValue)) {
                    showRow = false;
                }
                
                // Status filter
                if (statusValue !== 'all' && !statusText.includes(statusValue)) {
                    showRow = false;
                }
                
                // Search filter
                if (searchValue && !userText.includes(searchValue)) {
                    showRow = false;
                }
                
                // Date filter (basic implementation)
                if (dateValue && !purchaseDate.includes(dateValue.split('-')[0])) {
                    // Simple year matching - in real app would be more sophisticated
                    showRow = false;
                }
                
                row.style.display = showRow ? '' : 'none';
            });
            
            // Update showing count
            const visibleRows = Array.from(rows).filter(row => row.style.display !== 'none').length;
            const totalRows = rows.length;
            const showingText = document.querySelector('.small.text-muted');
            if (showingText) {
                showingText.textContent = `Showing ${visibleRows} of ${totalRows} users`;
            }
        }
    }
});

// Notification system
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    notification.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';
    
    notification.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 4 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 4000);
}

// Revenue chart interaction (basic hover effects)
document.addEventListener('DOMContentLoaded', function() {
    const chartBars = document.querySelectorAll('.chart-bar');
    
    chartBars.forEach(bar => {
        bar.style.cursor = 'pointer';
        bar.style.transition = 'all 0.3s ease';
        
        bar.addEventListener('mouseenter', function() {
            this.style.opacity = '0.8';
            this.style.transform = 'scale(1.05)';
            
            // Show tooltip if title attribute exists
            if (this.title) {
                showTooltip(this, this.title);
            }
        });
        
        bar.addEventListener('mouseleave', function() {
            this.style.opacity = '1';
            this.style.transform = 'scale(1)';
            hideTooltip();
        });
    });
});

// Simple tooltip system
let tooltip = null;

function showTooltip(element, text) {
    hideTooltip();
    
    tooltip = document.createElement('div');
    tooltip.className = 'tooltip-custom';
    tooltip.textContent = text;
    tooltip.style.cssText = `
        position: absolute;
        background: rgba(0,0,0,0.8);
        color: white;
        padding: 5px 10px;
        border-radius: 4px;
        font-size: 12px;
        z-index: 10000;
        pointer-events: none;
    `;
    
    document.body.appendChild(tooltip);
    
    const rect = element.getBoundingClientRect();
    tooltip.style.left = rect.left + rect.width / 2 - tooltip.offsetWidth / 2 + 'px';
    tooltip.style.top = rect.top - tooltip.offsetHeight - 5 + 'px';
}

function hideTooltip() {
    if (tooltip) {
        tooltip.remove();
        tooltip = null;
    }
}

// === NEW USER MANAGEMENT FUNCTIONALITY ===

// User management functions
function exportUserData() {
    const data = [
        ['Name', 'Email', 'Registration Date', 'Subscription Status', 'Last Activity'],
        ['John Doe', 'john.doe@example.com', '2025-01-15', 'Pro Plan', '2 hours ago'],
        ['Sarah Miller', 'sarah.m@company.com', '2025-01-14', 'Enterprise', '1 day ago'],
        ['Mike Johnson', 'mike.j@startup.io', '2025-01-13', 'No Subscription', '3 days ago']
    ];
    
    const csvContent = data.map(row => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'user_data_' + new Date().toISOString().split('T')[0] + '.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    
    showNotification('User data exported successfully!', 'success');
}

function refreshUserData() {
    showNotification('Refreshing user data...', 'info');
    setTimeout(() => {
        showNotification('User data refreshed successfully!', 'success');
    }, 1500);
}

function addNewUser() {
    const name = prompt('Enter user name:');
    const email = prompt('Enter user email:');
    
    if (name && email) {
        showNotification(`Adding new user: ${name}`, 'info');
        setTimeout(() => {
            showNotification(`User ${name} added successfully!`, 'success');
        }, 1000);
    }
}

function viewUser(userId) {
    showNotification(`Loading user details for ${userId}...`, 'info');
    setTimeout(() => {
        alert(`User Details for ${userId}:\n\n• Registration Date\n• Subscription History\n• Payment Methods\n• Activity Log\n• Support Tickets`);
    }, 500);
}

function editUser(userId) {
    showNotification(`Opening user editor for ${userId}...`, 'info');
    setTimeout(() => {
        const action = confirm(`Edit user ${userId}?\n\nOptions:\n• Update profile\n• Change subscription\n• Modify permissions\n• Reset password\n\nProceed?`);
        if (action) {
            showNotification(`User ${userId} updated successfully`, 'success');
        }
    }, 500);
}

function deleteUser(userId) {
    const confirmed = confirm(`Are you sure you want to delete user ${userId}?\n\nThis action cannot be undone and will remove all user data.`);
    
    if (confirmed) {
        showNotification(`Deleting user ${userId}...`, 'warning');
        setTimeout(() => {
            showNotification(`User ${userId} deleted successfully`, 'success');
        }, 1000);
    }
}

// === MESSAGE MANAGEMENT FUNCTIONALITY ===

// Sample messages data
const sampleMessages = [
    {
        id: 'MSG001',
        user: { name: 'Alex Brown', email: 'alex.brown@email.com', avatar: 'AB' },
        subject: 'Issues with Pro Plan Features',
        message: 'Hi, I\'m having trouble accessing the advanced analytics features in my Pro plan. Could you please help me resolve this issue?',
        timestamp: '2 hours ago',
        status: 'unread',
        priority: 'high'
    },
    {
        id: 'MSG002',
        user: { name: 'Lisa Wilson', email: 'lisa.w@business.com', avatar: 'LW' },
        subject: 'Billing Question - Enterprise Plan',
        message: 'I need clarification on the Enterprise plan billing cycle. When exactly will my next payment be processed?',
        timestamp: '4 hours ago',
        status: 'unread',
        priority: 'high'
    },
    {
        id: 'MSG003',
        user: { name: 'Robert Park', email: 'robert.park@tech.com', avatar: 'RP' },
        subject: 'Feature Request - API Integration',
        message: 'Would it be possible to add webhook support for real-time campaign updates? This would greatly improve our workflow.',
        timestamp: '1 day ago',
        status: 'replied',
        priority: 'medium'
    }
];

function populateMessages() {
    const messagesList = document.getElementById('messagesList');
    if (!messagesList) return;
    
    messagesList.innerHTML = '';
    
    sampleMessages.forEach(msg => {
        const statusBadge = msg.status === 'unread' ? 'bg-danger' : 
                           msg.status === 'replied' ? 'bg-success' : 'bg-secondary';
        const statusText = msg.status === 'unread' ? 'New' : 
                          msg.status === 'replied' ? 'Replied' : 'Read';
        
        const messageItem = document.createElement('div');
        messageItem.className = 'message-item p-3 mb-3 border rounded';
        messageItem.setAttribute('data-status', msg.status);
        
        messageItem.innerHTML = `
            <div class="d-flex align-items-start">
                <img src="https://via.placeholder.com/40x40/6366f1/ffffff?text=${msg.user.avatar}" alt="User" class="rounded-circle me-3" width="40" height="40">
                <div class="flex-grow-1">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <div class="fw-bold">${msg.user.name}</div>
                            <div class="small text-muted">${msg.user.email}</div>
                        </div>
                        <div class="text-end">
                            <span class="badge ${statusBadge}">${statusText}</span>
                            <div class="small text-muted">${msg.timestamp}</div>
                        </div>
                    </div>
                    <div class="mb-2">
                        <strong>Subject:</strong> ${msg.subject}
                    </div>
                    <div class="small text-muted mb-3">
                        ${msg.message}
                    </div>
                    <div class="d-flex gap-2">
                        <button class="btn btn-primary btn-sm" onclick="replyToMessage('${msg.id}')"><i class="bi bi-reply me-1"></i>Reply</button>
                        <button class="btn btn-outline-secondary btn-sm" onclick="markAsRead('${msg.id}')"><i class="bi bi-check me-1"></i>Mark Read</button>
                        <button class="btn btn-outline-danger btn-sm" onclick="deleteMessage('${msg.id}')"><i class="bi bi-trash me-1"></i>Delete</button>
                    </div>
                </div>
            </div>
        `;
        
        messagesList.appendChild(messageItem);
    });
}

function replyToMessage(messageId) {
    const message = sampleMessages.find(msg => msg.id === messageId);
    if (message) {
        const reply = prompt(`Reply to ${message.user.name}:\n\nSubject: Re: ${message.subject}\n\nEnter your reply:`);
        if (reply) {
            showNotification(`Reply sent to ${message.user.name}`, 'success');
            // Update message status to replied
            message.status = 'replied';
            populateMessages();
        }
    }
}

function markAsRead(messageId) {
    const message = sampleMessages.find(msg => msg.id === messageId);
    if (message) {
        message.status = 'read';
        showNotification('Message marked as read', 'success');
        populateMessages();
    }
}

function deleteMessage(messageId) {
    const confirmed = confirm('Are you sure you want to delete this message?');
    if (confirmed) {
        const index = sampleMessages.findIndex(msg => msg.id === messageId);
        if (index > -1) {
            sampleMessages.splice(index, 1);
            showNotification('Message deleted successfully', 'success');
            populateMessages();
        }
    }
}

function markAllAsRead() {
    sampleMessages.forEach(msg => {
        if (msg.status === 'unread') {
            msg.status = 'read';
        }
    });
    showNotification('All messages marked as read', 'success');
    populateMessages();
}

function viewConversation(messageId) {
    const message = sampleMessages.find(msg => msg.id === messageId);
    if (message) {
        showNotification(`Opening conversation thread for ${message.user.name}`, 'info');
        setTimeout(() => {
            alert(`Conversation Thread:\n\n${message.user.name}: ${message.message}\n\nAdmin: Thank you for your feedback. We'll implement this feature in our next update.\n\n${message.user.name}: That's great! Looking forward to it.`);
        }, 500);
    }
}

function archiveMessage(messageId) {
    const message = sampleMessages.find(msg => msg.id === messageId);
    if (message) {
        showNotification(`Message from ${message.user.name} archived`, 'info');
    }
}

// System alerts management
function clearAllAlerts() {
    const alerts = document.querySelectorAll('.alert');
    alerts.forEach(alert => {
        alert.remove();
    });
    showNotification('All alerts cleared', 'success');
}

// Purchase management functions
function viewPurchase(purchaseId) {
    showNotification(`Loading purchase details for ${purchaseId}...`, 'info');
    setTimeout(() => {
        alert(`Purchase Details for ${purchaseId}:\n\n• Transaction ID\n• Payment Method\n• Billing Address\n• Invoice History\n• Usage Analytics`);
    }, 500);
}

function editPurchase(purchaseId) {
    showNotification(`Opening purchase editor for ${purchaseId}...`, 'info');
    setTimeout(() => {
        const action = confirm(`Edit purchase ${purchaseId}?\n\nOptions:\n• Modify dates\n• Change package\n• Update billing\n• Adjust pricing\n\nProceed?`);
        if (action) {
            showNotification(`Purchase ${purchaseId} updated successfully`, 'success');
        }
    }, 500);
}

// Initialize admin dashboard features
document.addEventListener('DOMContentLoaded', function() {
    if (window.location.pathname.includes('admin-dashboard.html')) {
        // Populate messages on load
        populateMessages();
        
        // Add filter functionality for users table
        const userSearchFilter = document.getElementById('userSearchFilter');
        const userDateFilter = document.getElementById('userDateFilter');
        const userStatusFilter = document.getElementById('userStatusFilter');
        
        if (userSearchFilter && userDateFilter && userStatusFilter) {
            [userSearchFilter, userDateFilter, userStatusFilter].forEach(filter => {
                filter.addEventListener('change', applyUserFilters);
                filter.addEventListener('input', applyUserFilters);
            });
        }
        
        // Add filter functionality for messages
        const messageStatusFilter = document.getElementById('messageStatusFilter');
        const messagePriorityFilter = document.getElementById('messagePriorityFilter');
        const messageSearchFilter = document.getElementById('messageSearchFilter');
        
        if (messageStatusFilter && messagePriorityFilter && messageSearchFilter) {
            [messageStatusFilter, messagePriorityFilter, messageSearchFilter].forEach(filter => {
                filter.addEventListener('change', applyMessageFilters);
                filter.addEventListener('input', applyMessageFilters);
            });
        }
    }
});

function applyUserFilters() {
    const searchValue = document.getElementById('userSearchFilter').value.toLowerCase();
    const dateValue = document.getElementById('userDateFilter').value;
    const statusValue = document.getElementById('userStatusFilter').value.toLowerCase();
    
    const rows = document.querySelectorAll('#usersTable tbody tr');
    
    rows.forEach(row => {
        const userText = row.cells[1].textContent.toLowerCase();
        const statusText = row.cells[3].textContent.toLowerCase();
        const dateText = row.cells[2].textContent;
        
        let showRow = true;
        
        if (searchValue && !userText.includes(searchValue)) {
            showRow = false;
        }
        
        if (statusValue !== 'all') {
            if (statusValue === 'subscribed' && statusText.includes('no subscription')) {
                showRow = false;
            } else if (statusValue === 'unsubscribed' && !statusText.includes('no subscription')) {
                showRow = false;
            }
        }
        
        if (dateValue && !dateText.includes(dateValue.split('-')[0])) {
            showRow = false;
        }
        
        row.style.display = showRow ? '' : 'none';
    });
}

function applyMessageFilters() {
    const statusValue = document.getElementById('messageStatusFilter').value.toLowerCase();
    const priorityValue = document.getElementById('messagePriorityFilter').value.toLowerCase();
    const searchValue = document.getElementById('messageSearchFilter').value.toLowerCase();
    
    const messages = document.querySelectorAll('.message-item');
    
    messages.forEach(message => {
        const messageText = message.textContent.toLowerCase();
        const messageStatus = message.getAttribute('data-status');
        
        let showMessage = true;
        
        if (statusValue !== 'all' && messageStatus !== statusValue) {
            showMessage = false;
        }
        
        if (searchValue && !messageText.includes(searchValue)) {
            showMessage = false;
        }
        
        message.style.display = showMessage ? '' : 'none';
    });
}

// === END ADMIN DASHBOARD FUNCTIONALITY ===

// === USER DASHBOARD FUNCTIONALITY ===

// User subscription management functions
function refreshSubscriptionData() {
    showNotification('Refreshing subscription data...', 'info');
    
    setTimeout(() => {
        showNotification('Subscription data refreshed!', 'success');
        // In a real application, this would reload subscription data from backend
    }, 1500);
}

function renewSubscription() {
    const confirmed = confirm('Renew your subscription for another billing period?\n\nThis will extend your current plan and charge your payment method.');
    
    if (confirmed) {
        showNotification('Processing subscription renewal...', 'info');
        
        setTimeout(() => {
            showNotification('Subscription renewed successfully!', 'success');
            // In a real application, this would process the renewal
        }, 2000);
    }
}

function upgradeSubscription() {
    const confirmed = confirm('Upgrade to a higher plan?\n\nYou will be redirected to our pricing page to choose a new plan.');
    
    if (confirmed) {
        showNotification('Redirecting to upgrade options...', 'info');
        
        setTimeout(() => {
            window.location.href = 'pricing.html';
        }, 1000);
    }
}

function viewSubscriptionDetails() {
    // Simulate opening subscription details modal
    showNotification('Loading subscription details...', 'info');
    
    setTimeout(() => {
        alert(`Subscription Details:\n\n• Plan: Pro Plan\n• Status: Active\n• Purchase Date: Dec 15, 2024\n• Start Date: Jan 1, 2025\n• End Date: Dec 31, 2025\n• Auto-renewal: OFF\n• Payment Method: **** 1234\n• Next Billing: Dec 31, 2025`);
    }, 500);
}

function toggleAutoRenewal() {
    const currentStatus = document.getElementById('autoRenewalStatus')?.textContent || 'OFF';
    const newStatus = currentStatus === 'ON' ? 'OFF' : 'ON';
    
    const confirmed = confirm(`${newStatus === 'ON' ? 'Enable' : 'Disable'} auto-renewal?\n\n${newStatus === 'ON' ? 'Your subscription will automatically renew before expiration.' : 'You will need to manually renew your subscription.'}`);
    
    if (confirmed) {
        showNotification(`Auto-renewal ${newStatus === 'ON' ? 'enabled' : 'disabled'}`, 'success');
        
        // Update UI if elements exist
        const statusElement = document.getElementById('autoRenewalStatus');
        if (statusElement) {
            statusElement.textContent = newStatus;
            statusElement.className = `small fw-bold ${newStatus === 'ON' ? 'text-success' : 'text-muted'}`;
        }
    }
}

function renewExpiredSubscription() {
    const confirmed = confirm('Renew your expired subscription?\n\nThis will reactivate your plan and charge your payment method.');
    
    if (confirmed) {
        showNotification('Processing subscription renewal...', 'info');
        
        setTimeout(() => {
            showNotification('Subscription renewed and reactivated!', 'success');
            // In a real application, this would switch from expired to active state
            switchSubscriptionState('active');
        }, 2000);
    }
}

// Subscription state management
function switchSubscriptionState(state) {
    const noSubState = document.getElementById('noSubscriptionState');
    const activeState = document.getElementById('activeSubscriptionState');
    const expiredState = document.getElementById('expiredSubscriptionState');
    
    if (!noSubState || !activeState || !expiredState) return;
    
    // Hide all states
    noSubState.classList.add('d-none');
    activeState.classList.add('d-none');
    expiredState.classList.add('d-none');
    
    // Show appropriate state
    switch(state) {
        case 'none':
            noSubState.classList.remove('d-none');
            break;
        case 'active':
            activeState.classList.remove('d-none');
            populateActiveSubscriptionData();
            break;
        case 'expired':
            expiredState.classList.remove('d-none');
            break;
    }
}

// Populate subscription data (for demonstration)
function populateActiveSubscriptionData() {
    const elements = {
        planName: document.getElementById('planName'),
        planDescription: document.getElementById('planDescription'),
        planStatus: document.getElementById('planStatus'),
        daysLeft: document.getElementById('daysLeft'),
        monthlyPrice: document.getElementById('monthlyPrice'),
        timeProgress: document.getElementById('timeProgress'),
        timeProgressBar: document.getElementById('timeProgressBar'),
        startDate: document.getElementById('startDate'),
        endDate: document.getElementById('endDate'),
        campaignsUsed: document.getElementById('campaignsUsed'),
        campaignsProgressBar: document.getElementById('campaignsProgressBar'),
        apiCallsUsed: document.getElementById('apiCallsUsed'),
        apiCallsProgressBar: document.getElementById('apiCallsProgressBar'),
        autoRenewalStatus: document.getElementById('autoRenewalStatus')
    };
    
    // Sample data (in real app, this would come from backend)
    const subscriptionData = {
        planName: 'Pro Plan',
        planDescription: 'Perfect for growing businesses',
        status: 'Active',
        daysLeft: 355,
        monthlyPrice: '$2,499',
        timeProgress: 3, // 3% of subscription used
        startDate: 'Jan 1, 2025',
        endDate: 'Dec 31, 2025',
        campaignsUsed: 8,
        campaignsLimit: 15,
        apiCallsUsed: 2400,
        apiCallsLimit: 5000,
        autoRenewal: false
    };
    
    // Update elements if they exist
    if (elements.planName) elements.planName.textContent = subscriptionData.planName;
    if (elements.planDescription) elements.planDescription.textContent = subscriptionData.planDescription;
    if (elements.planStatus) elements.planStatus.textContent = subscriptionData.status;
    if (elements.daysLeft) elements.daysLeft.textContent = subscriptionData.daysLeft;
    if (elements.monthlyPrice) elements.monthlyPrice.textContent = subscriptionData.monthlyPrice;
    if (elements.timeProgress) elements.timeProgress.textContent = subscriptionData.timeProgress + '%';
    if (elements.timeProgressBar) elements.timeProgressBar.style.width = subscriptionData.timeProgress + '%';
    if (elements.startDate) elements.startDate.textContent = subscriptionData.startDate;
    if (elements.endDate) elements.endDate.textContent = subscriptionData.endDate;
    if (elements.campaignsUsed) elements.campaignsUsed.textContent = `${subscriptionData.campaignsUsed}/${subscriptionData.campaignsLimit}`;
    if (elements.campaignsProgressBar) elements.campaignsProgressBar.style.width = (subscriptionData.campaignsUsed / subscriptionData.campaignsLimit * 100) + '%';
    if (elements.apiCallsUsed) elements.apiCallsUsed.textContent = `${subscriptionData.apiCallsUsed.toLocaleString()}/${subscriptionData.apiCallsLimit.toLocaleString()}`;
    if (elements.apiCallsProgressBar) elements.apiCallsProgressBar.style.width = (subscriptionData.apiCallsUsed / subscriptionData.apiCallsLimit * 100) + '%';
    if (elements.autoRenewalStatus) {
        elements.autoRenewalStatus.textContent = subscriptionData.autoRenewal ? 'ON' : 'OFF';
        elements.autoRenewalStatus.className = `small fw-bold ${subscriptionData.autoRenewal ? 'text-success' : 'text-muted'}`;
    }
}

// Demo functions for testing different subscription states
function demoActiveSubscription() {
    switchSubscriptionState('active');
    showNotification('Demo: Showing active subscription state', 'info');
}

function demoExpiredSubscription() {
    switchSubscriptionState('expired');
    const expiredDateElement = document.getElementById('expiredDate');
    if (expiredDateElement) {
        expiredDateElement.textContent = 'Dec 31, 2024 (10 days ago)';
    }
    showNotification('Demo: Showing expired subscription state', 'warning');
}

function demoNoSubscription() {
    switchSubscriptionState('none');
    showNotification('Demo: Showing no subscription state', 'info');
}

// Initialize user dashboard on page load
document.addEventListener('DOMContentLoaded', function() {
    // Check if we're on the user dashboard page
    if (window.location.pathname.includes('user-dashboard.html')) {
        // Start with no subscription state (fresh start)
        switchSubscriptionState('none');
        
        // Add demo buttons for testing (remove in production)
        if (document.querySelector('.container')) {
            const demoControls = document.createElement('div');
            demoControls.className = 'position-fixed bottom-0 end-0 p-3';
            demoControls.style.zIndex = '1000';
            demoControls.innerHTML = `
                <div class="btn-group-vertical" role="group">
                    <button class="btn btn-sm btn-outline-secondary" onclick="demoNoSubscription()" title="Demo: No Subscription">No Sub</button>
                    <button class="btn btn-sm btn-outline-success" onclick="demoActiveSubscription()" title="Demo: Active Subscription">Active</button>
                    <button class="btn btn-sm btn-outline-danger" onclick="demoExpiredSubscription()" title="Demo: Expired Subscription">Expired</button>
                </div>
            `;
            document.body.appendChild(demoControls);
        }
    }
});

// === END USER DASHBOARD FUNCTIONALITY ===