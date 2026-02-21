const express = require('express');
const app = express();

app.use(express.json());

// Chatbot Logic
function getBotReply(message) {
  const msg = message.toLowerCase();

  if (msg.includes("hello") || msg.includes("hi")) {
    return "Hi there! 👋 How can I assist you today?";
  }

  if (msg.includes("project")) {
    return "This is a Dockerized fullstack project with microservices architecture.";
  }

  if (msg.includes("docker")) {
    return "Docker is used for containerization and service orchestration.";
  }

  if (msg.includes("bye")) {
    return "Goodbye! 👋 Have a great day!";
  }

  return "I'm a demo chatbot running inside a Docker container 🤖";
}

// Chat Endpoint
app.get("/chat", (req, res) => {
  res.send(`
    <html>
      <head>
        <title>AI Chatbot</title>
        <style>
          body {
            font-family: Arial;
            background: #1e1e2f;
            color: white;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
          }
          .chat-container {
            width: 400px;
            background: #2c2c3e;
            border-radius: 10px;
            padding: 20px;
            box-shadow: 0 0 15px rgba(0,0,0,0.5);
          }
          .messages {
            height: 250px;
            overflow-y: auto;
            margin-bottom: 10px;
          }
          .input-box {
            display: flex;
          }
          input {
            flex: 1;
            padding: 8px;
            border-radius: 5px;
            border: none;
          }
          button {
            padding: 8px 12px;
            margin-left: 5px;
            border: none;
            border-radius: 5px;
            background: #667eea;
            color: white;
            cursor: pointer;
          }
          .bot {
            color: #00ffcc;
          }
          .user {
            color: #ffcc00;
          }
        </style>
      </head>
      <body>
        <div class="chat-container">
          <h3>🤖 AI Chatbot</h3>
          <div class="messages" id="messages"></div>
          <div class="input-box">
            <input type="text" id="messageInput" placeholder="Type a message..." />
            <button onclick="sendMessage()">Send</button>
          </div>
        </div>

        <script>
          async function sendMessage() {
            const input = document.getElementById("messageInput");
            const message = input.value;
            if (!message) return;

            const messagesDiv = document.getElementById("messages");
            messagesDiv.innerHTML += "<div class='user'>You: " + message + "</div>";

            const response = await fetch("/chat-api", {
              method: "POST",
              headers: {
                "Content-Type": "application/json"
              },
              body: JSON.stringify({ message: message })
            });

            const data = await response.json();
            messagesDiv.innerHTML += "<div class='bot'>Bot: " + data.reply + "</div>";

            input.value = "";
            messagesDiv.scrollTop = messagesDiv.scrollHeight;
          }
        </script>
      </body>
    </html>
  `);
});

app.post("/chat-api", (req, res) => {
  const userMessage = req.body.message;

  if (!userMessage) {
    return res.status(400).json({ error: "Message is required" });
  }

  const reply = getBotReply(userMessage);

  res.json({ reply });
});


// Health check
app.get('/ai', (req, res) => {
  res.json({ message: "AI Agent is running inside Docker" });
});

app.listen(6000, () => {
  console.log("AI Chatbot running on port 7000");
});