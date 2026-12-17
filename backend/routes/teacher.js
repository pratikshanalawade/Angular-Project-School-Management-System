const exress = require('express');
const router = exress.Router();
const User = require('../models/Teacher.Model');
const {createTeacher,getTeacher, deleteTeacher,updateTeacher} = require('../controllers/teacher');
const authenticateJWT =require("./../middleware/auth.middleware");
router.post('/',authenticateJWT,createTeacher);
router.get('/', getTeacher);
router.delete('/:id',authenticateJWT, deleteTeacher);
router.put('/:id', authenticateJWT, updateTeacher);



module.exports = router;