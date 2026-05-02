const axios = require("axios");

exports.getCart = async (userId) => {
  const res = await axios.get(
    `${process.env.CART_URL}/api/cart`,
    {
      headers: {
        Authorization: userId
      }
    }
  );
  return res.data;
};

exports.clearCart = async (userId) => {
  await axios.post(
    `${process.env.CART_URL}/api/cart/clear`,
    {},
    {
      headers: {
        Authorization: userId
      }
    }
  );
};