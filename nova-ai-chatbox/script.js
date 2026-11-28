const form = document.getElementById('chatForm');
const input = document.getElementById('userInput');
const messages = document.getElementById('messages');
const welcome = document.getElementById('welcome');

function addMessage(text, who) {
  if (welcome) welcome.remove();
  const row = document.createElement('div');
  row.className = `message ${who}`;
  const avatar = document.createElement('div');
  avatar.className = 'avatar';
  avatar.textContent = who === 'user' ? 'Y' : '✦';
  const bubble = document.createElement('div');
  bubble.className = 'bubble';
  bubble.textContent = text;
  row.append(avatar, bubble);
  messages.appendChild(row);
  messages.scrollTop = messages.scrollHeight;
}

function getReply(message) {
  const q = message.toLowerCase();
  if (q.includes('hello') || q.includes('hi')) return 'Hello! 👋 I’m Nova, a sample chatbot. What would you like to learn today?';
  if (q.includes('artificial intelligence') || q.includes('what is ai')) return 'Artificial Intelligence (AI) is the field of creating computer systems that can perform tasks that usually require human intelligence, such as understanding language, recognising patterns and making decisions.';
  if (q.includes('machine learning')) return 'Machine Learning is a part of AI in which computers learn patterns from data and use those patterns to make predictions or decisions. Common types include supervised, unsupervised and reinforcement learning.';
  if (q.includes('java')) return 'A practical Java roadmap:\n1. Learn variables, data types and control flow.\n2. Practise methods, arrays and strings.\n3. Study OOP, inheritance and interfaces.\n4. Learn collections and exception handling.\n5. Practise DSA and build small projects.';
  if (q.includes('project')) return 'Here are some beginner-friendly project ideas:\n• Student record manager in Java\n• Personal portfolio website\n• Expense tracker\n• Weather app using an API\n• Simple chatbot with JavaScript';
  if (q.includes('html') || q.includes('css') || q.includes('website')) return 'HTML gives a webpage its structure, CSS controls its appearance, and JavaScript adds interactivity. Try building a portfolio with a home page, projects section and contact form.';
  return 'Thanks for your question! This is a front-end demo, so it uses prepared sample replies rather than a live AI model. To make it a real AI chatbot, connect a secure backend to an AI API. Never put a private API key directly in browser JavaScript.';
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  addMessage(text, 'user');
  input.value = '';
  setTimeout(() => addMessage(getReply(text), 'bot'), 450);
});

document.querySelectorAll('.suggestion').forEach(button => {
  button.addEventListener('click', () => {
    input.value = button.textContent;
    form.requestSubmit();
  });
});

document.getElementById('newChat').addEventListener('click', () => {
  messages.innerHTML = '';
  const panel = document.createElement('div');
  panel.className = 'welcome';
  panel.innerHTML = '<div class="welcome-icon">✦</div><h1>What can I help you with?</h1><p>Ask a question or choose a suggestion to get started.</p><div class="suggestions"><button class="suggestion">Explain artificial intelligence</button><button class="suggestion">Give me a Java learning plan</button><button class="suggestion">Suggest a beginner project</button><button class="suggestion">What is machine learning?</button></div>';
  messages.appendChild(panel);
  panel.querySelectorAll('.suggestion').forEach(button => button.addEventListener('click', () => { input.value = button.textContent; form.requestSubmit(); }));
});
