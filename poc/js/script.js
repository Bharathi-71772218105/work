// Main script with jQuery for Assignment Management POC
$(document).ready(function() {
    let currentUser = null;
    let currentRole = null;
    
    // Init
    loadAuthState();
    setupEventListeners();
    generateCalendar();
    
    // Auth simulation with localStorage
    $('#login-form').submit(function(e) {
        e.preventDefault();
        const email = $('#email').val().toLowerCase();
        const password = $('#password').val();
        const role = $('input[name="role"]:checked').val();
        
        // Demo credentials
        const user = sampleData.users.find(u => u.email === email);
        if (user && password === 'pass') {
            currentUser = user;
            currentRole = role;
            localStorage.setItem('amsUser', JSON.stringify({email, role}));
            showNotification('Login successful!');
            showSection('dashboard');
        } else {
            showNotification('Invalid credentials. Try demo accounts.', 'error');
        }
    });
    
    $('#logout').click(function() {
        showConfirm('Logout?', 'Are you sure?', logout);
    });
    
    function logout() {
        currentUser = null;
        currentRole = null;
        localStorage.removeItem('amsUser');
        showSection('login-section');
        showNotification('Logged out.');
    }
    
    function loadAuthState() {
        const saved = localStorage.getItem('amsUser');
        if (saved) {
            const user = JSON.parse(saved);
            // Verify with sample data
            const match = sampleData.users.find(u => u.email === user.email);
            if (match) {
                currentUser = match;
                currentRole = user.role;
                $('#user-info').show();
                $('#current-role').text(match.name + ' (' + user.role + ')');
                $('#user-mgmt-link').toggle(user.role === 'admin');
                showSection('dashboard');
                loadDashboard();
                loadAssignments();
            }
        }
    }
    
    // Section switching
    $('.nav-link').click(function(e) {
        e.preventDefault();
        const section = $(this).data('section');
        showSection(section);
        updateBreadcrumb(section);
    });
    
    function showSection(sectionId) {
        $('.section').removeClass('active');
        $('#' + sectionId).addClass('active');
        $('.nav-link').removeClass('active');
        $('[data-section="' + sectionId + '"]').addClass('active');
    }
    
    // Dashboard
    function loadDashboard() {
        const stats = {
            student: [
                { title: 'Pending', num: 2, icon: 'fa-clock', color: 'warning' },
                { title: 'Submitted', num: 1, icon: 'fa-paper-plane', color: 'info' },
                { title: 'Overdue', num: 1, icon: 'fa-exclamation-triangle', color: 'danger' }
            ],
            faculty: [
                { title: 'To Grade', num: 3, icon: 'fa-edit', color: 'warning' },
                { title: 'Graded', num: 2, icon: 'fa-check', color: 'success' },
                { title: 'Courses', num: 2, icon: 'fa-book', color: 'primary' }
            ],
            admin: [
                { title: 'Total Users', num: 50, icon: 'fa-users', color: 'primary' },
                { title: 'Students', num: 30, icon: 'fa-user-graduate', color: 'info' },
                { title: 'Faculty', num: 20, icon: 'fa-chalkboard-teacher', color: 'success' }
            ]
        };
        
        const roleStats = stats[currentRole] || stats.student;
        let html = '';
        roleStats.forEach(stat => {
            html += `
                <div class="stat-card">
                    <i class="fas ${stat.icon} stat-icon ${stat.color}"></i>
                    <div class="stat-number">${stat.num}</div>
                    <div>${stat.title}</div>
                </div>
            `;
        });
        $('#stats-grid').html(html);
        $('#dash-title').text(currentRole.charAt(0).toUpperCase() + currentRole.slice(1) + ' Dashboard');
    }
    
    // Assignments List
    function loadAssignments() {
        let html = '';
        sampleData.assignments.forEach(assignment => {
            const isOverdue = new Date() > new Date(assignment.dueDate) && assignment.status === 'pending';
            const statusClass = isOverdue ? 'late' : assignment.status;
            const studentView = currentRole === 'student' ? 
                `<td><button class="action-btn btn-view" data-id="${assignment.id}">View</button>
                  ${assignment.status === 'pending' ? `<button class="action-btn btn-submit" data-id="${assignment.id}">Submit</button>` : ''}</td>` :
                `<td><button class="action-btn btn-grade" data-id="${assignment.id}">Grade</button></td>`;
            
            html += `
                <tr>
                    <td>${assignment.title}</td>
                    <td>${new Date(assignment.dueDate).toLocaleDateString()}</td>
                    <td><span class="status-badge status-${statusClass}">${assignment.status.toUpperCase()}</span></td>
                    ${studentView}
                </tr>
            `;
        });
        $('#assignments-table tbody').html(html);
        
        setupAssignmentListeners();
        setupFilters();
    }
    
    function setupAssignmentListeners() {
        $('.btn-view, .btn-submit, .btn-grade').click(function() {
            const id = $(this).data('id');
            showAssignmentDetail(id);
        });
    }
    
    // Filters
    function setupFilters() {
        $('#search-input').on('input', function() {
            const term = $(this).val().toLowerCase();
            $('#assignments-table tbody tr').each(function() {
                const text = $(this).text().toLowerCase();
                $(this).toggle(text.includes(term));
            });
        });
        
        $('#status-filter').change(function() {
            const status = $(this).val();
            $('#assignments-table tbody tr').each(function() {
                const badge = $(this).find('.status-badge');
                $(this).toggle(status === '' || badge.text().toLowerCase().includes(status));
            });
        });
    }
    
    // Assignment Detail Modal
    function showAssignmentDetail(id) {
        const assignment = sampleData.assignments.find(a => a.id == id);
        if (!assignment) return;
        
        $('#assignment-detail').html(`
            <h3>${assignment.title}</h3>
            <p><strong>Course:</strong> ${assignment.course}</p>
            <p><strong>Due:</strong> ${new Date(assignment.dueDate).toLocaleDateString()}</p>
            <p><strong>Status:</strong> <span class="status-badge status-${assignment.status}">${assignment.status}</span></p>
            <p>${assignment.description}</p>
            ${assignment.submittedBy ? `<p><strong>Submitted by:</strong> ${assignment.submittedBy}</p>` : ''}
            ${assignment.grade ? `<p><strong>Grade:</strong> ${assignment.grade}</p>` : ''}
            ${assignment.feedback ? `<p><strong>Feedback:</strong> ${assignment.feedback}</p>` : ''}
        `);
        
        window.currentAssignmentId = id;
        
        // Role-specific sections
        $('#submit-section').toggle(currentRole === 'student' && assignment.status === 'pending');
        $('#grading-section').toggle(currentRole === 'faculty' && ['submitted', 'pending'].includes(assignment.status));
        
        $('#assignment-modal').fadeIn();
    }

    
    $('.close, .modal').click(function(e) {
        if (e.target.classList.contains('modal') || $(e.target).hasClass('close')) {
            $('.modal').fadeOut();
        }
    });
    
    // Submit Assignment (simulate)
    $('#submit-assignment').click(function() {
        const file = $('#file-upload')[0].files[0];
        if (file) {
            const progress = $('#progress-bar .progress-fill');
            let width = 0;
            const interval = setInterval(() => {
                width += 10;
                progress.css('width', width + '%');
                if (width >= 100) {
                    clearInterval(interval);
                    sampleData.assignments.find(a => a.id == currentAssignmentId).status = 'submitted';
                    sampleData.assignments.find(a => a.id == currentAssignmentId).submittedBy = currentUser.name;
                    showNotification('Assignment submitted!');
                    loadAssignments();
                    $('.modal').fadeOut();
                }
            }, 200);
        }
    });
    
    // Grading
    $('#grade-assignment').click(function() {
        const grade = $('#grade-select').val();
        const feedback = $('#feedback').val();
        if (grade) {
            sampleData.assignments.find(a => a.id == currentAssignmentId).grade = grade;
            sampleData.assignments.find(a => a.id == currentAssignmentId).status = 'graded';
            sampleData.assignments.find(a => a.id == currentAssignmentId).feedback = feedback;
            showNotification('Assignment graded!');
            loadAssignments();
            $('.modal').fadeOut();
        }
    });
    
    // Calendar
    function generateCalendar() {
        const today = new Date();
        const year = today.getFullYear();
        const month = today.getMonth();
        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        
        let html = '';
        // Weekday headers
        const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        weekdays.forEach(day => {
            html += `<div class="calendar-day-header">${day}</div>`;
        });
        
        // Empty days
        for (let i = 0; i < firstDay; i++) {
            html += '<div class="calendar-day empty"></div>';
        }
        
        // Days
        for (let day = 1; day <= daysInMonth; day++) {
            const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            const events = sampleData.calendarEvents.filter(e => e.date === dateStr);
            let eventsHtml = '';
            events.forEach(event => {
                eventsHtml += `<div class="calendar-event">${event.title}</div>`;
            });
            
            const isToday = day === today.getDate() && month === today.getMonth() && year === today.getFullYear();
            html += `
                <div class="calendar-day ${isToday ? 'today' : ''}" data-date="${dateStr}">
                    <div class="day-number">${day}</div>
                    ${eventsHtml}
                </div>
            `;
        }
        
        $('#calendar-grid').html(html);
        
        $('.calendar-day:not(.empty)').click(function() {
            const date = $(this).data('date');
            const events = sampleData.calendarEvents.filter(e => e.date === date);
            if (events.length > 0) {
                alert(`Events on ${date}:\n${events.map(e => e.title).join('\n')}`);
            }
        });
    }
    
    // User Management (Admin)
    if (currentRole === 'admin') {
        loadUsers();
    }
    
    function loadUsers() {
        let html = '';
        sampleData.users.forEach(user => {
            html += `
                <tr>
                    <td>${user.name}</td>
                    <td>${user.email}</td>
                    <td><span class="status-badge status-${user.role}">${user.role}</span></td>
                    <td>
                        <button class="action-btn btn-edit">Edit</button>
                        <button class="action-btn btn-delete" data-id="${user.id}">Delete</button>
                    </td>
                </tr>
            `;
        });
        $('#users-table tbody').html(html);
    }
    
    // Hamburger menu
    $('#hamburger').click(function() {
        $('#nav-menu').toggleClass('active');
    });
    
    // Drag & Drop
    const dragDrop = $('#drag-drop');
    dragDrop.on('dragover dragenter', function(e) {
        e.preventDefault();
        e.stopPropagation();
        $(this).addClass('dragover');
    }).on('dragleave dragend', function(e) {
        e.preventDefault();
        e.stopPropagation();
        $(this).removeClass('dragover');
    }).on('drop', function(e) {
        e.preventDefault();
        e.stopPropagation();
        $(this).removeClass('dragover');
        const files = e.originalEvent.dataTransfer.files;
        if (files.length) {
            $('#file-upload').prop('files', files);
        }
    });
    
    // Confirm Modal
    function showConfirm(title, text, callback) {
        $('#confirm-title').text(title);
        $('#confirm-text').text(text);
        $('#confirm-modal').fadeIn();
        $('#confirm-yes').off('click').click(function() {
            $('#confirm-modal').fadeOut();
            callback();
        });
        $('#confirm-no').click(function() {
            $('#confirm-modal').fadeOut();
        });
    }
    
    // Notifications
    function showNotification(message, type = 'success') {
        const toast = $(`
            <div class="toast ${type}">
                <i class="fas fa-${type === 'error' ? 'exclamation-triangle' : 'check-circle'}"></i>
                ${message}
            </div>
        `);
        $('#toast-container').append(toast);
        toast.addClass('show');
        setTimeout(() => {
            toast.removeClass('show');
            setTimeout(() => toast.remove(), 300);
        }, 4000);
    }
    
    // Breadcrumb
    function updateBreadcrumb(section) {
        const crumbs = {
            dashboard: 'Dashboard',
            assignments: 'Assignments',
            calendar: 'Calendar',
            users: 'User Management'
        };
        $('#breadcrumb').html(`<a href="#">Home</a> > ${crumbs[section] || section}`).show();
    }
    
    // Simulated real-time notifications
    setInterval(() => {
        if (currentRole === 'student') {
            const overdue = sampleData.assignments.find(a => isOverdue(a.dueDate));
            if (overdue && Math.random() < 0.1) {
                showNotification(`Assignment "${overdue.title}" is overdue!`, 'error');
            }
        }
    }, 30000);
    
    // ARIA & Keyboard
    $('button, input, select, a').attr('tabindex', '0');
    $(document).keydown(function(e) {
        if (e.key === 'Escape') {
            $('.modal').fadeOut();
        }
    });
    
// Global var for current assignment
    window.currentAssignmentId = 0;
    
    // In showAssignmentDetail add:
    // window.currentAssignmentId = id;
    
    // Initial loads
    updateBreadcrumb('login-section');
});

// Helper: isOverdue
function isOverdue(dueDateStr) {
    const due = new Date(dueDateStr);
    const now = new Date();
    now.setHours(0,0,0,0);
    due.setHours(0,0,0,0);
    return now > due;
}

// Add status class to data.js helper if needed
