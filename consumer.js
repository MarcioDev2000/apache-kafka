const { Kafka } = require("kafkajs");

async function run() {
  const kafka = new Kafka({
    clientId: "node-app",
    brokers: ["kafka:9092"],
  });

  const consumer = kafka.consumer({ groupId: "node-group" });

  await consumer.connect();
  await consumer.subscribe({ topic: "teste-topic", fromBeginning: true });

  await consumer.run({
    eachMessage: async ({ topic, partition, message }) => {
      console.log({
        value: message.value.toString(),
        partition,
      });
    },
  });
}

run().catch(console.error);
