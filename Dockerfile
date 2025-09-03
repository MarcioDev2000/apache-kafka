FROM node:18

# Diretório de trabalho
WORKDIR /usr/src/app

# Adiciona binários extras ao PATH (se precisar, mas normalmente já vem configurado)
ENV PATH="/usr/src/app/node_modules/.bin:${PATH}"

# Instalar dependências do sistema
RUN apt-get update && \
    apt-get install -y build-essential librdkafka-dev && \
    rm -rf /var/lib/apt/lists/*

# Mantém o container rodando
CMD ["tail", "-f", "/dev/null"]
