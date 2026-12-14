import dns from "dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]); 
import mongoose from "mongoose";
import cors from "cors";
import express from "express";
import UserModel from "./Models/UseModel.js";
import bcrypt from "bcrypt";
import ProductModel from "./Models/Product.js";
import multer from "multer";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";

const app = express();


const ADMIN_EMAIL = (process.env.ADMIN_EMAIL || "admin@shophub.com").toLowerCase();

app.use(cors());
app.use(express.json({ limit: "10mb" }));

// MONGO_URI 
const connectionString =
  process.env.MONGO_URI ||
  "mongodb+srv://rahmah286ssaid_db_user:shop1234@cluster.wvummb3.mongodb.net/";
mongoose
  .connect(connectionString)
  .then(() => console.log("MongoDB connected"))
  .catch((error) => console.log("Failed to connect:", error.message));

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// product pictures are saved in the "uploads" folder
const uploadFolder = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadFolder)) {
  fs.mkdirSync(uploadFolder);
}
app.use("/uploads", express.static(uploadFolder));

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadFolder);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname.replace(/[^a-zA-Z0-9._-]/g, "_")); // unique filename
  },
});
const upload = multer({
  storage: storage,
  limits: { fileSize: 3 * 1024 * 1024 }, // max 3MB
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed."));
    }
  },
});

// delete a picture file from the uploads folder
const removeImage = (filename) => {
  if (filename) {
    fs.unlink(path.join(uploadFolder, filename), () => {});
  }
};

// Only the admin can add / edit / delete products.
// The browser sends the logged in email in the "x-user-email" header.
const onlyAdmin = async (req, res, next) => {
  try {
    const email = String(req.headers["x-user-email"] || "").toLowerCase();
    if (email !== ADMIN_EMAIL) {
      return res.status(403).json({ error: "Only the admin can do this." });
    }
    const admin = await UserModel.findOne({ email: email });
    if (!admin) {
      return res.status(403).json({ error: "Only the admin can do this." });
    }
    next();
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: error.message });
  }
};

/* ------------------------- USERS (register / login) ------------------------- */

app.post("/registerUser", async (req, res) => {
  try {
    const name = req.body.name;
    const email = String(req.body.email || "").toLowerCase().trim(); // always stored in lowercase
    const password = req.body.password;

    const exists = await UserModel.findOne({ email: email });
    if (exists) {
      return res.status(400).json({ error: "This email is already registered." });
    }

    const hashedpassword = await bcrypt.hash(password, 10);
    const user = new UserModel({
      name: name,
      email: email,
      password: hashedpassword,
    });
    await user.save();
    res.send({ user: user, msg: "Record Successfully Inserted!" });
  } catch (error) {
    console.log("registerUser error:", error.message); // look at this message in the server terminal
    res.status(500).json({ error: "An Error occured! " + error.message });
  }
});

app.post("/login", async (req, res) => {
  try {
    const password = req.body.password;
    const email = String(req.body.email || "").toLowerCase().trim();
    const user = await UserModel.findOne({ email: email });
    if (!user) {
      return res.status(401).json({ error: "User not found." });
    }
    const passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) {
      return res.status(401).json({ error: "Authentication failed" });
    }

    const userData = user.toObject();
    delete userData.password; // do not send the hashed password to the browser
    userData.role = user.email === ADMIN_EMAIL ? "admin" : "customer";
    res.status(200).json({ user: userData, message: "Success." });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/logout", async (req, res) => {
  res.status(200).json({ message: "Logged out successfully" });
});

/* ----------------------------- USER PROFILE ----------------------------- */

