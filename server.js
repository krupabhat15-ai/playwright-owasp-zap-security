const express = require('express');
const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Intentionally lacks security headers & reflects user input (Reflected XSS)
app.get('/', (req, res) => {
  res.send(`
    <h1>Demo Portal</h1>
    <form action="/login" method="POST">
      <input name="username" placeholder="Username" />
      <input name="password" type="password" placeholder="Password" />
      <button type="submit">Login</button>
    </form>
  `);
});

app.post('/login', (req, res) => {
  const { username } = req.body;
  // Vulnerable reflected input
  res.send(`<h2>Welcome, ${username}!</h2><a href="/api/profile?user=${username}">View Profile</a>`);
});

app.get('/api/profile', (req, res) => {
  const user = req.query.user || 'guest';
  res.json({ user, role: 'standard', secretToken: 'demo-token-123' });
});

app.listen(3000, () => console.log('Demo app running on http://localhost:3000'));
