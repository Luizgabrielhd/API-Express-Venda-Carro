import mongoose from "mongoose";

const CarSchema = new mongoose.Schema(
    {
        Model: String,
        Brand: String,
        Year: Number,
        Color: String,
        Price: Number,
        Available: Boolean,
        Plate: String,
    },
    {collection: "cars"}
);

export default mongoose.model("car", CarSchema);