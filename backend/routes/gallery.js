const exress = require('express');
const router = exress.Router();
const User = require('../models/User.Model');
const {createGallery,getGallery, deleteGallery,updateGallery} = require('../controllers/gallery');
const authenticateJWT= require("./../middleware/auth.middleware")


router.post('/',authenticateJWT,createGallery);
router.get('/', getGallery );
router.delete('/:id', authenticateJWT,deleteGallery);
router.put('/:id', authenticateJWT, updateGallery);



module.exports = router;