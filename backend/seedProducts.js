require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Product = require("./models/Product");
const products = [
  {
    "name": "Essential Cotton T-Shirt",
    "price": 399,
    "category": "clothing",
    "image": "assets/product-tshirt.jpg",
    "images": [
      "assets/product-tshirt.jpg"
    ],
    "description": "A soft everyday tee with a clean, versatile fit.",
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
      "Black"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5,
    "gender": "unisex"
  },
  {
    "name": "Relaxed Premium Hoodie",
    "price": 799,
    "category": "clothing",
    "image": "assets/product-hoodie.jpg",
    "images": [
      "assets/product-hoodie.jpg"
    ],
    "description": "A relaxed layer with a modern streetwear silhouette.",
    "originalPrice": 1099,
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
    "rating": 4.5,
    "gender": "unisex"
  },
  {
    "name": "Straight Fit Denim Jeans",
    "price": 799,
    "category": "clothing",
    "image": "assets/product-jeans.jpg",
    "images": [
      "assets/product-jeans.jpg"
    ],
    "description": "Timeless denim with an easy straight-leg fit.",
    "originalPrice": 1099,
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
    "rating": 4.5,
    "gender": "men"
  },
  {
    "name": "Oxford Casual Shirt",
    "price": 699,
    "category": "clothing",
    "image": "assets/product-shirt.jpg",
    "images": [
      "assets/product-shirt.jpg"
    ],
    "description": "A polished everyday shirt for workdays and weekends.",
    "originalPrice": 999,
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
    "rating": 4.5,
    "gender": "men"
  },
  {
    "name": "Minimal Utility Jacket",
    "price": 849,
    "category": "clothing",
    "image": "assets/product-bomber.jpg",
    "images": [
      "assets/product-bomber.jpg"
    ],
    "description": "A versatile outer layer with clean lines and useful pockets.",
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
      "Olive",
      "Black"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5,
    "gender": "men"
  },
  {
    "name": "Everyday Crewneck Sweatshirt",
    "price": 699,
    "category": "clothing",
    "image": "assets/product-sweatshirt.jpg",
    "images": [
      "assets/product-sweatshirt.jpg"
    ],
    "description": "A comfortable crewneck made for effortless layering.",
    "originalPrice": 999,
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
    "rating": 4.5,
    "gender": "unisex"
  },
  {
    "name": "Linen Blend Summer Shirt",
    "price": 649,
    "category": "clothing",
    "image": "assets/product-linen-shirt.jpg",
    "images": [
      "assets/product-linen-shirt.jpg"
    ],
    "description": "Breathable, relaxed styling for warm-weather days.",
    "originalPrice": 899,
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
    "rating": 4.5,
    "gender": "men"
  },
  {
    "name": "Wide-Leg Casual Trousers",
    "price": 749,
    "category": "clothing",
    "image": "assets/product-trousers.jpg",
    "images": [
      "assets/product-trousers.jpg"
    ],
    "description": "Modern wide-leg trousers with an easy drape.",
    "originalPrice": 999,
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
    "rating": 4.5,
    "gender": "women"
  },
  {
    "name": "Classic White Sneakers",
    "price": 799,
    "category": "shoes",
    "image": "assets/product-white-sneakers.jpg",
    "images": [
      "assets/product-white-sneakers.jpg"
    ],
    "description": "A clean sneaker profile designed for everyday outfits.",
    "originalPrice": 1099,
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
      "Red"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5,
    "gender": "unisex"
  },
  {
    "name": "Retro Street Sneakers",
    "price": 799,
    "category": "shoes",
    "image": "assets/product-retro-sneakers.jpg",
    "images": [
      "assets/product-retro-sneakers.jpg"
    ],
    "description": "Retro-inspired trainers with a sporty finish.",
    "originalPrice": 1099,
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
    "rating": 4.5,
    "gender": "unisex"
  },
  {
    "name": "Structured Everyday Backpack",
    "price": 649,
    "category": "bags",
    "image": "assets/product-backpack.jpg",
    "images": [
      "assets/product-backpack.jpg"
    ],
    "description": "A streamlined backpack for daily essentials.",
    "originalPrice": 899,
    "featured": true,
    "stock": 60,
    "sizes": [
      "One Size"
    ],
    "colors": [
      "Black",
      "Olive"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5,
    "gender": "unisex"
  },
  {
    "name": "Minimal Crossbody Bag",
    "price": 599,
    "category": "bags",
    "image": "assets/product-crossbody.jpg",
    "images": [
      "assets/product-crossbody.jpg"
    ],
    "description": "A compact crossbody bag for hands-free everyday carry.",
    "originalPrice": 799,
    "featured": false,
    "stock": 60,
    "sizes": [
      "One Size"
    ],
    "colors": [
      "Black",
      "Tan"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5,
    "gender": "women"
  },
  {
    "name": "Modern Black Sunglasses",
    "price": 499,
    "category": "eyewear",
    "image": "assets/product-sunglasses.jpg",
    "images": [
      "assets/product-sunglasses.jpg"
    ],
    "description": "A timeless frame that adds a sharp finishing touch.",
    "originalPrice": 699,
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
    "rating": 4.5,
    "gender": "unisex"
  },
  {
    "name": "Everyday Optical Frames",
    "price": 599,
    "category": "eyewear",
    "image": "assets/product-glasses.jpg",
    "images": [
      "assets/product-glasses.jpg"
    ],
    "description": "Lightweight, understated frames for a clean look.",
    "originalPrice": 799,
    "featured": false,
    "stock": 60,
    "sizes": [
      "One Size"
    ],
    "colors": [
      "Black",
      "Tortoise"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5,
    "gender": "unisex"
  },
  {
    "name": "Classic Leather-Look Belt",
    "price": 399,
    "category": "accessories",
    "image": "assets/product-belt.jpg",
    "images": [
      "assets/product-belt.jpg"
    ],
    "description": "A versatile finishing detail for smart-casual outfits.",
    "originalPrice": 599,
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
      "Brown"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5,
    "gender": "men"
  },
  {
    "name": "Ribbed Knit Beanie",
    "price": 299,
    "category": "accessories",
    "image": "assets/product-hoodie.jpg",
    "images": [
      "assets/product-hoodie.jpg"
    ],
    "description": "A soft ribbed beanie for cool days and relaxed fits.",
    "originalPrice": 399,
    "featured": false,
    "stock": 60,
    "sizes": [
      "One Size"
    ],
    "colors": [
      "Black",
      "Grey"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5,
    "gender": "unisex"
  },
  {
    "name": "Minimal Everyday Tote",
    "price": 499,
    "category": "bags",
    "image": "assets/product-tote.jpg",
    "images": [
      "assets/product-tote.jpg"
    ],
    "description": "A reusable carryall with a simple, roomy silhouette.",
    "originalPrice": 699,
    "featured": false,
    "stock": 60,
    "sizes": [
      "One Size"
    ],
    "colors": [
      "Natural",
      "Black"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.5,
    "gender": "women"
  },
  {
    "name": "Lightweight Bomber Jacket",
    "price": 849,
    "category": "clothing",
    "image": "assets/product-bomber.jpg",
    "images": [
      "assets/product-bomber.jpg"
    ],
    "description": "An easy-to-style jacket for transitional weather.",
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
    "rating": 4.5,
    "gender": "men"
  },
  {
    "name": "Basic Round Neck Tee",
    "price": 249,
    "category": "clothing",
    "image": "assets/product-tshirt.jpg",
    "images": [
      "assets/product-tshirt.jpg"
    ],
    "description": "A light, breathable round-neck tee for everyday wear.",
    "originalPrice": 399,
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
    "rating": 4.3,
    "gender": "unisex"
  },
  {
    "name": "Printed Graphic T-Shirt",
    "price": 299,
    "category": "clothing",
    "image": "assets/product-tshirt.jpg",
    "images": [
      "assets/product-tshirt.jpg"
    ],
    "description": "A soft cotton T-shirt with a simple street-style look.",
    "originalPrice": 399,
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
    "rating": 4.3,
    "gender": "unisex"
  },
  {
    "name": "Cotton Casual Shirt",
    "price": 499,
    "category": "clothing",
    "image": "assets/product-shirt.jpg",
    "images": [
      "assets/product-shirt.jpg"
    ],
    "description": "A easy-care cotton shirt for college, office or outings.",
    "originalPrice": 699,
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
    "rating": 4.3,
    "gender": "men"
  },
  {
    "name": "Lightweight Zip Hoodie",
    "price": 599,
    "category": "clothing",
    "image": "assets/product-hoodie.jpg",
    "images": [
      "assets/product-hoodie.jpg"
    ],
    "description": "A light zip-up hoodie for cool evenings and travel.",
    "originalPrice": 799,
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
    "rating": 4.3,
    "gender": "unisex"
  },
  {
    "name": "Slim Fit Denim Jeans",
    "price": 699,
    "category": "clothing",
    "image": "assets/product-jeans.jpg",
    "images": [
      "assets/product-jeans.jpg"
    ],
    "description": "Comfortable stretch denim with a clean slim fit.",
    "originalPrice": 999,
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
    "rating": 4.3,
    "gender": "men"
  },
  {
    "name": "Casual Jogger Trousers",
    "price": 499,
    "category": "clothing",
    "image": "assets/product-trousers.jpg",
    "images": [
      "assets/product-trousers.jpg"
    ],
    "description": "Relaxed jogger-style trousers made for all-day comfort.",
    "originalPrice": 699,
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
    "rating": 4.3,
    "gender": "unisex"
  },
  {
    "name": "Everyday Canvas Sneakers",
    "price": 649,
    "category": "shoes",
    "image": "assets/product-white-sneakers.jpg",
    "images": [
      "assets/product-white-sneakers.jpg"
    ],
    "description": "Light canvas sneakers that go with almost everything.",
    "originalPrice": 899,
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
    "rating": 4.3,
    "gender": "unisex"
  },
  {
    "name": "Mini Sling Crossbody Bag",
    "price": 349,
    "category": "bags",
    "image": "assets/product-crossbody.jpg",
    "images": [
      "assets/product-crossbody.jpg"
    ],
    "description": "A compact sling bag for phone, wallet and daily essentials.",
    "originalPrice": 499,
    "featured": false,
    "stock": 60,
    "sizes": [
      "One Size"
    ],
    "colors": [
      "Black",
      "Tan"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.3,
    "gender": "women"
  },
  {
    "name": "Daily Canvas Tote",
    "price": 299,
    "category": "bags",
    "image": "assets/product-tote.jpg",
    "images": [
      "assets/product-tote.jpg"
    ],
    "description": "A roomy canvas tote for shopping, college or work.",
    "originalPrice": 399,
    "featured": false,
    "stock": 60,
    "sizes": [
      "One Size"
    ],
    "colors": [
      "Beige",
      "Black"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.3,
    "gender": "women"
  },
  {
    "name": "Round Frame Sunglasses",
    "price": 349,
    "category": "eyewear",
    "image": "assets/product-sunglasses.jpg",
    "images": [
      "assets/product-sunglasses.jpg"
    ],
    "description": "Lightweight UV-protection sunglasses with a classic round frame.",
    "originalPrice": 499,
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
    "rating": 4.3,
    "gender": "unisex"
  },
  {
    "name": "Everyday Reversible Belt",
    "price": 299,
    "category": "accessories",
    "image": "assets/product-belt.jpg",
    "images": [
      "assets/product-belt.jpg"
    ],
    "description": "A reversible black/brown belt with a polished buckle.",
    "originalPrice": 399,
    "featured": false,
    "stock": 60,
    "sizes": [
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Black",
      "Brown"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.3,
    "gender": "men"
  },
  {
    "name": "Classic Cotton Polo T-Shirt",
    "price": 449,
    "category": "clothing",
    "image": "assets/product-tshirt.jpg",
    "images": [
      "assets/product-tshirt.jpg"
    ],
    "description": "A smart polo tee in breathable cotton for work and weekends.",
    "originalPrice": 599,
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
    "rating": 4.4,
    "gender": "men"
  },
  {
    "name": "Slim Chino Trousers",
    "price": 699,
    "category": "clothing",
    "image": "assets/product-trousers.jpg",
    "images": [
      "assets/product-trousers.jpg"
    ],
    "description": "Easy-stretch slim chinos that dress up or down.",
    "originalPrice": 999,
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
    "rating": 4.4,
    "gender": "men"
  },
  {
    "name": "Mini Everyday Backpack",
    "price": 549,
    "category": "bags",
    "image": "assets/product-backpack.jpg",
    "images": [
      "assets/product-backpack.jpg"
    ],
    "description": "A compact backpack for college, commute and short trips.",
    "originalPrice": 799,
    "featured": false,
    "stock": 60,
    "sizes": [
      "One Size"
    ],
    "colors": [
      "Black",
      "Navy"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.3,
    "gender": "unisex"
  },
  {
    "name": "Oversized Drop-Shoulder Tee",
    "price": 449,
    "category": "clothing",
    "image": "assets/product-tshirt.jpg",
    "images": [
      "assets/product-tshirt.jpg"
    ],
    "description": "A roomy drop-shoulder tee in heavy cotton.",
    "originalPrice": 599,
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
    "rating": 4.4,
    "gender": "unisex"
  },
  {
    "name": "V-Neck Cotton Tee",
    "price": 349,
    "category": "clothing",
    "image": "assets/product-tshirt.jpg",
    "images": [
      "assets/product-tshirt.jpg"
    ],
    "description": "A clean everyday v-neck in soft combed cotton.",
    "originalPrice": 499,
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
    "rating": 4.3,
    "gender": "men"
  },
  {
    "name": "Striped Casual Shirt",
    "price": 549,
    "category": "clothing",
    "image": "assets/product-shirt.jpg",
    "images": [
      "assets/product-shirt.jpg"
    ],
    "description": "A light striped shirt for college and weekends.",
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
      "Blue",
      "White"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.3,
    "gender": "men"
  },
  {
    "name": "Checked Flannel Shirt",
    "price": 649,
    "category": "clothing",
    "image": "assets/product-shirt.jpg",
    "images": [
      "assets/product-shirt.jpg"
    ],
    "description": "A warm checked shirt that layers easily.",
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
      "Red",
      "Green"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.4,
    "gender": "men"
  },
  {
    "name": "Half Sleeve Linen Shirt",
    "price": 599,
    "category": "clothing",
    "image": "assets/product-linen-shirt.jpg",
    "images": [
      "assets/product-linen-shirt.jpg"
    ],
    "description": "Breathable half-sleeve shirt for hot days.",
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
      "Sand",
      "White"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.3,
    "gender": "men"
  },
  {
    "name": "Pullover Fleece Hoodie",
    "price": 749,
    "category": "clothing",
    "image": "assets/product-hoodie.jpg",
    "images": [
      "assets/product-hoodie.jpg"
    ],
    "description": "A cosy fleece-lined pullover hoodie.",
    "originalPrice": 999,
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
    "rating": 4.5,
    "gender": "unisex"
  },
  {
    "name": "Basic Crew Sweatshirt",
    "price": 549,
    "category": "clothing",
    "image": "assets/product-sweatshirt.jpg",
    "images": [
      "assets/product-sweatshirt.jpg"
    ],
    "description": "A simple crew-neck sweatshirt for everyday wear.",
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
      "Grey",
      "Navy"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.3,
    "gender": "unisex"
  },
  {
    "name": "Tapered Fit Jeans",
    "price": 699,
    "category": "clothing",
    "image": "assets/product-jeans.jpg",
    "images": [
      "assets/product-jeans.jpg"
    ],
    "description": "Comfortable tapered jeans with a little stretch.",
    "originalPrice": 999,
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
    "rating": 4.4,
    "gender": "men"
  },
  {
    "name": "Cargo Pocket Trousers",
    "price": 699,
    "category": "clothing",
    "image": "assets/product-trousers.jpg",
    "images": [
      "assets/product-trousers.jpg"
    ],
    "description": "Utility cargo trousers with roomy side pockets.",
    "originalPrice": 999,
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
    "rating": 4.3,
    "gender": "unisex"
  },
  {
    "name": "Track Pants Joggers",
    "price": 449,
    "category": "clothing",
    "image": "assets/product-trousers.jpg",
    "images": [
      "assets/product-trousers.jpg"
    ],
    "description": "Soft track pants for gym, travel and home.",
    "originalPrice": 599,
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
    "rating": 4.2,
    "gender": "unisex"
  },
  {
    "name": "Light Windcheater Jacket",
    "price": 799,
    "category": "clothing",
    "image": "assets/product-bomber.jpg",
    "images": [
      "assets/product-bomber.jpg"
    ],
    "description": "A lightweight jacket for breezy days and rain.",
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
      "Navy",
      "Black"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.3,
    "gender": "unisex"
  },
  {
    "name": "Low-Top Canvas Shoes",
    "price": 599,
    "category": "shoes",
    "image": "assets/product-white-sneakers.jpg",
    "images": [
      "assets/product-white-sneakers.jpg"
    ],
    "description": "Easy canvas shoes with a cushioned insole.",
    "originalPrice": 799,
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
      "White",
      "Black"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.3,
    "gender": "unisex"
  },
  {
    "name": "Slip-On Casual Sneakers",
    "price": 699,
    "category": "shoes",
    "image": "assets/product-retro-sneakers.jpg",
    "images": [
      "assets/product-retro-sneakers.jpg"
    ],
    "description": "Laceless slip-ons for quick everyday wear.",
    "originalPrice": 999,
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
      "Grey",
      "Navy"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.3,
    "gender": "unisex"
  },
  {
    "name": "Laptop Backpack 20L",
    "price": 799,
    "category": "bags",
    "image": "assets/product-backpack.jpg",
    "images": [
      "assets/product-backpack.jpg"
    ],
    "description": "A 20L backpack with a padded laptop sleeve.",
    "originalPrice": 1099,
    "featured": false,
    "stock": 60,
    "sizes": [
      "One Size"
    ],
    "colors": [
      "Black",
      "Grey"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.4,
    "gender": "unisex"
  },
  {
    "name": "Printed Shopper Tote",
    "price": 299,
    "category": "bags",
    "image": "assets/product-tote.jpg",
    "images": [
      "assets/product-tote.jpg"
    ],
    "description": "A light printed tote for groceries and college.",
    "originalPrice": 399,
    "featured": false,
    "stock": 60,
    "sizes": [
      "One Size"
    ],
    "colors": [
      "Natural",
      "Black"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.2,
    "gender": "women"
  },
  {
    "name": "Aviator Sunglasses",
    "price": 449,
    "category": "eyewear",
    "image": "assets/product-sunglasses.jpg",
    "images": [
      "assets/product-sunglasses.jpg"
    ],
    "description": "Classic aviators with UV protection.",
    "originalPrice": 599,
    "featured": false,
    "stock": 60,
    "sizes": [
      "One Size"
    ],
    "colors": [
      "Gold",
      "Black"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.3,
    "gender": "men"
  },
  {
    "name": "Blue-Light Screen Glasses",
    "price": 499,
    "category": "eyewear",
    "image": "assets/product-glasses.jpg",
    "images": [
      "assets/product-glasses.jpg"
    ],
    "description": "Anti-glare frames for long screen hours.",
    "originalPrice": 699,
    "featured": false,
    "stock": 60,
    "sizes": [
      "One Size"
    ],
    "colors": [
      "Black",
      "Clear"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.3,
    "gender": "unisex"
  },
  {
    "name": "Casual Canvas Belt",
    "price": 299,
    "category": "accessories",
    "image": "assets/product-belt.jpg",
    "images": [
      "assets/product-belt.jpg"
    ],
    "description": "A sturdy canvas belt with a metal buckle.",
    "originalPrice": 399,
    "featured": false,
    "stock": 60,
    "sizes": [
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
    "rating": 4.2,
    "gender": "men"
  },
  {
    "name": "Chunky Cable-Knit Wool Sweater",
    "price": 749,
    "category": "winter",
    "image": "assets/winter-cable-sweater.jpg",
    "images": [
      "assets/winter-cable-sweater.jpg"
    ],
    "description": "Thick cable-knit oatmeal wool sweater built for crisp winter days.",
    "originalPrice": 949,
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
    "rating": 4.8,
    "gender": "unisex"
  },
  {
    "name": "Colorblock Streetwear Fleece Hoodie",
    "price": 699,
    "category": "winter",
    "image": "assets/winter-colorblock-hoodie.jpg",
    "images": [
      "assets/winter-colorblock-hoodie.jpg"
    ],
    "description": "Trendy burgundy, navy & cream colorblock oversized fleece hoodie.",
    "originalPrice": 899,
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
    "rating": 4.8,
    "gender": "unisex"
  },
  {
    "name": "Corduroy Sherpa Trucker Jacket",
    "price": 899,
    "category": "winter",
    "image": "assets/winter-corduroy-jacket.jpg",
    "images": [
      "assets/winter-corduroy-jacket.jpg"
    ],
    "description": "Warm tan ribbed corduroy jacket with plush cream sherpa collar.",
    "originalPrice": 1149,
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
    "rating": 4.9,
    "gender": "men"
  },
  {
    "name": "Charcoal Fleece Cargo Lowers",
    "price": 599,
    "category": "winter",
    "image": "assets/winter-cargo-joggers.jpg",
    "images": [
      "assets/winter-cargo-joggers.jpg"
    ],
    "description": "Heavyweight fleece-lined winter cargo joggers with cuffed ankles.",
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
      "Charcoal",
      "Black"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.7,
    "gender": "men"
  },
  {
    "name": "Nordic Fair Isle Knit Sweater",
    "price": 799,
    "category": "winter",
    "image": "assets/winter-fairisle-sweater.jpg",
    "images": [
      "assets/winter-fairisle-sweater.jpg"
    ],
    "description": "Festive Nordic Fair Isle patterned wool sweater in cream & burgundy.",
    "originalPrice": 999,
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
    "rating": 4.8,
    "gender": "women"
  },
  {
    "name": "Acid-Washed Sage Oversized Hoodie",
    "price": 649,
    "category": "winter",
    "image": "assets/winter-sage-hoodie.jpg",
    "images": [
      "assets/winter-sage-hoodie.jpg"
    ],
    "description": "Vintage acid-washed sage green heavyweight drop-shoulder hoodie.",
    "originalPrice": 799,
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
    "rating": 4.7,
    "gender": "unisex"
  },
  {
    "name": "Olive Quilted Puffer Bomber Jacket",
    "price": 849,
    "category": "winter",
    "image": "assets/winter-olive-puffer.jpg",
    "images": [
      "assets/winter-olive-puffer.jpg"
    ],
    "description": "Windproof olive quilted puffer bomber with stand collar & zip pockets.",
    "originalPrice": 1099,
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
    "rating": 4.8,
    "gender": "men"
  },
  {
    "name": "Heavyweight Baggy Fleece Lowers",
    "price": 549,
    "category": "winter",
    "image": "assets/winter-baggy-sweatpants.jpg",
    "images": [
      "assets/winter-baggy-sweatpants.jpg"
    ],
    "description": "Ultra-soft oatmeal heather baggy winter sweatpants with drawstring.",
    "originalPrice": 699,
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
    "rating": 4.7,
    "gender": "unisex"
  },
  {
    "name": "Espresso Quarter-Zip Knit Sweater",
    "price": 749,
    "category": "winter",
    "image": "assets/winter-qzip-sweater.jpg",
    "images": [
      "assets/winter-qzip-sweater.jpg"
    ],
    "description": "Ribbed espresso brown quarter-zip winter sweater for smart layering.",
    "originalPrice": 949,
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
    "rating": 4.7,
    "gender": "men"
  },
  {
    "name": "Heavyweight Forest Fleece Hoodie",
    "price": 699,
    "category": "winter",
    "image": "assets/winter-oversized-hoodie.jpg",
    "images": [
      "assets/winter-oversized-hoodie.jpg"
    ],
    "description": "420 GSM deep forest green cotton fleece hoodie with double hood.",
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
      "Forest Green"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.8,
    "gender": "unisex"
  },
  {
    "name": "Suede Shearling Aviator Jacket",
    "price": 899,
    "category": "winter",
    "image": "assets/winter-shearling-jacket.jpg",
    "images": [
      "assets/winter-shearling-jacket.jpg"
    ],
    "description": "Chocolate faux-suede biker aviator jacket with warm shearling trim.",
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
      "Chocolate Brown"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.9,
    "gender": "men"
  },
  {
    "name": "Espresso Corduroy Winter Lowers",
    "price": 649,
    "category": "winter",
    "image": "assets/winter-corduroy-trousers.jpg",
    "images": [
      "assets/winter-corduroy-trousers.jpg"
    ],
    "description": "Relaxed-fit brown ribbed corduroy winter trousers for warm styling.",
    "originalPrice": 849,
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
    "rating": 4.7,
    "gender": "unisex"
  },
  {
    "name": "Navy & Cream Striped Knit Sweater",
    "price": 699,
    "category": "winter",
    "image": "assets/winter-striped-sweater.jpg",
    "images": [
      "assets/winter-striped-sweater.jpg"
    ],
    "description": "Chunky ribbed Breton-striped winter sweater in navy and cream.",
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
      "Navy/Cream"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.7,
    "gender": "women"
  },
  {
    "name": "Sherpa-Lined Winter Zip Hoodie",
    "price": 799,
    "category": "winter",
    "image": "assets/winter-zip-hoodie.jpg",
    "images": [
      "assets/winter-zip-hoodie.jpg"
    ],
    "description": "Full-zip heather grey hoodie lined inside with plush cream sherpa.",
    "originalPrice": 999,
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
    "rating": 4.8,
    "gender": "unisex"
  },
  {
    "name": "Matte Black Quilted Puffer Jacket",
    "price": 899,
    "category": "winter",
    "image": "assets/winter-puffer-jacket.jpg",
    "images": [
      "assets/winter-puffer-jacket.jpg"
    ],
    "description": "Insulated hooded matte black puffer jacket for chilly nights.",
    "originalPrice": 1149,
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
    "rating": 4.9,
    "gender": "unisex"
  },
  {
    "name": "Navy Thermal Striped Track Lowers",
    "price": 499,
    "category": "winter",
    "image": "assets/winter-track-lowers.jpg",
    "images": [
      "assets/winter-track-lowers.jpg"
    ],
    "description": "Warm brushed-fleece navy winter track pants with cream side stripe.",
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
      "Navy/Cream"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.6,
    "gender": "men"
  },
  {
    "name": "Camel Button-Up Knit Cardigan",
    "price": 799,
    "category": "winter",
    "image": "assets/winter-cardigan.jpg",
    "images": [
      "assets/winter-cardigan.jpg"
    ],
    "description": "Chunky camel knitted cardigan with tortoiseshell buttons and warmth.",
    "originalPrice": 999,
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
    "rating": 4.8,
    "gender": "women"
  },
  {
    "name": "Half-Zip Polar Fleece Pullover",
    "price": 699,
    "category": "winter",
    "image": "assets/winter-fleece-pullover.jpg",
    "images": [
      "assets/winter-fleece-pullover.jpg"
    ],
    "description": "Cozy cream & olive colorblock polar fleece half-zip pullover.",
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
      "Cream/Olive"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.8,
    "gender": "unisex"
  },
  {
    "name": "Tailored Charcoal Wool Overcoat",
    "price": 899,
    "category": "winter",
    "image": "assets/winter-wool-overcoat.jpg",
    "images": [
      "assets/winter-wool-overcoat.jpg"
    ],
    "description": "Sharp longline charcoal wool-blend overcoat with notched lapels.",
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
      "Charcoal"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.9,
    "gender": "men"
  },
  {
    "name": "Ribbed Charcoal Turtleneck Sweater",
    "price": 599,
    "category": "winter",
    "image": "assets/winter-turtleneck-sweater.jpg",
    "images": [
      "assets/winter-turtleneck-sweater.jpg"
    ],
    "description": "Sleek charcoal ribbed turtleneck pullover ideal under jackets.",
    "originalPrice": 749,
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
    "rating": 4.7,
    "gender": "unisex"
  },
  {
    "name": "Classic Navy Wool Varsity Jacket",
    "price": 849,
    "category": "winter",
    "image": "assets/winter-varsity-jacket.jpg",
    "images": [
      "assets/winter-varsity-jacket.jpg"
    ],
    "description": "Wool-blend navy & cream varsity jacket with striped ribbed trim.",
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
      "Navy/Cream"
    ],
    "active": true,
    "brand": "VASTRA",
    "rating": 4.8,
    "gender": "men"
  },
  {
    "name": "Quilted Charcoal Puffer Vest",
    "price": 599,
    "category": "winter",
    "image": "assets/winter-puffer-vest.jpg",
    "images": [
      "assets/winter-puffer-vest.jpg"
    ],
    "description": "Lightweight insulated sleeveless gilet vest to layer over hoodies.",
    "originalPrice": 749,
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
    "rating": 4.6,
    "gender": "men"
  },
  {
    "name": "Tan Suede Shearling Chelsea Boots",
    "price": 899,
    "category": "winter",
    "image": "assets/winter-chelsea-boots.jpg",
    "images": [
      "assets/winter-chelsea-boots.jpg"
    ],
    "description": "Warm tan suede ankle boots with shearling trim and chunky lug sole.",
    "originalPrice": 1149,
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
    "rating": 4.8,
    "gender": "women"
  },
  {
    "name": "Winter Scarf, Beanie & Gloves Set",
    "price": 449,
    "category": "winter",
    "image": "assets/winter-scarf-beanie.jpg",
    "images": [
      "assets/winter-scarf-beanie.jpg"
    ],
    "description": "3-piece burgundy & oatmeal ribbed wool scarf, beanie and gloves set.",
    "originalPrice": 599,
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
    "rating": 4.8,
    "gender": "unisex"
  },
  {
    "name": "Womens Pearl-Button Cable Cardigan",
    "price": 699,
    "category": "winter",
    "gender": "women",
    "image": "assets/women-cropped-cardigan.jpg",
    "images": [
      "assets/women-cropped-cardigan.jpg"
    ],
    "description": "Cropped ivory cable-knit cardigan finished with delicate pearl buttons.",
    "originalPrice": 899,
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
    "rating": 4.9
  },
  {
    "name": "Womens Blush Pink Cropped Puffer",
    "price": 849,
    "category": "winter",
    "gender": "women",
    "image": "assets/women-pink-puffer.jpg",
    "images": [
      "assets/women-pink-puffer.jpg"
    ],
    "description": "Chic dusty-rose cropped quilted puffer jacket with high stand collar.",
    "originalPrice": 1099,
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
    "rating": 4.9
  },
  {
    "name": "Womens Belted Beige Trench Coat",
    "price": 899,
    "category": "winter",
    "gender": "women",
    "image": "assets/women-beige-trench.jpg",
    "images": [
      "assets/women-beige-trench.jpg"
    ],
    "description": "Double-breasted warm wool-blend trench overcoat with waist belt.",
    "originalPrice": 1149,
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
    "rating": 4.9
  },
  {
    "name": "Womens Burgundy Ribbed Sweater Dress",
    "price": 749,
    "category": "winter",
    "gender": "women",
    "image": "assets/women-sweater-dress.jpg",
    "images": [
      "assets/women-sweater-dress.jpg"
    ],
    "description": "Cozy ribbed turtleneck knit midi sweater dress for winter evenings.",
    "originalPrice": 949,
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
    "name": "Womens Lavender Oversized Hoodie",
    "price": 649,
    "category": "winter",
    "gender": "women",
    "image": "assets/women-lavender-hoodie.jpg",
    "images": [
      "assets/women-lavender-hoodie.jpg"
    ],
    "description": "Soft pastel lavender brushed-fleece oversized hoodie with front pocket.",
    "originalPrice": 799,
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
    "name": "Womens High-Waist Wool Trousers",
    "price": 699,
    "category": "clothing",
    "gender": "women",
    "image": "assets/women-wide-trousers.jpg",
    "images": [
      "assets/women-wide-trousers.jpg"
    ],
    "description": "Tailored high-waist pleated wide-leg wool-blend winter lowers.",
    "originalPrice": 899,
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
    "name": "Womens Emerald Floral Midi Dress",
    "price": 749,
    "category": "clothing",
    "gender": "women",
    "image": "assets/women-midi-dress.jpg",
    "images": [
      "assets/women-midi-dress.jpg"
    ],
    "description": "Flowy emerald green floral wrap midi dress with waist tie.",
    "originalPrice": 949,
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
    "rating": 4.9
  },
  {
    "name": "Womens Charcoal Pleated Midi Skirt",
    "price": 599,
    "category": "clothing",
    "gender": "women",
    "image": "assets/women-pleated-skirt.jpg",
    "images": [
      "assets/women-pleated-skirt.jpg"
    ],
    "description": "Structured high-waist charcoal pleated wool-blend midi skirt.",
    "originalPrice": 749,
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
    "rating": 4.7
  },
  {
    "name": "Mens Tailored Navy Smart Blazer",
    "price": 899,
    "category": "clothing",
    "gender": "men",
    "image": "assets/men-navy-blazer.jpg",
    "images": [
      "assets/men-navy-blazer.jpg"
    ],
    "description": "Sharp structured deep navy smart-casual blazer for events & office.",
    "originalPrice": 1149,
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
    "rating": 4.9
  },
  {
    "name": "Mens Textured Ribbed Knit Polo",
    "price": 649,
    "category": "clothing",
    "gender": "men",
    "image": "assets/men-knit-polo.jpg",
    "images": [
      "assets/men-knit-polo.jpg"
    ],
    "description": "Old-money cream & olive vertical-ribbed long-sleeve knit polo sweater.",
    "originalPrice": 849,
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
    "name": "Mens Olive Utility Cargo Pants",
    "price": 699,
    "category": "clothing",
    "gender": "men",
    "image": "assets/men-cargo-pants.jpg",
    "images": [
      "assets/men-cargo-pants.jpg"
    ],
    "description": "Relaxed-fit deep olive cotton-twill cargo lowers with utility pockets.",
    "originalPrice": 899,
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
    "name": "Mens Camel Suede Bomber Jacket",
    "price": 849,
    "category": "winter",
    "gender": "men",
    "image": "assets/men-suede-bomber.jpg",
    "images": [
      "assets/men-suede-bomber.jpg"
    ],
    "description": "Sleek camel tan faux-suede bomber jacket with matte black zipper.",
    "originalPrice": 1099,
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
    "rating": 4.9
  }
];

// Syncs the catalog into MongoDB (also called automatically when the server starts).
async function syncProducts() {
  // Hide the old demo/electronics catalog so only the curated fashion collection is public.
  await Product.updateMany({ name: { $nin: products.map(p => p.name) } }, { $set: { active: false } });
  for (const product of products) {
    await Product.findOneAndUpdate(
      { name: product.name, category: product.category },
      { $set: product },
      { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true }
    );
  }
  // Safety net: nothing in the shop may cost ₹1000 or more.
  await Product.updateMany({ price: { $gt: 999 } }, { $set: { price: 999 } });
  return products.length;
}
module.exports = { products, syncProducts };

async function main() {
  await connectDB();
  console.log(`Seeded/updated ${await syncProducts()} curated VASTRA fashion products (all under ₹1000).`);
}
if (require.main === module) {
  main().catch(err => { console.error("Product seeding failed:", err.message); process.exitCode = 1; })
    .finally(async () => { await mongoose.disconnect().catch(() => {}); });
}