// Update name / password / profile picture (the picture arrives as base64 text)
app.put("/updateUserProfile/:email", async (req, res) => {
  const email = String(req.params.email).toLowerCase();
  const { name, password, profilePic } = req.body;

  try {
    // a user can only change his own profile
    if (String(req.headers["x-user-email"] || "").toLowerCase() !== email) {
      return res.status(403).json({ error: "You can only update your own profile." });
    }

    const userToUpdate = await UserModel.findOne({ email });
    if (!userToUpdate) {
      return res.status(404).json({ error: "User not found" });
    }

    if (!name || String(name).trim().length < 2) {
      return res.status(400).json({ error: "Name must be at least 2 characters." });
    }
    userToUpdate.name = String(name).trim();

    if (password) {
      if (password.length < 4 || password.length > 20) {
        return res.status(400).json({ error: "Password must be 4-20 characters." });
      }
      userToUpdate.password = await bcrypt.hash(password, 10);
    }

    if (profilePic) {
      const extension = profilePic.match(/^data:image\/(png|jpe?g|gif|webp);base64,/)?.[1];
      if (!extension) {
        return res.status(400).json({ error: "Invalid image format (use png, jpg, gif or webp)." });
      }
      const base64Data = profilePic.replace(/^data:image\/\w+;base64,/, "");
      const filename = "profile-" + Date.now() + "." + extension;

      fs.writeFileSync(path.join(uploadFolder, filename), Buffer.from(base64Data, "base64"));
      removeImage(userToUpdate.profilePic); // delete the old picture file
      userToUpdate.profilePic = filename;
    }

    await userToUpdate.save();

    const userData = userToUpdate.toObject();
    delete userData.password;
    userData.role = userToUpdate.email === ADMIN_EMAIL ? "admin" : "customer";
    res.send({ user: userData, msg: "Updated successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: error.message });
  }
});

/* ---------------- PRODUCTS (CRUD with server-side processing) ---------------- */

// Validates the data and does the calculations BEFORE the product is stored.
const processProduct = (body) => {
  const name = String(body.name || "").trim();
  const price = Number(body.price);
  const discount = Number(body.discount || 0);
  const quantity = Number(body.quantity || 0);
  const releaseDate = body.releaseDate ? new Date(body.releaseDate) : new Date();

  // validations
  if (name.length < 2) return { error: "Name must be at least 2 characters." };
  if (!(price > 0)) return { error: "Price must be greater than 0." };
  if (discount < 0 || discount > 100) return { error: "Discount must be between 0 and 100." };
  if (!Number.isInteger(quantity) || quantity < 0) return { error: "Quantity must be a whole number." };
  if (isNaN(releaseDate.getTime())) return { error: "Invalid release date." };

  // calculations / business logic
  const finalPrice = Math.round((price - (price * discount) / 100) * 1000) / 1000;
  const inStock = quantity > 0;

  return {
    data: {
      name: name,
      description: body.description || "",
      category: body.category || "Electronics",
      condition: body.condition || "New",
      price: price,
      discount: discount,
      quantity: quantity,
      featured: body.featured === true || body.featured === "true",
      releaseDate: releaseDate,
      finalPrice: finalPrice,
      inStock: inStock,
    },
  };
};

// CREATE
app.post("/addProduct", onlyAdmin, upload.single("image"), async (req, res) => {
  try {
    const result = processProduct(req.body);
    if (result.error) {
      if (req.file) removeImage(req.file.filename); // do not keep the picture of a rejected product
      return res.status(400).json({ error: result.error });
    }
    if (req.file) {
      result.data.image = req.file.filename;
    }
    const product = new ProductModel(result.data);
    await product.save();
    res.send({ product: product, msg: "Product added." });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "An error occurred: " + error.message });
  }
});

// READ
app.get("/getProducts", async (req, res) => {
  try {
    const products = await ProductModel.find({}).sort({ createdAt: -1 });
    const countProducts = await ProductModel.countDocuments({});
    res.send({ products: products, count: countProducts });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "An error Occured." });
  }
});

// UPDATE
app.put("/updateProduct/:id", onlyAdmin, upload.single("image"), async (req, res) => {
  try {
    const result = processProduct(req.body);
    if (result.error) {
      if (req.file) removeImage(req.file.filename);
      return res.status(400).json({ error: result.error });
    }
    const old = await ProductModel.findById(req.params.id);
    if (!old) {
      if (req.file) removeImage(req.file.filename);
      return res.status(404).json({ error: "Product not found." });
    }
    if (req.file) {
      result.data.image = req.file.filename; // new picture
      removeImage(old.image); // delete the old picture file
    }
    const product = await ProductModel.findByIdAndUpdate(req.params.id, result.data, { new: true });
    res.send({ product: product, msg: "Product updated." });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "An error occurred: " + error.message });
  }
});

// DELETE
app.delete("/deleteProduct/:id", onlyAdmin, async (req, res) => {
  try {
    const id = req.params.id;
    const deletedProduct = await ProductModel.findByIdAndDelete(id);
    if (!deletedProduct) {
      return res.status(404).json({ error: "Product not found." });
    }
    removeImage(deletedProduct.image);
    res.send({ product: deletedProduct, msg: "Deleted successfully." });
  } catch (error) {
    res.status(500).json({ error: "An error occurred." });
  }
});

/* ------------------------------ CART CHECKOUT ------------------------------ */

// Calculates the total on the server, checks the stock and updates the quantities in MongoDB.
app.post("/checkout", async (req, res) => {
  try {
    const items = req.body.items || [];
    if (items.length === 0) {
      return res.status(400).json({ error: "Select at least one item." });
    }

    let subtotal = 0;
    const products = [];
    for (const item of items) {
      const product = await ProductModel.findById(item.productId);
      if (!product) {
        return res.status(404).json({ error: "A product in your cart no longer exists." });
      }
      if (item.quantity < 1 || item.quantity > product.quantity) {
        return res.status(400).json({ error: "Not enough stock for " + product.name });
      }
      subtotal = subtotal + product.finalPrice * item.quantity;
      products.push({ product: product, quantity: item.quantity });
    }

    // everything is valid -> reduce the stock
    for (const p of products) {
      p.product.quantity = p.product.quantity - p.quantity;
      p.product.inStock = p.product.quantity > 0;
      await p.product.save();
    }

    const vat = subtotal * 0.05; // 5% VAT
    const total = subtotal + vat;
    res.send({
      msg: "Checkout complete. Thank you!",
      subtotal: Math.round(subtotal * 1000) / 1000,
      vat: Math.round(vat * 1000) / 1000,
      total: Math.round(total * 1000) / 1000,
    });
  } catch (error) {
    res.status(500).json({ error: "An error occurred." });
  }
});

// errors from multer (not an image, file too big ...)
app.use((err, req, res, next) => {
  res.status(400).json({ error: err.message });
});

// hosting sites (Render, Railway ...) give the port in process.env.PORT
app.listen(process.env.PORT || 3001, () => {
  console.log("You are connected!");
});
