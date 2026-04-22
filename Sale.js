import mongoose from "mongoose";

const SaleSchema = new mongoose.Schema(
    {
        userId: Number,
        carId: Number,
        saleValue: Number,
        paymentMethod: String,
        dateOfSale: Date,
        status: Boolean,

    },
    { collection: "sales" }
);

export default mongoose.model("Sale", SaleSchema);