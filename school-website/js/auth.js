// Authentication System using LocalStorage
// This simulates a backend database using browser's localStorage

// Initialize storage if not exists
function initializeStorage() {
    if (!localStorage.getItem('bfa_students')) {
        localStorage.setItem('bfa_students', JSON.stringify([]));
    }
    if (!localStorage.getItem('bfa_teachers')) {
        localStorage.setItem('bfa_teachers', JSON.stringify([]));
    }
    if (!localStorage.getItem('bfa_admins')) {
        // Add default admin account
        const defaultAdmins = [
            {
                email: 'admin@brightfutureacademy.edu.in',
                password: 'admin123',
                fullName: 'System Administrator',
                role: 'Super Admin',
                createdAt: new Date().toISOString()
            }
        ];
        localStorage.setItem('bfa_admins', JSON.stringify(defaultAdmins));
    }
}

// Student Signup Handler
function handleStudentSignup(event) {
    event.preventDefault();
    
    const form = event.target;
    const fullName = form.fullName.value.trim();
    const email = form.email.value.trim().toLowerCase();
    const rollNumber = form.rollNumber.value.trim();
    const studentClass = form.class.value;
    const password = form.password.value;
    const confirmPassword = form.confirmPassword.value;
    
    // Validation
    if (password !== confirmPassword) {
        alert('❌ Error!\n\nPasswords do not match. Please try again.');
        return false;
    }
    
    if (password.length < 6) {
        alert('❌ Error!\n\nPassword must be at least 6 characters long.');
        return false;
    }
    
    // Check if email already exists
    const students = JSON.parse(localStorage.getItem('bfa_students') || '[]');
    const emailExists = students.some(student => student.email === email);
    
    if (emailExists) {
        alert('❌ Error!\n\nThis email is already registered. Please use a different email or login.');
        return false;
    }
    
    // Check if roll number already exists
    const rollExists = students.some(student => student.rollNumber === rollNumber);
    
    if (rollExists) {
        alert('❌ Error!\n\nThis roll number is already registered. Please check your roll number.');
        return false;
    }
    
    // Create new student account
    const newStudent = {
        id: 'STU' + Date.now(),
        fullName: fullName,
        email: email,
        rollNumber: rollNumber,
        class: studentClass,
        password: password, // In production, this should be hashed
        createdAt: new Date().toISOString(),
        lastLogin: null
    };
    
    students.push(newStudent);
    localStorage.setItem('bfa_students', JSON.stringify(students));
    
    // Success message
    alert(`✅ Account Created Successfully!\n\nWelcome, ${fullName}!\n\nYour student account has been created.\n\nEmail: ${email}\nRoll Number: ${rollNumber}\nClass: ${studentClass}\n\nYou can now login with your email and password.`);
    
    // Redirect to login page
    window.location.href = 'student-login.html';
    
    return false;
}

// Teacher Signup Handler
function handleTeacherSignup(event) {
    event.preventDefault();
    
    const form = event.target;
    const fullName = form.fullName.value.trim();
    const email = form.email.value.trim().toLowerCase();
    const employeeId = form.employeeId.value.trim();
    const subject = form.subject.value;
    const phone = form.phone.value.trim();
    const password = form.password.value;
    const confirmPassword = form.confirmPassword.value;
    
    // Validation
    if (password !== confirmPassword) {
        alert('❌ Error!\n\nPasswords do not match. Please try again.');
        return false;
    }
    
    if (password.length < 6) {
        alert('❌ Error!\n\nPassword must be at least 6 characters long.');
        return false;
    }
    
    // Check if email already exists
    const teachers = JSON.parse(localStorage.getItem('bfa_teachers') || '[]');
    const emailExists = teachers.some(teacher => teacher.email === email);
    
    if (emailExists) {
        alert('❌ Error!\n\nThis email is already registered. Please use a different email or login.');
        return false;
    }
    
    // Check if employee ID already exists
    const empIdExists = teachers.some(teacher => teacher.employeeId === employeeId);
    
    if (empIdExists) {
        alert('❌ Error!\n\nThis employee ID is already registered. Please check your employee ID.');
        return false;
    }
    
    // Create new teacher account
    const newTeacher = {
        id: 'TCH' + Date.now(),
        fullName: fullName,
        email: email,
        employeeId: employeeId,
        subject: subject,
        phone: phone,
        password: password, // In production, this should be hashed
        createdAt: new Date().toISOString(),
        lastLogin: null
    };
    
    teachers.push(newTeacher);
    localStorage.setItem('bfa_teachers', JSON.stringify(teachers));
    
    // Success message
    alert(`✅ Account Created Successfully!\n\nWelcome, ${fullName}!\n\nYour teacher account has been created.\n\nEmail: ${email}\nEmployee ID: ${employeeId}\nSubject: ${subject}\n\nYou can now login with your email and password.`);
    
    // Redirect to login page
    window.location.href = 'teacher-login.html';
    
    return false;
}

