const express = require('express');
const foodController = require('../controller/food.controller')
const authMiddleware = require('../middleware/auth.middleware')

const router = express.Router();

router.post('/', authMiddleware.authFoodPartnerMiddleware, foodController.creatFood)

module.exports = router;