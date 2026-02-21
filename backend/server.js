const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(()=> console.log("MongoDB Connected"))
.catch(err=> console.log(err));

const User = mongoose.model("User", { name: String });

app.post("/add", async (req,res)=>{
    const user = new User({ name: req.body.name });
    await user.save();
    res.json({ message: "User added" });
});

app.get("/users", async (req, res) => {
  const users = await User.find();

  let rows = users.map(user => `
    <tr>
      <td>${user._id}</td>
      <td>${user.name}</td>
    </tr>
  `).join("");

  res.send(`
    <html>
      <head>
        <title>User List</title>
        <style>
          body {
            font-family: Arial;
            background: #f4f4f4;
            text-align: center;
            padding-top: 50px;
          }
          table {
            margin: auto;
            border-collapse: collapse;
            width: 60%;
            background: white;
          }
          th, td {
            border: 1px solid #ddd;
            padding: 10px;
          }
          th {
            background: #667eea;
            color: white;
          }
          tr:hover {
            background: #f1f1f1;
          }
        </style>
      </head>
      <body>
        <h1>📋 Registered Users</h1>
        <table>
          <tr>
            <th>ID</th>
            <th>Name</th>
          </tr>
          ${rows}
        </table>
      </body>
    </html>
  `);
});

app.listen(5000, ()=> console.log("Backend running on 5000"));  
app.get("/", (req, res) => {
  res.send(`
    <html>
      <head>
        <title>Backend Service</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            background: linear-gradient(135deg, #667eea, #764ba2);
            color: white;
            text-align: center;
            padding-top: 100px;
          }
          .card {
            background: rgba(255, 255, 255, 0.1);
            padding: 30px;
            border-radius: 12px;
            display: inline-block;
            backdrop-filter: blur(10px);
          }
          h1 {
            margin-bottom: 10px;
          }
          p {
            font-size: 18px;
          }
          .endpoint {
            margin-top: 15px;
            font-size: 16px;
          }
        </style>
      </head>
      <body>
        <div class="card">
          <h1>🚀 Backend Service Running</h1>
          <p>Node.js + Express + MongoDB</p>
          <div class="endpoint">
            <p>GET /users</p>
            <p>POST /add</p>
          </div>
        </div>
      </body>
    </html>
  `);
});

app.get("/health", (req, res) => {
  res.json({
    status: "OK",
    service: "Backend",
    timestamp: new Date()
  });
});