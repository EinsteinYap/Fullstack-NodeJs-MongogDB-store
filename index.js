const express = require("express");
const app = express();
const session = require("express-session");
const multer = require("multer");
const mongoose = require("mongoose");
const MongoStore = require("connect-mongo");

const home = require("./routes/home.js");
const addProduct = require("./routes/addProduct.js");
const editProduct = require("./routes/editProduct.js");
const deleteProduct = require("./routes/deleteProduct.js");
const tryCookie = require("./routes/tryCookie");
const userAuth = require("./routes/userAuth.js");
const dbString = "mongodb://localhost:27017/mystore";

mongoose
  .connect(dbString)
  .then(() => {
    console.log("MongoDB connected successfully");
  })
  .catch((err) => console.error(err));

app.use(
  session({
    secret: "It is a secret",
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
      mongooseConnection: mongoose.connection,
      mongoUrl: dbString,
    }),
  })
);

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "./images");
  },
  filename: (req, file, cb) => {
    cb(null, new Date().toISOString() + file.originalname);
  },
});

app.use(multer({ storage }).single("image"));

app.set("view engine", "ejs");
app.set("views", "views");

app.use("/", home);
app.use("/add-product", addProduct);
app.use("/edit-product", editProduct);
app.use("/delete-product", deleteProduct);
app.use("/tryCookie", tryCookie);
app.use("/", userAuth);

app.use(express.static(__dirname));

app.listen(8080, () => {
  console.log("Server Running...");
});
