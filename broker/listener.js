const amqp = require("amqplib");
const Order = require("../models/Order");
const { increaseStock } = require("../services/inventoryService");

const startConsumer = async () => {
  const connection = await amqp.connect(process.env.RABBITMQ_URI);
  const channel = await connection.createChannel();

  await channel.assertQueue("payment_events", { durable: true });

  channel.consume("payment_events", async (msg) => {
    const data = JSON.parse(msg.content.toString());

    const order = await Order.findById(data.orderId);

    if (!order) {
      channel.ack(msg);
      return;
    }

    
    if (data.type === "PAYMENT_SUCCESS") {
      if (order.status !== "PAID") {
        order.status = "PAID";
        await order.save();
      }
    }


    if (data.type === "PAYMENT_FAILED") {
      if (order.status !== "CANCELLED") {
        for (const item of order.items) {
          await increaseStock(item.productId, item.quantity);
        }

        order.status = "CANCELLED";
        await order.save();
      }
    }

    channel.ack(msg);
  });
};

module.exports = startConsumer;