import Order from "../models/orderModel.js";

export const createOrder = async (req, res, next) => {
  try {
    const { customer, items, totalPrice } = req.body;

    if (!customer || !items || items.length === 0 || totalPrice === undefined) {
      return res.status(400).json({
        success: false,
        message: "Customer information, items and total price are required",
      });
    }

    const order = await Order.create({
      customer,
      items,
      totalPrice,
    });

    res.status(201).json({
      success: true,
      message: "Order placed successfully",
      data: order,
    });
  } catch (error) {
    next(error);
  }
};

export const getOrders = async (req, res, next) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: orders,
    });
  } catch (error) {
    next(error);
  }
};
