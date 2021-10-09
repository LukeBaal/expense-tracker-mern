FROM arm32v6:16-alpine3.14

RUN npm install -g pouchdb-server

EXPOSE 5984

CMD ["pouchdb-server", "--port", "5984"]