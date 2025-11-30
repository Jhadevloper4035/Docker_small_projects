# Resposible for craeting volume and networks
source .env.db
source .env.volume
source .env.network


if [ "$(docker volume ls -q -f name=$VOLUME_NAME)" ]; then
  echo "A Volume with the name of $VOLUME_NAME already exist. skiping Volume creations"
else 
  docker volume create $VOLUME_NAME
fi

if [ "$(docker network ls -q -f name=$NETWORK_NAME)" ]; then
  echo "A Network with the name of $NETWORK_NAME already exist. skiping Volume creations"
else 
  docker network create $NETWORK_NAME
fi






