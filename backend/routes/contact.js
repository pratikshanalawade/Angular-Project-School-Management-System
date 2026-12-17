const exress = require('express');
const router = exress.Router();
const User = require('../models/User.Model');
const {createContact,getContacts, deleteContact} = require('../controllers/contact');
const authenticateJWT =require("./../middleware/auth.middleware");

router.post('/',createContact);
router.get('/', authenticateJWT,getContacts );
router.delete('/:id', authenticateJWT,deleteContact);




module.exports = router;