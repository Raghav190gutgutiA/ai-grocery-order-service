const Order = require("../model/Order");
const { getCart, clearCart } = require("../services/cartService");
const { decreaseStock } = require("../services/inventoryService");

exports.createOrder = async (req, res) => {
  try {
    const token = req.headers.authorization;
    const userId = req.user.id;

    const cart = await getCart(token);

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: "Cart empty" });
    }

    let total = 0;

    for (const item of cart.items) {
      total += item.price * item.quantity;

      await decreaseStock(item.productId, item.quantity);
    }

    const order = await Order.create({
      userId,
      items: cart.items,
      totalAmount: total,
    });

    await clearCart(token);

    res.status(201).json(order);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getOrders = async (req, res) => {
  const orders = await Order.find({ userId: req.user.id });
  res.json(orders);
};