// Student Login Handler
function handleStudentLogin(event) {
    event.preventDefault();
    
    const form = event.target;
    const username = form.querySelector('input[name="username"]').value.trim().toLowerCase();
    const password = form.querySelector('input[name="password"]').value;
    
    if (!username || !password) {
        alert('❌ Error!\n\nPlease enter both email/roll number and password.');
        return false;
    }
    
    // Get all students
    const students = JSON.parse(localStorage.getItem('bfa_students') || '[]');
    
    // Find student by email or roll number
    const student = students.find(s => 
        s.email.toLowerCase() === username || 
        s.rollNumber.toLowerCase() === username
    );
    
    if (!student) {
        alert('❌ Login Failed!\n\nNo account found with this email/roll number.\n\nPlease signup first or check your credentials.');
        return false;
    }
    
    // Check password
    if (student.password !== password) {
        alert('❌ Login Failed!\n\nIncorrect password. Please try again.');
        return false;
    }
    
    // Update last login
    student.lastLogin = new Date().toISOString();
    const studentIndex = students.findIndex(s => s.id === student.id);
    students[studentIndex] = student;
    localStorage.setItem('bfa_students', JSON.stringify(students));
    
    // Store session
    sessionStorage.setItem('loggedIn', 'true');
    sessionStorage.setItem('userType', 'student');
    sessionStorage.setItem('userId', student.id);
    sessionStorage.setItem('userName', student.fullName);
    sessionStorage.setItem('userEmail', student.email);
    sessionStorage.setItem('userClass', student.class);
    sessionStorage.setItem('userRollNumber', student.rollNumber);
    
    // Success message
    alert(`✅ Login Successful!\n\nWelcome back, ${student.fullName}!\n\nClass: ${student.class}\nRoll Number: ${student.rollNumber}\n\nRedirecting to your dashboard...`);
    
    // Redirect to dashboard
    window.location.href = 'student-dashboard.html';
    
    return false;
}

// Teacher Login Handler
function handleTeacherLogin(event) {
    event.preventDefault();
    
    const form = event.target;
    const username = form.querySelector('input[name="username"]').value.trim().toLowerCase();
    const password = form.querySelector('input[name="password"]').value;
    
    if (!username || !password) {
        alert('❌ Error!\n\nPlease enter both email/employee ID and password.');
        return false;
    }
    
    // Get all teachers
    const teachers = JSON.parse(localStorage.getItem('bfa_teachers') || '[]');
    
    // Find teacher by email or employee ID
    const teacher = teachers.find(t => 
        t.email.toLowerCase() === username || 
        t.employeeId.toLowerCase() === username
    );
    
    if (!teacher) {
        alert('❌ Login Failed!\n\nNo account found with this email/employee ID.\n\nPlease signup first or check your credentials.');
        return false;
    }
    
    // Check password
    if (teacher.password !== password) {
        alert('❌ Login Failed!\n\nIncorrect password. Please try again.');
        return false;
    }
    
    // Update last login
    teacher.lastLogin = new Date().toISOString();
    const teacherIndex = teachers.findIndex(t => t.id === teacher.id);
    teachers[teacherIndex] = teacher;
    localStorage.setItem('bfa_teachers', JSON.stringify(teachers));
    
    // Store session
    sessionStorage.setItem('loggedIn', 'true');
    sessionStorage.setItem('userType', 'teacher');
    sessionStorage.setItem('userId', teacher.id);
    sessionStorage.setItem('userName', teacher.fullName);
    sessionStorage.setItem('userEmail', teacher.email);
    sessionStorage.setItem('userSubject', teacher.subject);
    sessionStorage.setItem('userEmployeeId', teacher.employeeId);
    
    // Success message
    alert(`✅ Login Successful!\n\nWelcome back, ${teacher.fullName}!\n\nSubject: ${teacher.subject}\nEmployee ID: ${teacher.employeeId}\n\nRedirecting to your dashboard...`);
    
    // For now, show alert (teacher dashboard to be created)
    alert('Teacher Dashboard coming soon!\n\nYou are successfully logged in.');
    // window.location.href = 'teacher-dashboard.html';
    
    return false;
}

