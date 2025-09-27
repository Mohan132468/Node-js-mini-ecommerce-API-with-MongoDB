
const express = require('express');
const { CreateOrders } = require('../controllers/orderController');

const router=express.Router();

router.route('/Orders').post(CreateOrders);


module.exports =router