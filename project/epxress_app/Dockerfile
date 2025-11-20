FROM node:22

WORKDIR /app

# copy pacakage.json and pacakage-lock.json
COPY package*.json ./

# install The dependency
RUN npm ci 

# copy the Source code for our app
COPY src/index.js index.js

# expose the application port 
EXPOSE 3000

# Start application 
CMD [ "node" , "index.js" ]
