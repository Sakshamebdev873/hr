const bcrypt = require("bcryptjs");

const plainPassword = "sakshi2004";
const saltRounds = 10;

bcrypt.hash(plainPassword, saltRounds).then(hash => {
  console.log("Hashed password:", hash);
});
