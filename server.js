require("dotenv").config();

require("dotenv").config();

require("dotenv").config();

console.log("PRIVATE:", process.env.IMAGEKIT_PRIVATE_KEY);
console.log("PUBLIC:", process.env.IMAGEKIT_PUBLIC_KEY);
console.log("URL:", process.env.IMAGEKIT_URL_ENDPOINT);

const app = require("./src/app");
const connectDB = require("./src/db/db");

connectDB();

app.listen(process.env.PORT || 3000, () => {
    console.log(`Server running on port ${process.env.PORT || 3000}`);
});