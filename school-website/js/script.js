// Navigation scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle) {
    menuToggle.addEventListener('click', function() {
        menuToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });
}

// Close mobile menu when clicking outside
document.addEventListener('click', function(event) {
    if (!event.target.closest('.navbar') && navLinks && navLinks.classList.contains('active')) {
        menuToggle.classList.remove('active');
        navLinks.classList.remove('active');
    }
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Form validation
function validateForm(formId) {
    const form = document.getElementById(formId);
    if (!form) return false;
    
    const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.classList.add('error');
        } else {
            input.classList.remove('error');
        }
    });
    
    return isValid;
}

// Animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements with animation
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.highlight-card, .testimonial-card, .quick-link-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
});

// Test Login Credentials
const testCredentials = {
    student: [
        { username: '2024101', altUsername: 'rahul.kumar', password: 'student123', name: 'Rahul Kumar', class: '10-A' },
        { username: '2024202', altUsername: 'priya.sharma', password: 'student123', name: 'Priya Sharma', class: '12-B' },
        { username: '2024303', altUsername: 'amit.singh', password: 'student123', name: 'Amit Singh', class: '9-C' }
    ],
    teacher: [
        { username: 'TCH001', altUsername: 'rajesh.verma@bfa.edu.in', password: 'teacher123', name: 'Mr. Rajesh Verma', subject: 'Mathematics' },
        { username: 'TCH002', altUsername: 'meena.gupta@bfa.edu.in', password: 'teacher123', name: 'Mrs. Meena Gupta', subject: 'English' },
        { username: 'TCH003', altUsername: 'suresh.kumar@bfa.edu.in', password: 'teacher123', name: 'Mr. Suresh Kumar', subject: 'Science' }
    ],
    admin: [
        { username: 'admin', altUsername: 'superadmin', password: 'admin123', name: 'System Administrator', role: 'Super Admin' },
        { username: 'principal', altUsername: 'dr.rajesh.kumar', password: 'principal123', name: 'Dr. Rajesh Kumar', role: 'Principal' },
        { username: 'admission', altUsername: 'admission.officer', password: 'admission123', name: 'Admission Officer', role: 'Admission' }
    ]
};

// Login form handler with test credentials
function handleLogin(event, portalType) {
    event.preventDefault();
    
    const form = event.target;
    const username = form.querySelector('input[name="username"]').value.trim();
    const password = form.querySelector('input[name="password"]').value;
    
    // Check if credentials are empty
    if (!username || !password) {
        alert('Please enter both username and password');
        return false;
    }
    
    // Get credentials for the portal type
    const credentials = testCredentials[portalType];
    
    // Check if credentials match
    const user = credentials.find(cred => 
        (cred.username.toLowerCase() === username.toLowerCase() || 
         cred.altUsername.toLowerCase() === username.toLowerCase()) && 
        cred.password === password
    );
    
    if (user) {
        // Store user info in session storage
        sessionStorage.setItem('loggedIn', 'true');
        sessionStorage.setItem('userType', portalType);
        sessionStorage.setItem('userName', user.name);
        sessionStorage.setItem('userId', user.username);
        
        // Success message
        alert(`✓ Login Successful!\n\nWelcome, ${user.name}!\n\nRedirecting to ${portalType} dashboard...`);
        
        // Redirect based on portal type
        if (portalType === 'student') {
            window.location.href = 'student-dashboard.html';
        } else if (portalType === 'teacher') {
            // Create teacher dashboard if needed, for now show alert
            alert('Teacher dashboard coming soon! (teacher-dashboard.html)');
            // window.location.href = 'teacher-dashboard.html';
        } else if (portalType === 'admin') {
            // Create admin dashboard if needed
            alert('Admin dashboard coming soon! (admin-dashboard.html)');
            // window.location.href = 'admin-dashboard.html';
        }
    } else {
        // Failed login
        alert('✗ Login Failed!\n\nInvalid username or password.\n\nPlease check LOGIN_CREDENTIALS.md for test credentials.');
    }
    
    return false;
}

// Check if user is logged in (for dashboard pages)
function checkLogin() {
    const isLoggedIn = sessionStorage.getItem('loggedIn');
    const userName = sessionStorage.getItem('userName');
    
    if (!isLoggedIn && window.location.pathname.includes('dashboard')) {
        alert('Please login first!');
        window.location.href = 'student-login.html';
    }
    
    // Display user name if logged in
    if (isLoggedIn && userName) {
        const userNameElements = document.querySelectorAll('.user-name-display');
        userNameElements.forEach(el => {
            el.textContent = userName;
        });
    }
}

// Logout function
function handleLogout() {
    if (confirm('Are you sure you want to logout?')) {
        sessionStorage.clear();
        alert('Logged out successfully!');
        window.location.href = 'index.html';
    }
}

// Run on page load
document.addEventListener('DOMContentLoaded', function() {
    checkLogin();
});

// Admission form handler
function handleAdmission(event) {
    event.preventDefault();
    
    if (!validateForm('admissionForm')) {
        alert('Please fill in all required fields');
        return false;
    }
    
    alert('Admission form submitted successfully! We will contact you soon.');
    event.target.reset();
    return false;
}

// Contact form handler
function handleContact(event) {
    event.preventDefault();
    
    if (!validateForm('contactForm')) {
        alert('Please fill in all required fields');
        return false;
    }
    
    alert('Thank you for contacting us! We will get back to you soon.');
    event.target.reset();
    return false;
}

// File upload preview
function handleFileUpload(input) {
    const file = input.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const preview = document.getElementById('filePreview');
            if (preview) {
                preview.innerHTML = `<p>Selected: ${file.name}</p>`;
            }
        };
        reader.readAsDataURL(file);
    }
}

// Dashboard functions
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    if (sidebar) {
        sidebar.classList.toggle('collapsed');
    }
}

function loadDashboardSection(section) {
    const contentArea = document.getElementById('dashboardContent');
    if (contentArea) {
        contentArea.innerHTML = `<h2>Loading ${section}...</h2>`;
        // Load section content dynamically
    }
}

// Attendance management
function markAttendance(studentId, status) {
    console.log(`Marking ${status} for student ${studentId}`);
    // Send to backend
}

// Marks entry
function saveMarks(formData) {
    console.log('Saving marks:', formData);
    // Send to backend
}

// Notice upload
function uploadNotice(formData) {
    console.log('Uploading notice:', formData);
    // Send to backend
}
