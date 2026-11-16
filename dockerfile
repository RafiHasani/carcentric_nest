FROM node:lts-alpine

WORKDIR /usr/src/app
COPY package*.json ./
RUN npm install
RUN npm audit
RUN npm outdated
COPY . .
CMD ["npm", "run", "start:dev"]
