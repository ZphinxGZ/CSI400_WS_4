const express = require('express'); 
const jwt = require('jsonwebtoken'); 
const bcrypt = require('bcryptjs'); 
 
const router = express.Router(); 
const SECRET_KEY = 'secretKey'; 
 
// จําลองฐานข้อมูล 
const users = [ 
  { id: 1, username: 'admin', password: bcrypt.hashSync('admin_Password', 8), role: 'admin' }, 
  { id: 2, username: 'antony', password: bcrypt.hashSync('user_Password', 8), role: 'user' }, 
  { id: 3, username: 'anna', password: bcrypt.hashSync('user_Password', 8), role: 'user' } 
]; 
 
// Login 
router.post('/login', (req, res) => { 
  const { username, password } = req.body; 
  const user = users.find(u => u.username === username); 
 
  if (!user || !bcrypt.compareSync(password, user.password)) { 
    return res.status(401).json({ message: 'Invalid username or password' }); 
  } 
 
  const token = jwt.sign( 
    { userId: user.id, role: user.role }, 
    SECRET_KEY, 
    { expiresIn: '1h' } 
  ); 
 
  res.json({ token }); 
}); 
 
module.exports = router;