const express = require('express'); 
const router = express.Router(); 
const authenticateToken = require('../middleware/authMiddleware'); //ทีสร้างไว้ในขันตอนที 3 
 
// API ต้อง login ก่อนถึงเข้าได้ 
router.get('/dashboard', authenticateToken, (req, res) => { 
  res.json({ 
    message: 'Welcome to the protected dashboard', 
    user: req.user 
  }); 
}); 
 
module.exports = router;