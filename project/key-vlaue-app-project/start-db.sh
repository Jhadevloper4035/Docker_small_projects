
source .env.db
source .env.network
source .env.volume
source setup.sh

# mongodb image name 
MONGODB_IMAGE="mongodb/mongodb-community-server"
MONGODB_TAG="7.0-ubuntu2204"

# root credentials
ROOT_USER="root-user"
ROOT_PASSWORD="root-password1234"

#key Value Credential 
KEY_VALUE_DB="key-value-db"
KEY_VALUE_USER="key-value-user"
KEY_VALUE_PASSWORD="key-value-password"

#Conectivity 
LOCALHOST_PORT=27017
CONTAINER_PORT=27017


# storage 
VOLUME_CONATINER_PATH="/data/db"



if [ "$(docker ps -q -f name=$DB_CONTAINER_NAME)" ]; then 
  echo "A Conatiner with the name of $DB_CONTAINER_NAME already exist. skiping Container creations"
  echo "A Conatiner will be removed when stopped "
  echo " To stop the container , run: docker kill $DB_CONTAINER_NAME"
  exit 1
fi 
  
docker run --rm -d --name $DB_CONTAINER_NAME \
  -e MONGODB_INITDB_ROOT_USERNAME=$ROOT_USER \
  -e MONGODB_INITDB_ROOT_PASSWORD=$ROOT_PASSWORD \
  -e KEY_VALUE_DB=$KEY_VALUE_DB  \
  -e KEY_VALUE_USER=$KEY_VALUE_USER \
  -e KEY_VALUE_PASSWORD=$KEY_VALUE_PASSWORD \
  -p $LOCALHOST_PORT:$CONTAINER_PORT \
  -v $VOLUME_NAME:$VOLUME_CONATINER_PATH \
  -v ./db-config/mongo-init.js:/docker-entrypoint-initdb.d/mongo-init.js:ro \
  --network $NETWORK_NAME \
$MONGODB_IMAGE:$MONGODB_TAG
