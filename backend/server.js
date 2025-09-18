const express = require('express'); 
const bodyParser = require('body-parser'); 
const cors = require('cors'); 

const apiAuthRoutes = require('./routes/apiAuthRoutes'); 
const apiProtectRoutes = require('./routes/apiProtectRoutes'); 
const apiPublicRoutes = require('./routes/apiPublicRoutes'); 
 
const app = express(); 
app.use(bodyParser.json()); 
app.use(cors()); 
 
// Default route 
app.get('/', (req, res) => { 
  res.send('JWT API is running');
  }); 
 
// ใช้งาน route 
app.use('/api/auth', apiAuthRoutes);     // ตัวอย่างเช่น POST /api/auth/login 
app.use('/api/public', apiPublicRoutes); // ตัวอย่างเช่น GET /api/public/info 
app.use('/api/protect', apiProtectRoutes); // ตัวอย่างเช่น GET /api/protect/dashboard 
 
// Start server 
app.listen(3000, () => { 
  console.log('Server running on http://localhost:3000'); 
});