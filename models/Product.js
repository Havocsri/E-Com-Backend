const mongoose = require("mongoose");

// Describe what a Product looks like in the database
const productSchema = new mongoose.Schema(
  {
    
    name: { type: String, required: true, trim: true },

    
    description: { type: String, required: true },

    
    price: { type: Number, required: true, min: 0 },

    
    images: { type: [String], default:[]  },

    
    stock: { type: Number, default: 0, min: 0 },

    originalPrice: { type: Number, required: true },
    
    discount: { type: Number, default: 0 },
    

  },
  { timestamps: true } 
);

module.exports = mongoose.model("Product", productSchema);