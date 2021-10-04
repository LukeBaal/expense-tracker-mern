FROM node:16-alpine3.14

WORKDIR /usr/src/app

COPY package*.json ./

COPY client/package*.json ./client/

RUN npm ci --only=production

RUN npm --prefix ./client ci --only=production

COPY . .

RUN npm --prefix ./client run build

EXPOSE 5000

CMD ["node", "server.js"]