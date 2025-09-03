const { Kafka } = require("kafkajs");

async function run() {
  // Conexão com Kafka
  const kafka = new Kafka({
    clientId: "node-app",
    brokers: ["kafka:9092"], // nome do serviço no docker-compose
  });

  const producer = kafka.producer();
  await producer.connect();

  // Enviar mensagem
  await producer.send({
    topic: "teste-topic",
    messages: [{ value: "Olá mundo 🚀" }],
  });

  console.log("Mensagem enviada com sucesso!");
  await producer.disconnect();
}

run().catch(console.error);
