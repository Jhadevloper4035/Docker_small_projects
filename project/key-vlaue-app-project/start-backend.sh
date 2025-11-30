
source .env.db
source .env.network

# root credentials
ROOT_USER="root-user"
ROOT_PASSWORD="root-password1234"


#Conectivity 
LOCALHOST_PORT=3000
CONTAINER_PORT=3000


# storage 
VOLUME_CONATINER_PATH="/data/db"

#conatiner Name
BACKEND_CONTAINER_NAME=backend
BACKEND_IMAGE_NAME=key-value-backend

MONGODB_HOST=mongodb



if [ "$(docker ps -q -f name=$BACKEND_CONTAINER_NAME)" ]; then 
  echo "A Conatiner with the name of $BACKEND_CONTAINER_NAME already exist. skiping Container creations"
  echo "A Conatiner will be removed when stopped "
  echo " To stop the container , run: docker kill $BACKEND_CONTAINER_NAME"
  exit 1
fi 

docker build -t $BACKEND_IMAGE_NAME -f backend/Dockerfile.dev backend
  
docker run --rm -d --name $BACKEND_CONTAINER_NAME \
  -e KEY_VALUE_DB=$KEY_VALUE_DB \
  -e KEY_VALUE_USER=$KEY_VALUE_USER \
  -e KEY_VALUE_PASSWORD=$KEY_VALUE_PASSWORD \
  -e MONGODB_HOST=$MONGODB_HOST  \
  -e PORT=$CONTAINER_PORT \
  -p $LOCALHOST_PORT:$CONTAINER_PORT \
  -v ./backend/src:/app/src \
  --network $NETWORK_NAME \
$BACKEND_IMAGE_NAME
