import Product from '../models/product.model.js';
import mongoose from 'mongoose';

export const getProduct = async(req, res) => {   
    try {
       const products = await Product.find({});
       res.status(200).json({success: true, data: products}); 
    } catch (error) {
        res.status(500).json({success: false, message: "Server Error"});
    }
}

export const createProduct = async (req, res)=>{
    const { name, price, image } = req.body;
    if(!name || !price || !image){
        return res.status(400).json({success:false, message: "please provide all fields"})
    }

    const newProduct = new Product({ name, price, image });

    try {
        await newProduct.save();
        return res.status(201).json({success:true, data: newProduct});
    } catch (error) {
        console.log("Error: while saving product: ", error.message);
        return res.status(500).json({success:false, message: "Server Error"});
    }
}

export const updateProduct = async(req, res) => {
    const { id } = req.params;
    const { name, price, image } = req.body;

    if(!mongoose.Types.ObjectId.isValid(id)){
       return res.status(404).json({success: false, message: "Invalid product Id"});
    }

    try {
        const newProduct = await Product.findByIdAndUpdate(id, { name, price, image }, { new: true });
        res.status(200).json({ success: true,  data: newProduct });
    } catch (error) {
        res.status(500).json({success: false, message: "Server Error" });
    }
}

export const deleteProduct = async(req, res) => {
    const { id } = req.params; 
    if(!mongoose.Types.ObjectId.isValid(id)){
       return res.status(404).json({success: false, message: "Invalid product Id"});
    }
    try {
        await Product.findByIdAndDelete(id);
        res.status(200).json({success: true, message: "product deleted"});
    } catch (error) {
        res.status(500).json({ success: false, message: "Server Error !" });
    }
}