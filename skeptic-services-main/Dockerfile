FROM node:18-alpine

RUN mkdir -p /src
COPY . /src

WORKDIR /src

RUN yarn install --ignore-engines

EXPOSE 8080

ENTRYPOINT [ "node", "./src/service.js" ]
