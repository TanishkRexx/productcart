import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    name:{
        type : String,
        requried: true
    },
    price:{
        type : Number,
        requried : true
    },
    image :{
        type: String,
        required : true
    },
},{
    timestamps : true //createdat
});

const Product = mongoose.model('Product',productSchema);

export default Product;