const axios = require("axios");

exports.decreaseStock = async (productId, quantity) => {
  await axios.post(`${process.env.INVENTORY_URL}/api/inventory/decrease`, {
    productId,
    quantity
  });
};