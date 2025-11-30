Install mongodb Server 
  docker run -d --name mongodb mongodb/mongodb-community-server:7.0-ubuntu2204

Enter In mongodb shell 
  docker exec -it mongodb mongosh
   # show dbs
   # Use admin;
   # show collections;

Start setp sh file to store and reduce human erro 
 touch start-db.sh 
 chmod +x start-db.sh 
 touch cleanup-db.sh 
 chmod +x cleanup-db.sh 

