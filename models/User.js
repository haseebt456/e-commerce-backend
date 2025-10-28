const mongoose = require('mongoose')
const userSchema = mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  role: { type: [String]}
});
userSchema.post("save",function(doc){
  console.log('%s has been saved',doc._id)
})
const User = mongoose.model.User || mongoose.model("User",userSchema) 
module.exports = User;