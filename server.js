import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import Car from "./Car.js";

dotenv.config();

const app = express();
const PORT = 2000;
app.use(express.json());


const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Conectado com o MONGODB")

    } catch (error) {
        console.log("Erro", error);
    }
}

connectDB();

app.get("/cars/available/count",async(req,res)=>{
    try{
        const count = await Car.countDocuments({Available: true});
        res.json(count);
    }catch{
        res.json({error: error.message});
    }
})
app.get("/cars/Plate/:Plate",async(req,res)=>{
    try{
        const plateVehicle = await Car.find({ Plate: req.params.Plate});
        res.json(plateVehicle);
    }catch(error){
        res.json({error: error.message});
    }
}) 


app.get("/cars/price/:min/:max", async (req, res) => {
    try {
        const money = await Car.find({ Price: { $gte: Number(req.params.min), $lte: Number(req.params.max) } })
        res.json(money);
    } catch (error) {
        res.json({ error: error.message });
    }
})

app.patch("/cars/:id/Available", async (req, res) => {
    try {
        const changeStatus = await Car.findByIdAndUpdate(
            req.params.id,
            { Available: req.body.Available },
            { new: true }
        );
        res.json(changeStatus);
    } catch (error) {
        res.json({ error: error.message });
    }
})
app.get("/cars/car/Available", async (req, res) => {
    try {
        const availableVehicle = await Car.find({ Available: true });
        res.json(availableVehicle);
    } catch (error) {
        res.json({ error: error.message });
    }
})
app.get("/cars/Brand/:Brand", async (req, res) => {
    try {
        const brandVehicle = await Car.find({ Brand: req.params.Brand });
        res.json(brandVehicle);
    } catch {
        res.json({ error: error.message });
    }
})

app.delete("/cars/:id", async (req, res) => {
    try {
        const deleteVehicle = await Car.findByIdAndDelete(req.params.id);
        res.json(deleteVehicle);
    } catch (error) {
        res.json({ error: error.message });
    }
})

app.put("/cars/:id", async (req, res) => {
    try {
        const UpdatedVehicle = await Car.findByIdAndUpdate(
            req.params.id,
            req.body);
        res.json(UpdatedVehicle);
    } catch (error) {
        res.json({ error: error.message });
    }
})

app.get("/cars/:id", async (req, res) => {
    try {
        const vehicle = await Car.findById(req.params.id);
        res.json(vehicle);
    } catch (error) {
        res.json({ error: error.message });
    }
})

app.get("/cars", async (req, res) => {
    try {
        const vehicle = await Car.find();
        res.json(vehicle);
    } catch (error) {
        res.json({ error: error.message });
    }
})

app.post("/cars", async (req, res) => {
    try {
        const newCar = await Car.create(req.body);
        res.json(newCar);
    } catch (error) {
        res.json({ error: error.message });
    }
})
app.listen(PORT, () =>
    console.log("O servidor está rodando na porta:", PORT)
);