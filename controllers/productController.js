const Product = require("../models/products.js");

exports.renderProducts = async (req, res) => {
  try {
    const products = await Product.find();
    console.log(products);
    res.render("home", {
      products: products,
      isLoggedIn: global.isLoggedIn,
    });
  } catch (err) {
    console.error("Error fetching products: ", err);
    res.status(500).redirect("/error");
  }
};

exports.renderAddProduct = (req, res) => {
  res.render("add-product", { isLoggedIn: global.isLoggedIn });
};

exports.postAddProduct = async (req, res) => {
  try {
    const { productname, price } = req.body;
    const image = req.file.destination + "/" + req.file.filename;

    const newProduct = await Product.create({
      productname,
      price,
      image,
    });
    console.log("Product added successfully: ", newProduct);
    res.redirect("/");
  } catch (err) {
    console.error("Error adding product: ", err);
    res.status(500).redirect("/error");
  }
};

exports.renderEditProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (product) {
      res.render("edit-product", {
        product: product,
        isLoggedIn: global.isLoggedIn,
      });
    } else {
      res.redirect("/");
    }
  } catch (err) {
    console.error("Error fetching product for edit: ", err);
    res.status(500).redirect("/error");
  }
};

exports.editProduct = async (req, res) => {
  try {
    const { productname, price } = req.body;
    const image = req.file.destination + "/" + req.file.filename;
    const id = req.params.id;

    const product = await Product.findById(id);

    if (!product) {
      console.error("Product not found");
      return res.status(404).send("Product not found");
    }
    product.productname = productname;
    product.price = price;
    product.image = image;

    await product.save();
    console.log("Product edited successfully");
    res.redirect("/");
  } catch (err) {
    console.error("Error editing product: ", err);
    res.status(500).redirect("/error");
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    console.log("Product deleted successfully");
    res.redirect("/");
  } catch (err) {
    console.error("Error deleting product: ", err);
    res.status(500).redirect("/error");
  }
};
