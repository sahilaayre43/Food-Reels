const foodModel = require('../model/food');
const storageService = require('../services/storage.service');
const { v4: uuid } = require('uuid');

async function creatFood(req, res) {
    const fileUploadResult = await storageService.uploadFile(req.file.Buffer, uuid());

    const foodItem = await foodModel.create({
        name: req.body.name,
        discription: req.body.discription,
        video: fileUploadResult.url,
        foodPartner: req.foodPartner._id
    })

    res.status(201).json({
        message: "food created successfully",
        food: foodItem
    })
}

async function getFoodItems(req, res) {
    const foodItems = await foodModel({})
    
    res.status(200).json({
        message: "Food Items fetched successfully",
        foodItems
    })
}

module.exports = {
    creatFood,
    getFoodItems
}