// Admin Login Handler
function handleAdminLogin(event) {
    event.preventDefault();
    
    const form = event.target;
    const username = form.querySelector('input[name="username"]').value.trim().toLowerCase();
    const password = form.querySelector('input[name="password"]').value;
    
    if (!username || !password) {
        alert('❌ Error!\n\nPlease enter both email and password.');
        return false;
    }
    
    // Get all admins
    const admins = JSON.parse(localStorage.getItem('bfa_admins') || '[]');
    
    // Find admin by email
    const admin = admins.find(a => a.email.toLowerCase() === username);
    
    if (!admin) {
        alert('❌ Login Failed!\n\nNo admin account found with this email.');
        return false;
    }
    
    // Check password
    if (admin.password !== password) {
        alert('❌ Login Failed!\n\nIncorrect password. Please try again.');
        return false;
    }
    
    // Store session
    sessionStorage.setItem('loggedIn', 'true');
    sessionStorage.setItem('userType', 'admin');
    sessionStorage.setItem('userName', admin.fullName);
    sessionStorage.setItem('userEmail', admin.email);
    sessionStorage.setItem('userRole', admin.role);
    
    // Success message
    alert(`✅ Login Successful!\n\nWelcome, ${admin.fullName}!\n\nRole: ${admin.role}\n\nRedirecting to admin dashboard...`);
    
    // For now, show alert (admin dashboard to be created)
    alert('Admin Dashboard coming soon!\n\nYou are successfully logged in.');
    // window.location.href = 'admin-dashboard.html';
    
    return false;
}

// Check if user is logged in
function checkLogin() {
    const isLoggedIn = sessionStorage.getItem('loggedIn');
    const userName = sessionStorage.getItem('userName');
    const userClass = sessionStorage.getItem('userClass');
    const userRollNumber = sessionStorage.getItem('userRollNumber');
    
    // If on dashboard page and not logged in, redirect to login
    if (!isLoggedIn && window.location.pathname.includes('dashboard')) {
        alert('⚠️ Access Denied!\n\nPlease login first to access the dashboard.');
        window.location.href = 'student-login.html';
        return;
    }
    
    // Update dashboard with user info
    if (isLoggedIn && userName) {
        // Update user name displays
        const userNameElements = document.querySelectorAll('.user-name-display');
        userNameElements.forEach(el => {
            el.textContent = userName;
        });
        
        // Update user info in sidebar if exists
        const userInfoDiv = document.querySelector('.sidebar-header p');
        if (userInfoDiv && userClass && userRollNumber) {
            userInfoDiv.innerHTML = `<p style="font-size: 0.9rem; opacity: 0.8;">Welcome,</p>
                <p style="font-weight: 600; font-size: 1.1rem;">${userName}</p>
                <p style="font-size: 0.85rem; opacity: 0.7;">Class ${userClass} | Roll No: ${userRollNumber}</p>`;
        }
    }
}

// Logout function
function handleLogout() {
    if (confirm('Are you sure you want to logout?')) {
        sessionStorage.clear();
        alert('✅ Logged out successfully!');
        window.location.href = 'index.html';
    }
}

// View all registered users (for debugging/admin)
function viewAllUsers() {
    const students = JSON.parse(localStorage.getItem('bfa_students') || '[]');
    const teachers = JSON.parse(localStorage.getItem('bfa_teachers') || '[]');
    const admins = JSON.parse(localStorage.getItem('bfa_admins') || '[]');
    
    console.log('=== ALL REGISTERED USERS ===');
    console.log('Students:', students);
    console.log('Teachers:', teachers);
    console.log('Admins:', admins);
}

// Clear all data (for testing purposes)
function clearAllData() {
    if (confirm('⚠️ WARNING!\n\nThis will delete all registered users.\n\nAre you sure?')) {
        localStorage.removeItem('bfa_students');
        localStorage.removeItem('bfa_teachers');
        localStorage.removeItem('bfa_admins');
        sessionStorage.clear();
        alert('All data cleared!');
        initializeStorage();
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeStorage();
    checkLogin();
    
    // Add event listeners to logout buttons
    const logoutButtons = document.querySelectorAll('.logout-btn, [href*="logout"]');
    logoutButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            handleLogout();
        });
    });
});
