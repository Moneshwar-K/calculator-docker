FROM node:20
WORKDIR /APP
COPY . .
EXPOSE 3000
CMD ["node","server.js"]