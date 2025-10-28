let mongoose = require('mongoose')
const productSchema = mongoose.Schema({
    name: String,
    price: String,
    size: String,
    department:String,
    image: String
})
productSchema.pre("save",function(doc){
    console.log('$s ahve been saved',doc._id)
});
const Product = mongoose.model("Product",productSchema)

module.exports = Product