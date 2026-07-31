import foodModel from "../models/foodModel.js";
import fs from "fs";
 

//add food item
const addFood = async (req, res) => {


   if (!req.file) {
       return res.status(400).json({ success: false, message: "Image is required" });
   }

   let image_filename = req.file.filename;

   const {name, description, price, category, discountPercent} = req.body;
   const parsedDiscount = Number(discountPercent) || 0;

   try {
       const newFood = new foodModel({
           name,
           description,
           price,
           category,
           discountPercent: parsedDiscount,
           image: image_filename,
           createdAt: new Date()
       });

       await newFood.save();
       res.status(201).json({ success: true, message: "Food item added successfully" });
   } catch (error) {
       console.error("Error adding food item:", error);
       res.status(500).json({ success: false, message: "Internal server error" });
   }

}

//all food list
const listFood = async (req, res) => {
    try {
        const foods = await foodModel.find({});
        res.json({success: true, data: foods});
    } catch (error) {
        console.log(error);
        res.json({success: false, message:"Failed to fetch food items"});
    }
}


//remove food item
const removeFood = async (req, res) => {
    try{
        const food = await foodModel.findById(req.body.id); //find food item by id
        if (!food) {
            return res.json({success: false, message:"Food item not found"});
        }

        fs.unlink(`uploads/${food.image}`, () => {})  //delete image from uploads folder

        await foodModel.findByIdAndDelete(req.body.id);
        res.json({success: true, message: "Food item removed successfully"});

    } catch (error) {
        console.log(error);
        res.json({success: false, message:"Failed to remove food item"});
    }
}

export {addFood, listFood, removeFood}
