FROM node:18-alpine

RUN mkdir -p /src
COPY . /src

WORKDIR /src

RUN npm install

EXPOSE 8080

ENTRYPOINT [ "node", "./src/service.js" ]
