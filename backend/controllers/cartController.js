import userModel from "../models/userModel.js";

//add items to cart
const addToCart = async (req, res) => {
 try {
    const { foodId } = req.body;
    const userId = req.body.userId || req.user?.id || req.user?._id || req.user?.userId;

    if (!userId || !foodId) {
        return res.status(400).json({ success: false, message: "Missing userId or foodId" });
    }

    const userData = await userModel.findById(userId);
    if (!userData) {
        return res.status(404).json({ success: false, message: "User not found" });
    }

    const cartData = userData.cartData || {};
    if (!cartData[foodId]) {
        cartData[foodId] = 1;
    } else {
        cartData[foodId] += 1; 
    }

    await userModel.findByIdAndUpdate(userId, { cartData });
    return res.status(200).json({ success: true, message: "Item added to cart successfully" });
 } catch (error) {
    console.log(error);
    return res.status(500).json({ success: false, message: "Error occurred while adding to cart" });
 }
}


//remove items from cart
const removeFromCart = async (req, res) => {
try{
    let userData = await userModel.findById(req.body.userId);
    let cartData = await userData.cartData;
    if (cartData[req.body.foodId]>0){
       cartData[req.body.foodId] -=1 
    }
    await userModel.findByIdAndUpdate(req.body.userId, {cartData})
    res.status(200).json({success:true, message:"Item removed from cart successfully"})
} catch(error){
    console.log(error)
    res.status(500).json({success:false, message:"Error occurred while removing from cart"})
}
}

//fetch cart user data
const getCart = async (req, res) => {
    try {
         let userData = await userModel.findById(req.body.userId);
         let cartData = await userData.cartData;
         res.status(200).json({success:true, cartData})
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Error occurred while fetching cart data" });
    }
}

export { addToCart, removeFromCart, getCart}   