FROM node:12-alpine3.14

WORKDIR /usr/src/app

ARG PORT
ARG POUCH_URI

ENV NODE_ENV=production
ENV PORT=$PORT
ENV POUCH_URI=$POUCH_URI

COPY package*.json ./

COPY client/package*.json ./client/

RUN npm ci --only=production

RUN npm --prefix ./client ci --only=production

COPY . .

RUN npm --prefix ./client run build

EXPOSE $PORT

CMD ["node", "server.js"]