// Get values from environment variables
const notesDbUser = process.env.NOTES_DB_USER;
const notesDbPassword = process.env.NOTES_DB_PASSWORD;
const notesDbName = process.env.NOTES_DB_NAME;

// Use the target database
db = db.getSiblingDB(notesDbName);

// Create the user
db.createUser({
  user: notesDbUser,
  pwd: notesDbPassword,
  roles: [
    { role: "readWrite", db: notesDbName }
  ]
});
