source .env.db
source .env.network
source .env.volume


if [ "$(docker ps -aq -f name=$DB_CONTAINER_NAME)" ]; then 
  docker kill $DB_CONTAINER_NAME
else 
  echo "A conatiner withe the name of $DB_CONTAINER_NAME does not exit"
fi


if [ "$(docker volume ls -q -f name=$VOLUME_NAME)" ]; then
    docker volume rm $VOLUME_NAME
else 
   echo "A volume with the name of $NETWORK_NAME dose not exist. Skiping Volume deletion"
fi

if [ "$(docker network ls -q -f name=$NETWORK_NAME)" ]; then
  docker network rm $NETWORK_NAME
else 
  echo "A Network with the name of $NETWORK_NAME dose not exist. skiping Network creations"
fi