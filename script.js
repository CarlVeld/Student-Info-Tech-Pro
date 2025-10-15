let currentUser = null;
let userRole = null;

// Show Login Modal
function showLogin(role) {
    userRole = role;
    document.getElementById('loginTitle').textContent = role.charAt(0).toUpperCase() + role.slice(1) + ' Login';
    const modal = document.getElementById('loginModal');
    modal.style.display = 'flex';
    modal.setAttribute('aria-hidden', 'false');
}

// Close Login Modal
function closeLogin() {
    const modal = document.getElementById('loginModal');
    modal.style.display = 'none';
    modal.setAttribute('aria-hidden', 'true');
    // Clear any previous error
    document.getElementById('loginError').textContent = '';
    // Clear inputs
    document.getElementById('loginForm').reset();
}

// Login Form Submit
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = this.querySelector('input[type="email"]').value;
    const password = this.querySelector('input[type="password"]').value;

    // Demo credentials
    if (userRole === 'student' && email === 'student@school.ph' && password === 'ICTPROG') {
        currentUser = email;
        // Redirect student to lesson dashboard
        window.location.href = "student_index.html";
    } 
    else if (userRole === 'teacher' && email === 'teacher@deped.gov.ph' && password === 'AdministrationICT2025') {
        currentUser = email;
        // Redirect teacher to teacher dashboard page
        window.location.href = "teacher_index.html";
    } 
    else {
        document.getElementById('loginError').textContent =
            'Invalid credentials. Try demo: student@school.ph / ICTPROG (Student) or teacher@deped.gov.ph / AdministrationICT2025 (Teacher)';
    }
});

// Fill Demo Credentials
function fillDemo() {
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');

    if (userRole === 'student') {
        emailInput.value = 'student@school.ph';
        passwordInput.value = 'ICTPROG';
    } else if (userRole === 'teacher') {
        emailInput.value = 'teacher@deped.gov.ph';
        passwordInput.value = 'AdministrationICT2025';
    }
}

// Access Tutorial (simulated)
function accessTutorial(topic) {
    if (!currentUser) {
        alert('Please login as a student first!');
        showLogin('student');
        return;
    }
    alert(`Opening ${topic} tutorial! (In full site, this would load interactive content.)`);
}

// Open Chat
function openChat() {
    if (!currentUser) {
        alert('Please login first!');
        return;
    }
    document.getElementById('chatRole').textContent = `Role: ${userRole.charAt(0).toUpperCase() + userRole.slice(1)}`;
    document.getElementById('chatMessages').innerHTML = '<p>Welcome to Live Chat! Ask your ICT question.</p>';
    document.getElementById('chatModal').style.display = 'flex';
}

// Close Chat
function closeChat() {
    document.getElementById('chatModal').style.display = 'none';
}

// Send Message (Demo Simulation)
function sendMessage() {
    const input = document.getElementById('chatInput');
    const msg = input.value.trim();
    if (!msg) return;

    const messages = document.getElementById('chatMessages');
    const userMsg = document.createElement('p');
    userMsg.innerHTML = `<strong>${userRole}:</strong> ${msg}`;
    messages.appendChild(userMsg);

    // Simulate reply after 1 second
    setTimeout(() => {
        const reply = document.createElement('p');
        reply.innerHTML = `<strong>Teacher/System:</strong> Thanks for your question! Check your lessons for more info.`;
        messages.appendChild(reply);
        messages.scrollTop = messages.scrollHeight;
    }, 1000);

    input.value = '';
    messages.scrollTop = messages.scrollHeight;
}

// Close modals on outside click
window.addEventListener('click', function(event) {
    const loginModal = document.getElementById('loginModal');
    const chatModal = document.getElementById('chatModal');

    if (event.target === loginModal) {
        closeLogin();
    }
    if (chatModal && event.target === chatModal) {
        closeChat();
    }
});
