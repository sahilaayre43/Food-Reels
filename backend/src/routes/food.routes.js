const express = require('express');
const foodController = require('../controller/food.controller')
const authMiddleware = require('../middleware/auth.middleware')

const multer = require('multer');
const router = express.Router();

const upload = multer({ storage: multer.memoryStorage() })

router.post('/', authMiddleware.authFoodPartnerMiddleware, upload.single('video'), foodController.creatFood)

router.get('/', authMiddleware.authUserMiddleware, foodController.getFoodItems)

router.get("/", authMiddleware.authFoodPartnerMiddleware, foodController.getFoodItems)

module.exports = router;