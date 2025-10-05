FROM node:18-alpine

WORKDIR /app

COPY package*.json ./

RUN npm ci --only=production

RUN npm install react-scripts

COPY . .

EXPOSE 3000

CMD ["npm", "start"]
