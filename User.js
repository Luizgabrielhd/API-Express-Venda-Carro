import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
    {
        Name: String,
        Email: String,
        Telephone: Number,
        Password: String,
        Age: Number
    },
    {collection: "users"}
);

export default mongoose.model("user", UserSchema);