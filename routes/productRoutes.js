const express = require('express')
const router = express.Router()

const multer = require('multer')
const path = require('path')
const {getAllProducts, getProductById, getCategories , getProductsByCategory} = require('../controllers/productController')
const {isadmin, isAutheticated} = require('../middleware/authMiddleware')


    
    router.get('/getAllProducts',isAutheticated,getAllProducts)
    router.get('/getProductById/:id',getProductById)
    router.get('/getCategories',getCategories)
    router.get('/productCategory',getProductsByCategory)
     

    module.exports = router


