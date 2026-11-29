require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Product = require("./models/Product");
const products = [
  {
    "name": "Essential Cotton T-Shirt",
    "price": 607,
    "category": "clothing",
    "gender": "unisex",
    "image": "assets/product-tshirt.jpg",
    "images": [
      "assets/product-tshirt.jpg"
    ],
    "description": "A soft everyday tee with a clean, versatile fit.",
    "originalPrice": 749,
    "featured": true,
    "stock": 60,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "White",
      "Black"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5
  },
  {
    "name": "Relaxed Premium Hoodie",
    "price": 1403,
    "category": "clothing",
    "gender": "unisex",
    "image": "assets/product-hoodie.jpg",
    "images": [
      "assets/product-hoodie.jpg"
    ],
    "description": "A relaxed layer with a modern streetwear silhouette.",
    "originalPrice": 1799,
    "featured": true,
    "stock": 60,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Black",
      "Grey"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5
  },
  {
    "name": "Straight Fit Denim Jeans",
    "price": 1443,
    "category": "clothing",
    "gender": "men",
    "image": "assets/product-jeans.jpg",
    "images": [
      "assets/product-jeans.jpg"
    ],
    "description": "Timeless denim with an easy straight-leg fit.",
    "originalPrice": 1899,
    "featured": true,
    "stock": 60,
    "sizes": [
      "28",
      "30",
      "32",
      "34",
      "36"
    ],
    "colors": [
      "Blue"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5
  },
  {
    "name": "Oxford Casual Shirt",
    "price": 1199,
    "category": "clothing",
    "gender": "men",
    "image": "assets/product-shirt.jpg",
    "images": [
      "assets/product-shirt.jpg"
    ],
    "description": "A polished everyday shirt for workdays and weekends.",
    "originalPrice": 1499,
    "featured": true,
    "stock": 60,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Blue",
      "White"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5
  },
  {
    "name": "Minimal Utility Jacket",
    "price": 1885,
    "category": "clothing",
    "gender": "men",
    "image": "assets/product-bomber.jpg",
    "images": [
      "assets/product-bomber.jpg"
    ],
    "description": "A versatile outer layer with clean lines and useful pockets.",
    "originalPrice": 2299,
    "featured": false,
    "stock": 60,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Olive",
      "Black"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5
  },
  {
    "name": "Everyday Crewneck Sweatshirt",
    "price": 1154,
    "category": "clothing",
    "gender": "unisex",
    "image": "assets/product-sweatshirt.jpg",
    "images": [
      "assets/product-sweatshirt.jpg"
    ],
    "description": "A comfortable crewneck made for effortless layering.",
    "originalPrice": 1499,
    "featured": false,
    "stock": 60,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream",
      "Charcoal"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5
  },
  {
    "name": "Linen Blend Summer Shirt",
    "price": 1105,
    "category": "clothing",
    "gender": "men",
    "image": "assets/product-linen-shirt.jpg",
    "images": [
      "assets/product-linen-shirt.jpg"
    ],
    "description": "Breathable, relaxed styling for warm-weather days.",
    "originalPrice": 1399,
    "featured": true,
    "stock": 60,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Beige",
      "White"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5
  },
  {
    "name": "Wide-Leg Casual Trousers",
    "price": 1199,
    "category": "clothing",
    "gender": "women",
    "image": "assets/product-trousers.jpg",
    "images": [
      "assets/product-trousers.jpg"
    ],
    "description": "Modern wide-leg trousers with an easy drape.",
    "originalPrice": 1599,
    "featured": false,
    "stock": 60,
    "sizes": [
      "28",
      "30",
      "32",
      "34"
    ],
    "colors": [
      "Black",
      "Stone"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5
  },
  {
    "name": "Classic White Sneakers",
    "price": 1439,
    "category": "shoes",
    "gender": "unisex",
    "image": "assets/product-white-sneakers.jpg",
    "images": [
      "assets/product-white-sneakers.jpg"
    ],
    "description": "A clean sneaker profile designed for everyday outfits.",
    "originalPrice": 1799,
    "featured": true,
    "stock": 60,
    "sizes": [
      "6",
      "7",
      "8",
      "9",
      "10"
    ],
    "colors": [
      "White"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5
  },
  {
    "name": "Retro Street Sneakers",
    "price": 1481,
    "category": "shoes",
    "gender": "unisex",
    "image": "assets/product-retro-sneakers.jpg",
    "images": [
      "assets/product-retro-sneakers.jpg"
    ],
    "description": "Retro-inspired trainers with a sporty finish.",
    "originalPrice": 1899,
    "featured": true,
    "stock": 60,
    "sizes": [
      "6",
      "7",
      "8",
      "9",
      "10"
    ],
    "colors": [
      "White",
      "Black"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5
  },
  {
    "name": "Structured Everyday Backpack",
    "price": 1214,
    "category": "bags",
    "gender": "unisex",
    "image": "assets/product-backpack.jpg",
    "images": [
      "assets/product-backpack.jpg"
    ],
    "description": "A streamlined backpack for daily essentials.",
    "originalPrice": 1499,
    "featured": true,
    "stock": 60,
    "sizes": [
      "One Size"
    ],
    "colors": [
      "Black"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5
  },
  {
    "name": "Minimal Crossbody Bag",
    "price": 987,
    "category": "bags",
    "gender": "women",
    "image": "assets/product-crossbody.jpg",
    "images": [
      "assets/product-crossbody.jpg"
    ],
    "description": "A compact crossbody bag for hands-free everyday carry.",
    "originalPrice": 1299,
    "featured": false,
    "stock": 60,
    "sizes": [
      "One Size"
    ],
    "colors": [
      "Tan"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5
  },
  {
    "name": "Modern Black Sunglasses",
    "price": 947,
    "category": "eyewear",
    "gender": "unisex",
    "image": "assets/eye-black-wayfarer.jpg",
    "images": [
      "assets/eye-black-wayfarer.jpg"
    ],
    "description": "A timeless frame that adds a sharp finishing touch.",
    "originalPrice": 1199,
    "featured": true,
    "stock": 60,
    "sizes": [
      "One Size"
    ],
    "colors": [
      "Black"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5
  },
  {
    "name": "Everyday Optical Frames",
    "price": 983,
    "category": "eyewear",
    "gender": "unisex",
    "image": "assets/eye-optical-black.jpg",
    "images": [
      "assets/eye-optical-black.jpg"
    ],
    "description": "Lightweight, understated frames for a clean look.",
    "originalPrice": 1199,
    "featured": false,
    "stock": 60,
    "sizes": [
      "One Size"
    ],
    "colors": [
      "Black"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5
  },
  {
    "name": "Classic Leather-Look Belt",
    "price": 615,
    "category": "accessories",
    "gender": "men",
    "image": "assets/acc-belt-brown.jpg",
    "images": [
      "assets/acc-belt-brown.jpg"
    ],
    "description": "A versatile finishing detail for smart-casual outfits.",
    "originalPrice": 799,
    "featured": false,
    "stock": 60,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Brown"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5
  },
  {
    "name": "Ribbed Knit Beanie",
    "price": 389,
    "category": "accessories",
    "gender": "unisex",
    "image": "assets/acc-beanie-black.jpg",
    "images": [
      "assets/acc-beanie-black.jpg"
    ],
    "description": "A soft ribbed beanie for cool days and relaxed fits.",
    "originalPrice": 499,
    "featured": false,
    "stock": 60,
    "sizes": [
      "One Size"
    ],
    "colors": [
      "Charcoal Black"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5
  },
  {
    "name": "Minimal Everyday Tote",
    "price": 809,
    "category": "bags",
    "gender": "women",
    "image": "assets/bag-tote-beige.jpg",
    "images": [
      "assets/bag-tote-beige.jpg"
    ],
    "description": "A reusable carryall with a simple, roomy silhouette.",
    "originalPrice": 999,
    "featured": false,
    "stock": 60,
    "sizes": [
      "One Size"
    ],
    "colors": [
      "Natural Beige"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5
  },
  {
    "name": "Lightweight Bomber Jacket",
    "price": 1871,
    "category": "clothing",
    "gender": "men",
    "image": "assets/product-bomber.jpg",
    "images": [
      "assets/product-bomber.jpg"
    ],
    "description": "An easy-to-style jacket for transitional weather.",
    "originalPrice": 2399,
    "featured": false,
    "stock": 60,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Black",
      "Olive"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5
  },
  {
    "name": "Basic Round Neck Tee",
    "price": 455,
    "category": "clothing",
    "gender": "unisex",
    "image": "assets/product-tshirt.jpg",
    "images": [
      "assets/product-tshirt.jpg"
    ],
    "description": "A light, breathable round-neck tee for everyday wear.",
    "originalPrice": 599,
    "featured": true,
    "stock": 60,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "White",
      "Black",
      "Navy"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5
  },
  {
    "name": "Printed Graphic T-Shirt",
    "price": 519,
    "category": "clothing",
    "gender": "unisex",
    "image": "assets/product-tshirt.jpg",
    "images": [
      "assets/product-tshirt.jpg"
    ],
    "description": "A soft cotton T-shirt with a simple street-style look.",
    "originalPrice": 649,
    "featured": false,
    "stock": 60,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "White",
      "Grey"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5
  },
  {
    "name": "Cotton Casual Shirt",
    "price": 983,
    "category": "clothing",
    "gender": "men",
    "image": "assets/product-shirt.jpg",
    "images": [
      "assets/product-shirt.jpg"
    ],
    "description": "An easy-care cotton shirt for college, office or outings.",
    "originalPrice": 1199,
    "featured": false,
    "stock": 60,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Blue",
      "White"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5
  },
  {
    "name": "Lightweight Zip Hoodie",
    "price": 1154,
    "category": "clothing",
    "gender": "unisex",
    "image": "assets/product-hoodie.jpg",
    "images": [
      "assets/product-hoodie.jpg"
    ],
    "description": "A light zip-up hoodie for cool evenings and travel.",
    "originalPrice": 1499,
    "featured": true,
    "stock": 60,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Black",
      "Grey"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5
  },
  {
    "name": "Slim Fit Denim Jeans",
    "price": 1421,
    "category": "clothing",
    "gender": "men",
    "image": "assets/product-jeans.jpg",
    "images": [
      "assets/product-jeans.jpg"
    ],
    "description": "Comfortable stretch denim with a clean slim fit.",
    "originalPrice": 1799,
    "featured": false,
    "stock": 60,
    "sizes": [
      "28",
      "30",
      "32",
      "34"
    ],
    "colors": [
      "Blue",
      "Black"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5
  },
  {
    "name": "Casual Jogger Trousers",
    "price": 899,
    "category": "clothing",
    "gender": "unisex",
    "image": "assets/product-trousers.jpg",
    "images": [
      "assets/product-trousers.jpg"
    ],
    "description": "Relaxed jogger-style trousers made for all-day comfort.",
    "originalPrice": 1199,
    "featured": false,
    "stock": 60,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Black",
      "Olive"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5
  },
  {
    "name": "Everyday Canvas Sneakers",
    "price": 1039,
    "category": "shoes",
    "gender": "unisex",
    "image": "assets/shoe-navy-canvas.jpg",
    "images": [
      "assets/shoe-navy-canvas.jpg"
    ],
    "description": "Light canvas sneakers that go with almost everything.",
    "originalPrice": 1299,
    "featured": true,
    "stock": 60,
    "sizes": [
      "6",
      "7",
      "8",
      "9",
      "10"
    ],
    "colors": [
      "Navy",
      "White"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5
  },
  {
    "name": "Mini Sling Crossbody Bag",
    "price": 779,
    "category": "bags",
    "gender": "women",
    "image": "assets/bag-sling-black.jpg",
    "images": [
      "assets/bag-sling-black.jpg"
    ],
    "description": "A compact sling bag for phone, wallet and daily essentials.",
    "originalPrice": 999,
    "featured": false,
    "stock": 60,
    "sizes": [
      "One Size"
    ],
    "colors": [
      "Matte Black"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5
  },
  {
    "name": "Daily Canvas Tote",
    "price": 566,
    "category": "bags",
    "gender": "women",
    "image": "assets/bag-tote-olive.jpg",
    "images": [
      "assets/bag-tote-olive.jpg"
    ],
    "description": "A roomy canvas tote for shopping, college or work.",
    "originalPrice": 699,
    "featured": false,
    "stock": 60,
    "sizes": [
      "One Size"
    ],
    "colors": [
      "Olive Green"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5
  },
  {
    "name": "Round Frame Sunglasses",
    "price": 683,
    "category": "eyewear",
    "gender": "unisex",
    "image": "assets/eye-round-tortoise.jpg",
    "images": [
      "assets/eye-round-tortoise.jpg"
    ],
    "description": "Lightweight UV-protection sunglasses with a classic round frame.",
    "originalPrice": 899,
    "featured": false,
    "stock": 60,
    "sizes": [
      "One Size"
    ],
    "colors": [
      "Tortoise Brown"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5
  },
  {
    "name": "Everyday Reversible Belt",
    "price": 552,
    "category": "accessories",
    "gender": "men",
    "image": "assets/acc-belt-reversible.jpg",
    "images": [
      "assets/acc-belt-reversible.jpg"
    ],
    "description": "A reversible black/brown belt with a polished buckle.",
    "originalPrice": 699,
    "featured": false,
    "stock": 60,
    "sizes": [
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Matte Black"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5
  },
  {
    "name": "Classic Cotton Polo T-Shirt",
    "price": 737,
    "category": "clothing",
    "gender": "men",
    "image": "assets/product-tshirt.jpg",
    "images": [
      "assets/product-tshirt.jpg"
    ],
    "description": "A smart polo tee in breathable cotton for work and weekends.",
    "originalPrice": 899,
    "featured": false,
    "stock": 60,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Navy",
      "White"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5
  },
  {
    "name": "Slim Chino Trousers",
    "price": 1231,
    "category": "clothing",
    "gender": "men",
    "image": "assets/product-trousers.jpg",
    "images": [
      "assets/product-trousers.jpg"
    ],
    "description": "Easy-stretch slim chinos that dress up or down.",
    "originalPrice": 1599,
    "featured": false,
    "stock": 60,
    "sizes": [
      "28",
      "30",
      "32",
      "34",
      "36"
    ],
    "colors": [
      "Khaki",
      "Olive"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5
  },
  {
    "name": "Mini Everyday Backpack",
    "price": 1013,
    "category": "bags",
    "gender": "unisex",
    "image": "assets/bag-backpack-navy.jpg",
    "images": [
      "assets/bag-backpack-navy.jpg"
    ],
    "description": "A compact backpack for college, commute and short trips.",
    "originalPrice": 1299,
    "featured": false,
    "stock": 60,
    "sizes": [
      "One Size"
    ],
    "colors": [
      "Deep Navy"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5
  },
  {
    "name": "Oversized Drop-Shoulder Tee",
    "price": 728,
    "category": "clothing",
    "gender": "unisex",
    "image": "assets/product-tshirt.jpg",
    "images": [
      "assets/product-tshirt.jpg"
    ],
    "description": "A roomy drop-shoulder tee in heavy cotton.",
    "originalPrice": 899,
    "featured": false,
    "stock": 60,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Black",
      "Beige"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5
  },
  {
    "name": "V-Neck Cotton Tee",
    "price": 506,
    "category": "clothing",
    "gender": "men",
    "image": "assets/product-tshirt.jpg",
    "images": [
      "assets/product-tshirt.jpg"
    ],
    "description": "A clean everyday v-neck in soft combed cotton.",
    "originalPrice": 649,
    "featured": false,
    "stock": 60,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "White",
      "Grey"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5
  },
  {
    "name": "Striped Casual Shirt",
    "price": 949,
    "category": "clothing",
    "gender": "men",
    "image": "assets/product-shirt.jpg",
    "images": [
      "assets/product-shirt.jpg"
    ],
    "description": "A light striped shirt for college and weekends.",
    "originalPrice": 1249,
    "featured": false,
    "stock": 60,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Blue",
      "White"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5
  },
  {
    "name": "Checked Flannel Shirt",
    "price": 1119,
    "category": "clothing",
    "gender": "men",
    "image": "assets/product-shirt.jpg",
    "images": [
      "assets/product-shirt.jpg"
    ],
    "description": "A warm checked shirt that layers easily.",
    "originalPrice": 1399,
    "featured": false,
    "stock": 60,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Red",
      "Green"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5
  },
  {
    "name": "Half Sleeve Linen Shirt",
    "price": 1065,
    "category": "clothing",
    "gender": "men",
    "image": "assets/product-linen-shirt.jpg",
    "images": [
      "assets/product-linen-shirt.jpg"
    ],
    "description": "Breathable half-sleeve shirt for hot days.",
    "originalPrice": 1299,
    "featured": false,
    "stock": 60,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Sand",
      "White"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5
  },
  {
    "name": "Pullover Fleece Hoodie",
    "price": 1308,
    "category": "clothing",
    "gender": "unisex",
    "image": "assets/product-hoodie.jpg",
    "images": [
      "assets/product-hoodie.jpg"
    ],
    "description": "A cosy fleece-lined pullover hoodie.",
    "originalPrice": 1699,
    "featured": false,
    "stock": 60,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Maroon",
      "Black"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5
  },
  {
    "name": "Basic Crew Sweatshirt",
    "price": 1026,
    "category": "clothing",
    "gender": "unisex",
    "image": "assets/product-sweatshirt.jpg",
    "images": [
      "assets/product-sweatshirt.jpg"
    ],
    "description": "A simple crew-neck sweatshirt for everyday wear.",
    "originalPrice": 1299,
    "featured": false,
    "stock": 60,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Grey",
      "Navy"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5
  },
  {
    "name": "Tapered Fit Jeans",
    "price": 1349,
    "category": "clothing",
    "gender": "men",
    "image": "assets/product-jeans.jpg",
    "images": [
      "assets/product-jeans.jpg"
    ],
    "description": "Comfortable tapered jeans with a little stretch.",
    "originalPrice": 1799,
    "featured": false,
    "stock": 60,
    "sizes": [
      "28",
      "30",
      "32",
      "34",
      "36"
    ],
    "colors": [
      "Black",
      "Blue"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5
  },
  {
    "name": "Cargo Pocket Trousers",
    "price": 1359,
    "category": "clothing",
    "gender": "unisex",
    "image": "assets/product-trousers.jpg",
    "images": [
      "assets/product-trousers.jpg"
    ],
    "description": "Utility cargo trousers with roomy side pockets.",
    "originalPrice": 1699,
    "featured": false,
    "stock": 60,
    "sizes": [
      "28",
      "30",
      "32",
      "34",
      "36"
    ],
    "colors": [
      "Olive",
      "Black"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5
  },
  {
    "name": "Track Pants Joggers",
    "price": 857,
    "category": "clothing",
    "gender": "unisex",
    "image": "assets/product-trousers.jpg",
    "images": [
      "assets/product-trousers.jpg"
    ],
    "description": "Soft track pants for gym, travel and home.",
    "originalPrice": 1099,
    "featured": false,
    "stock": 60,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Black",
      "Grey"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5
  },
  {
    "name": "Light Windcheater Jacket",
    "price": 1376,
    "category": "clothing",
    "gender": "unisex",
    "image": "assets/product-bomber.jpg",
    "images": [
      "assets/product-bomber.jpg"
    ],
    "description": "A lightweight jacket for breezy days and rain.",
    "originalPrice": 1699,
    "featured": false,
    "stock": 60,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Navy",
      "Black"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5
  },
  {
    "name": "Low-Top Canvas Shoes",
    "price": 911,
    "category": "shoes",
    "gender": "unisex",
    "image": "assets/shoe-olive-lowtop.jpg",
    "images": [
      "assets/shoe-olive-lowtop.jpg"
    ],
    "description": "Easy canvas shoes with a cushioned insole.",
    "originalPrice": 1199,
    "featured": false,
    "stock": 60,
    "sizes": [
      "6",
      "7",
      "8",
      "9",
      "10"
    ],
    "colors": [
      "Olive",
      "Gum"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5
  },
  {
    "name": "Slip-On Casual Sneakers",
    "price": 1184,
    "category": "shoes",
    "gender": "unisex",
    "image": "assets/shoe-charcoal-slipon.jpg",
    "images": [
      "assets/shoe-charcoal-slipon.jpg"
    ],
    "description": "Laceless slip-ons for quick everyday wear.",
    "originalPrice": 1499,
    "featured": false,
    "stock": 60,
    "sizes": [
      "6",
      "7",
      "8",
      "9",
      "10"
    ],
    "colors": [
      "Charcoal",
      "White"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5
  },
  {
    "name": "Laptop Backpack 20L",
    "price": 1475,
    "category": "bags",
    "gender": "unisex",
    "image": "assets/bag-laptop-grey.jpg",
    "images": [
      "assets/bag-laptop-grey.jpg"
    ],
    "description": "A 20L backpack with a padded laptop sleeve.",
    "originalPrice": 1799,
    "featured": false,
    "stock": 60,
    "sizes": [
      "One Size"
    ],
    "colors": [
      "Charcoal Grey"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5
  },
  {
    "name": "Printed Shopper Tote",
    "price": 538,
    "category": "bags",
    "gender": "women",
    "image": "assets/bag-tote-printed.jpg",
    "images": [
      "assets/bag-tote-printed.jpg"
    ],
    "description": "A light printed tote for groceries and college.",
    "originalPrice": 699,
    "featured": false,
    "stock": 60,
    "sizes": [
      "One Size"
    ],
    "colors": [
      "Cream",
      "Forest Green"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5
  },
  {
    "name": "Aviator Sunglasses",
    "price": 779,
    "category": "eyewear",
    "gender": "men",
    "image": "assets/eye-aviator-gold.jpg",
    "images": [
      "assets/eye-aviator-gold.jpg"
    ],
    "description": "Classic aviators with UV protection.",
    "originalPrice": 999,
    "featured": false,
    "stock": 60,
    "sizes": [
      "One Size"
    ],
    "colors": [
      "Gold",
      "Green"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5
  },
  {
    "name": "Blue-Light Screen Glasses",
    "price": 809,
    "category": "eyewear",
    "gender": "unisex",
    "image": "assets/eye-bluelight-clear.jpg",
    "images": [
      "assets/eye-bluelight-clear.jpg"
    ],
    "description": "Anti-glare frames for long screen hours.",
    "originalPrice": 999,
    "featured": false,
    "stock": 60,
    "sizes": [
      "One Size"
    ],
    "colors": [
      "Crystal Clear"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5
  },
  {
    "name": "Casual Canvas Belt",
    "price": 467,
    "category": "accessories",
    "gender": "men",
    "image": "assets/acc-belt-canvas.jpg",
    "images": [
      "assets/acc-belt-canvas.jpg"
    ],
    "description": "A sturdy canvas belt with a metal buckle.",
    "originalPrice": 599,
    "featured": false,
    "stock": 60,
    "sizes": [
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Olive Green"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5
  },
  {
    "name": "Chunky Cable-Knit Wool Sweater",
    "price": 1367,
    "category": "winter",
    "gender": "unisex",
    "image": "assets/winter-cable-sweater.jpg",
    "images": [
      "assets/winter-cable-sweater.jpg"
    ],
    "description": "Thick cable-knit oatmeal wool sweater built for crisp winter days.",
    "originalPrice": 1799,
    "featured": true,
    "stock": 60,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Oatmeal",
      "Cream"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.8
  },
  {
    "name": "Colorblock Streetwear Fleece Hoodie",
    "price": 1439,
    "category": "winter",
    "gender": "unisex",
    "image": "assets/winter-colorblock-hoodie.jpg",
    "images": [
      "assets/winter-colorblock-hoodie.jpg"
    ],
    "description": "Trendy burgundy, navy & cream colorblock oversized fleece hoodie.",
    "originalPrice": 1799,
    "featured": true,
    "stock": 60,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Burgundy/Navy"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.8
  },
  {
    "name": "Corduroy Sherpa Trucker Jacket",
    "price": 1885,
    "category": "winter",
    "gender": "men",
    "image": "assets/winter-corduroy-jacket.jpg",
    "images": [
      "assets/winter-corduroy-jacket.jpg"
    ],
    "description": "Warm tan ribbed corduroy jacket with plush cream sherpa collar.",
    "originalPrice": 2299,
    "featured": true,
    "stock": 60,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Tan",
      "Brown"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.8
  },
  {
    "name": "Charcoal Fleece Cargo Lowers",
    "price": 1077,
    "category": "winter",
    "gender": "men",
    "image": "assets/winter-cargo-joggers.jpg",
    "images": [
      "assets/winter-cargo-joggers.jpg"
    ],
    "description": "Heavyweight fleece-lined winter cargo joggers with cuffed ankles.",
    "originalPrice": 1399,
    "featured": true,
    "stock": 60,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Charcoal",
      "Black"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.8
  },
  {
    "name": "Nordic Fair Isle Knit Sweater",
    "price": 1500,
    "category": "winter",
    "gender": "women",
    "image": "assets/winter-fairisle-sweater.jpg",
    "images": [
      "assets/winter-fairisle-sweater.jpg"
    ],
    "description": "Festive Nordic Fair Isle patterned wool sweater in cream & burgundy.",
    "originalPrice": 1899,
    "featured": true,
    "stock": 60,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream/Burgundy"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.8
  },
  {
    "name": "Acid-Washed Sage Oversized Hoodie",
    "price": 1274,
    "category": "winter",
    "gender": "unisex",
    "image": "assets/winter-sage-hoodie.jpg",
    "images": [
      "assets/winter-sage-hoodie.jpg"
    ],
    "description": "Vintage acid-washed sage green heavyweight drop-shoulder hoodie.",
    "originalPrice": 1699,
    "featured": true,
    "stock": 60,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Sage Green"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.8
  },
  {
    "name": "Olive Quilted Puffer Bomber Jacket",
    "price": 1759,
    "category": "winter",
    "gender": "men",
    "image": "assets/winter-olive-puffer.jpg",
    "images": [
      "assets/winter-olive-puffer.jpg"
    ],
    "description": "Windproof olive quilted puffer bomber with stand collar & zip pockets.",
    "originalPrice": 2199,
    "featured": true,
    "stock": 60,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Olive"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.8
  },
  {
    "name": "Heavyweight Baggy Fleece Lowers",
    "price": 1013,
    "category": "winter",
    "gender": "unisex",
    "image": "assets/winter-baggy-sweatpants.jpg",
    "images": [
      "assets/winter-baggy-sweatpants.jpg"
    ],
    "description": "Ultra-soft oatmeal heather baggy winter sweatpants with drawstring.",
    "originalPrice": 1299,
    "featured": true,
    "stock": 60,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Oatmeal Grey"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.8
  },
  {
    "name": "Espresso Quarter-Zip Knit Sweater",
    "price": 1457,
    "category": "winter",
    "gender": "men",
    "image": "assets/winter-qzip-sweater.jpg",
    "images": [
      "assets/winter-qzip-sweater.jpg"
    ],
    "description": "Ribbed espresso brown quarter-zip winter sweater for smart layering.",
    "originalPrice": 1799,
    "featured": false,
    "stock": 60,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Espresso Brown"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.8
  },
  {
    "name": "Heavyweight Forest Fleece Hoodie",
    "price": 1443,
    "category": "winter",
    "gender": "unisex",
    "image": "assets/winter-oversized-hoodie.jpg",
    "images": [
      "assets/winter-oversized-hoodie.jpg"
    ],
    "description": "420 GSM deep forest green cotton fleece hoodie with double hood.",
    "originalPrice": 1899,
    "featured": false,
    "stock": 60,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Forest Green"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.8
  },
  {
    "name": "Suede Shearling Aviator Jacket",
    "price": 1974,
    "category": "winter",
    "gender": "men",
    "image": "assets/winter-shearling-jacket.jpg",
    "images": [
      "assets/winter-shearling-jacket.jpg"
    ],
    "description": "Chocolate faux-suede biker aviator jacket with warm shearling trim.",
    "originalPrice": 2499,
    "featured": false,
    "stock": 60,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Chocolate Brown"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.8
  },
  {
    "name": "Espresso Corduroy Winter Lowers",
    "price": 1229,
    "category": "winter",
    "gender": "unisex",
    "image": "assets/winter-corduroy-trousers.jpg",
    "images": [
      "assets/winter-corduroy-trousers.jpg"
    ],
    "description": "Relaxed-fit brown ribbed corduroy winter trousers for warm styling.",
    "originalPrice": 1499,
    "featured": false,
    "stock": 60,
    "sizes": [
      "28",
      "30",
      "32",
      "34",
      "36"
    ],
    "colors": [
      "Espresso Brown"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.8
  },
  {
    "name": "Navy & Cream Striped Knit Sweater",
    "price": 1231,
    "category": "winter",
    "gender": "women",
    "image": "assets/winter-striped-sweater.jpg",
    "images": [
      "assets/winter-striped-sweater.jpg"
    ],
    "description": "Chunky ribbed Breton-striped winter sweater in navy and cream.",
    "originalPrice": 1599,
    "featured": false,
    "stock": 60,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Navy/Cream"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.8
  },
  {
    "name": "Sherpa-Lined Winter Zip Hoodie",
    "price": 1715,
    "category": "winter",
    "gender": "unisex",
    "image": "assets/winter-zip-hoodie.jpg",
    "images": [
      "assets/winter-zip-hoodie.jpg"
    ],
    "description": "Full-zip heather grey hoodie lined inside with plush cream sherpa.",
    "originalPrice": 2199,
    "featured": false,
    "stock": 60,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Heather Grey"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.8
  },
  {
    "name": "Matte Black Quilted Puffer Jacket",
    "price": 1862,
    "category": "winter",
    "gender": "unisex",
    "image": "assets/winter-puffer-jacket.jpg",
    "images": [
      "assets/winter-puffer-jacket.jpg"
    ],
    "description": "Insulated hooded matte black puffer jacket for chilly nights.",
    "originalPrice": 2299,
    "featured": false,
    "stock": 60,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Matte Black"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.8
  },
  {
    "name": "Navy Thermal Striped Track Lowers",
    "price": 1013,
    "category": "winter",
    "gender": "men",
    "image": "assets/winter-track-lowers.jpg",
    "images": [
      "assets/winter-track-lowers.jpg"
    ],
    "description": "Warm brushed-fleece navy winter track pants with cream side stripe.",
    "originalPrice": 1299,
    "featured": false,
    "stock": 60,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Navy/Cream"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.8
  },
  {
    "name": "Camel Button-Up Knit Cardigan",
    "price": 1519,
    "category": "winter",
    "gender": "women",
    "image": "assets/winter-cardigan.jpg",
    "images": [
      "assets/winter-cardigan.jpg"
    ],
    "description": "Chunky camel knitted cardigan with tortoiseshell buttons and warmth.",
    "originalPrice": 1999,
    "featured": false,
    "stock": 60,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Camel"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.8
  },
  {
    "name": "Half-Zip Polar Fleece Pullover",
    "price": 1359,
    "category": "winter",
    "gender": "unisex",
    "image": "assets/winter-fleece-pullover.jpg",
    "images": [
      "assets/winter-fleece-pullover.jpg"
    ],
    "description": "Cozy cream & olive colorblock polar fleece half-zip pullover.",
    "originalPrice": 1699,
    "featured": false,
    "stock": 60,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream/Olive"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.8
  },
  {
    "name": "Tailored Charcoal Wool Overcoat",
    "price": 2377,
    "category": "winter",
    "gender": "men",
    "image": "assets/winter-wool-overcoat.jpg",
    "images": [
      "assets/winter-wool-overcoat.jpg"
    ],
    "description": "Sharp longline charcoal wool-blend overcoat with notched lapels.",
    "originalPrice": 2899,
    "featured": false,
    "stock": 60,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Charcoal"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.8
  },
  {
    "name": "Ribbed Charcoal Turtleneck Sweater",
    "price": 1077,
    "category": "winter",
    "gender": "unisex",
    "image": "assets/winter-turtleneck-sweater.jpg",
    "images": [
      "assets/winter-turtleneck-sweater.jpg"
    ],
    "description": "Sleek charcoal ribbed turtleneck pullover ideal under jackets.",
    "originalPrice": 1399,
    "featured": false,
    "stock": 60,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Charcoal"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.8
  },
  {
    "name": "Classic Navy Wool Varsity Jacket",
    "price": 1737,
    "category": "winter",
    "gender": "men",
    "image": "assets/winter-varsity-jacket.jpg",
    "images": [
      "assets/winter-varsity-jacket.jpg"
    ],
    "description": "Wool-blend navy & cream varsity jacket with striped ribbed trim.",
    "originalPrice": 2199,
    "featured": false,
    "stock": 60,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Navy/Cream"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.8
  },
  {
    "name": "Quilted Charcoal Puffer Vest",
    "price": 1199,
    "category": "winter",
    "gender": "men",
    "image": "assets/winter-puffer-vest.jpg",
    "images": [
      "assets/winter-puffer-vest.jpg"
    ],
    "description": "Lightweight insulated sleeveless gilet vest to layer over hoodies.",
    "originalPrice": 1599,
    "featured": false,
    "stock": 60,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Charcoal/Black"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.8
  },
  {
    "name": "Tan Suede Shearling Chelsea Boots",
    "price": 1759,
    "category": "shoes",
    "gender": "women",
    "image": "assets/winter-chelsea-boots.jpg",
    "images": [
      "assets/winter-chelsea-boots.jpg"
    ],
    "description": "Warm tan suede ankle boots with shearling trim and chunky lug sole.",
    "originalPrice": 2199,
    "featured": false,
    "stock": 60,
    "sizes": [
      "6",
      "7",
      "8",
      "9",
      "10"
    ],
    "colors": [
      "Tan Suede"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.8
  },
  {
    "name": "Winter Scarf, Beanie & Gloves Set",
    "price": 701,
    "category": "winter",
    "gender": "unisex",
    "image": "assets/winter-scarf-beanie.jpg",
    "images": [
      "assets/winter-scarf-beanie.jpg"
    ],
    "description": "3-piece burgundy & oatmeal ribbed wool scarf, beanie and gloves set.",
    "originalPrice": 899,
    "featured": false,
    "stock": 60,
    "sizes": [
      "One Size"
    ],
    "colors": [
      "Burgundy/Oatmeal"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.8
  },
  {
    "name": "Women's Pearl-Button Cable Cardigan",
    "price": 1538,
    "category": "winter",
    "gender": "women",
    "image": "assets/women-cropped-cardigan.jpg",
    "images": [
      "assets/women-cropped-cardigan.jpg"
    ],
    "description": "Cropped ivory cable-knit cardigan finished with delicate pearl buttons.",
    "originalPrice": 1899,
    "featured": true,
    "stock": 60,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory Cream"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.8
  },
  {
    "name": "Women's Blush Pink Cropped Puffer",
    "price": 1671,
    "category": "winter",
    "gender": "women",
    "image": "assets/women-pink-puffer.jpg",
    "images": [
      "assets/women-pink-puffer.jpg"
    ],
    "description": "Chic dusty-rose cropped quilted puffer jacket with high stand collar.",
    "originalPrice": 2199,
    "featured": true,
    "stock": 60,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Blush Pink"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.8
  },
  {
    "name": "Women's Belted Beige Trench Coat",
    "price": 2369,
    "category": "winter",
    "gender": "women",
    "image": "assets/women-beige-trench.jpg",
    "images": [
      "assets/women-beige-trench.jpg"
    ],
    "description": "Double-breasted warm wool-blend trench overcoat with waist belt.",
    "originalPrice": 2999,
    "featured": true,
    "stock": 60,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Warm Beige"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.8
  },
  {
    "name": "Women's Burgundy Ribbed Sweater Dress",
    "price": 1639,
    "category": "winter",
    "gender": "women",
    "image": "assets/women-sweater-dress.jpg",
    "images": [
      "assets/women-sweater-dress.jpg"
    ],
    "description": "Cozy ribbed turtleneck knit midi sweater dress for winter evenings.",
    "originalPrice": 1999,
    "featured": false,
    "stock": 60,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Burgundy"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.8
  },
  {
    "name": "Women's Lavender Oversized Hoodie",
    "price": 1308,
    "category": "winter",
    "gender": "women",
    "image": "assets/women-lavender-hoodie.jpg",
    "images": [
      "assets/women-lavender-hoodie.jpg"
    ],
    "description": "Soft pastel lavender brushed-fleece oversized hoodie with front pocket.",
    "originalPrice": 1699,
    "featured": false,
    "stock": 60,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Pastel Lavender"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.8
  },
  {
    "name": "Women's High-Waist Wool Trousers",
    "price": 1403,
    "category": "clothing",
    "gender": "women",
    "image": "assets/women-wide-trousers.jpg",
    "images": [
      "assets/women-wide-trousers.jpg"
    ],
    "description": "Tailored high-waist pleated wide-leg wool-blend winter lowers.",
    "originalPrice": 1799,
    "featured": false,
    "stock": 60,
    "sizes": [
      "26",
      "28",
      "30",
      "32",
      "34"
    ],
    "colors": [
      "Taupe Beige"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.8
  },
  {
    "name": "Women's Emerald Floral Midi Dress",
    "price": 1538,
    "category": "clothing",
    "gender": "women",
    "image": "assets/women-midi-dress.jpg",
    "images": [
      "assets/women-midi-dress.jpg"
    ],
    "description": "Flowy emerald green floral wrap midi dress with waist tie.",
    "originalPrice": 1899,
    "featured": true,
    "stock": 60,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Emerald Green"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.8
  },
  {
    "name": "Women's Charcoal Pleated Midi Skirt",
    "price": 1169,
    "category": "clothing",
    "gender": "women",
    "image": "assets/women-pleated-skirt.jpg",
    "images": [
      "assets/women-pleated-skirt.jpg"
    ],
    "description": "Structured high-waist charcoal pleated wool-blend midi skirt.",
    "originalPrice": 1499,
    "featured": false,
    "stock": 60,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Charcoal"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.8
  },
  {
    "name": "Men's Tailored Navy Smart Blazer",
    "price": 2051,
    "category": "clothing",
    "gender": "men",
    "image": "assets/men-navy-blazer.jpg",
    "images": [
      "assets/men-navy-blazer.jpg"
    ],
    "description": "Sharp structured deep navy smart-casual blazer for events & office.",
    "originalPrice": 2699,
    "featured": true,
    "stock": 60,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Deep Navy"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.8
  },
  {
    "name": "Men's Textured Ribbed Knit Polo",
    "price": 1199,
    "category": "clothing",
    "gender": "men",
    "image": "assets/men-knit-polo.jpg",
    "images": [
      "assets/men-knit-polo.jpg"
    ],
    "description": "Old-money cream & olive vertical-ribbed long-sleeve knit polo sweater.",
    "originalPrice": 1499,
    "featured": false,
    "stock": 60,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Cream/Olive"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.8
  },
  {
    "name": "Men's Olive Utility Cargo Pants",
    "price": 1475,
    "category": "clothing",
    "gender": "men",
    "image": "assets/men-cargo-pants.jpg",
    "images": [
      "assets/men-cargo-pants.jpg"
    ],
    "description": "Relaxed-fit deep olive cotton-twill cargo lowers with utility pockets.",
    "originalPrice": 1799,
    "featured": false,
    "stock": 60,
    "sizes": [
      "28",
      "30",
      "32",
      "34",
      "36"
    ],
    "colors": [
      "Deep Olive"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.8
  },
  {
    "name": "Men's Camel Suede Bomber Jacket",
    "price": 1770,
    "category": "winter",
    "gender": "men",
    "image": "assets/men-suede-bomber.jpg",
    "images": [
      "assets/men-suede-bomber.jpg"
    ],
    "description": "Sleek camel tan faux-suede bomber jacket with matte black zipper.",
    "originalPrice": 2299,
    "featured": true,
    "stock": 60,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Camel Tan"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.8
  },
  {
    "name": "Women's Pastel Sage Oversized Sweatshirt",
    "price": 1145,
    "category": "winter",
    "gender": "women",
    "image": "assets/women-sage-sweatshirt.jpg",
    "images": [
      "assets/women-sage-sweatshirt.jpg"
    ],
    "description": "Soft brushed-fleece pastel sage crewneck sweatshirt with relaxed fit.",
    "originalPrice": 1449,
    "featured": false,
    "stock": 60,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Pastel Sage"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.8
  },
  {
    "name": "Women's Cream Ribbed Knit Crop Top",
    "price": 599,
    "category": "clothing",
    "gender": "women",
    "image": "assets/women-ribbed-croptop.jpg",
    "images": [
      "assets/women-ribbed-croptop.jpg"
    ],
    "description": "Chic ivory mock-neck ribbed knit long-sleeve top for effortless layering.",
    "originalPrice": 799,
    "featured": true,
    "stock": 60,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Ivory Cream"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.8
  },
  {
    "name": "Women's High-Waist Straight Blue Denim",
    "price": 1279,
    "category": "clothing",
    "gender": "women",
    "image": "assets/women-highwaist-denim.jpg",
    "images": [
      "assets/women-highwaist-denim.jpg"
    ],
    "description": "Classic light-wash high-waist straight-leg denim jeans with comfort stretch.",
    "originalPrice": 1599,
    "featured": true,
    "stock": 60,
    "sizes": [
      "26",
      "28",
      "30",
      "32",
      "34"
    ],
    "colors": [
      "Light Blue"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.8
  },
  {
    "name": "Women's Classic Black Tailored Blazer",
    "price": 1793,
    "category": "clothing",
    "gender": "women",
    "image": "assets/women-black-blazer.jpg",
    "images": [
      "assets/women-black-blazer.jpg"
    ],
    "description": "Structured jet-black single-breasted blazer for workwear and evening looks.",
    "originalPrice": 2299,
    "featured": true,
    "stock": 60,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Jet Black"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.8
  }
];

// Syncs the curated catalog into MongoDB (also called automatically when the server starts).
async function syncProducts() {
  // Deactivate any old, stale, or wrong-category product documents not matching an exact curated (name, category) pair.
  await Product.updateMany(
    { $nor: products.map(p => ({ name: p.name, category: p.category })) },
    { $set: { active: false } }
  );
  for (const product of products) {
    await Product.findOneAndUpdate(
      { name: product.name, category: product.category },
      { $set: product },
      { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true }
    );
  }
  return products.length;
}
module.exports = { products, syncProducts };

async function main() {
  await connectDB();
  console.log(`Seeded/updated ${await syncProducts()} curated VASTRA fashion products (market prices with 18-25% OFF).`);
}
if (require.main === module) {
  main().catch(err => { console.error("Product seeding failed:", err.message); process.exitCode = 1; })
    .finally(async () => { await mongoose.disconnect().catch(() => {}); });
}
