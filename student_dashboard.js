
let currentUser = 'student@school.ph'; // Demo student user
let userRole = 'student';

// CHAT FUNCTIONS
function openChat() {
  document.getElementById('chatModal').style.display = 'flex';
}
function closeChat() {
  document.getElementById('chatModal').style.display = 'none';
}

function sendMessage() {
  const input = document.getElementById('chatInput');
  const msgText = input.value.trim();
  if (!msgText) return;

  const chatBody = document.getElementById('chatMessages');
  const msg = document.createElement('div');
  msg.classList.add('chat-msg', 'student', 'show');
  msg.textContent = `Student: ${msgText}`;
  chatBody.appendChild(msg);

  // Simulate teacher reply
  setTimeout(() => {
    const reply = document.createElement('div');
    reply.classList.add('chat-msg', 'teacher', 'show');
    reply.textContent = `Teacher: Great question! Check the lessons above to start learning.`;
    chatBody.appendChild(reply);
    chatBody.scrollTop = chatBody.scrollHeight;
  }, 1000);

  input.value = '';
  chatBody.scrollTop = chatBody.scrollHeight;
}

// LOGOUT BUTTON
document.getElementById('logoutBtn').addEventListener('click', () => {
  alert('Logging out...');
  window.location.href = 'index.html'; // back to main page
});
