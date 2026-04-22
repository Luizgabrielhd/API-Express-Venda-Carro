import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import Car from "./Car.js";
import User from "./User.js";
import Sale from "./Sale.js";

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
app.get("/sales/count", async (req, res) => {
    try {
        const total = await Sale.countDocuments();
        res.json({ totalSales: total });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});
app.get("/sales/date/:year", async (req, res) => {
    try {
        const year = req.params.year;
        const startDate = new Date(`${year}-01-01T00:00:00Z`);
        const endDate = new Date(`${year}-12-31T23:59:59Z`);

        const sales = await Sale.find({
            date: { $gte: startDate, $lte: endDate }
        });
        res.json(sales);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get("/sales/value/:min/:max", async (req, res) => {
    try {
        const { min, max } = req.params;
        const sales = await Sale.find({
            value: { $gte: Number(min), $lte: Number(max) }
        });
        res.json(sales);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});
app.patch("/sales/:id/status",async(req,res)=>{
    try{
        const serSta = await Sale.findByIdAndUpdate(req.params.id,
            {status: req.body.status});
        res.json(serSta);
    }catch(erro){
        res.json({error: error.message})
    }
})

app.get("/sales/car/:carId", async(req,res)=>{
    try{
        const idCar = await Sale.find({carId: req.params.carId})
        res.json(idCar)
    }catch(error){
        res.json({error: error.message});
    }
})
app.get("/sales/user/:userId",async(req,res)=>{
    try{
        const id = await Sale.find({userId: req.params.userId})
        res.json(id)
    }catch(error){
        res.json({error: error.message})

    }
})
app.delete("/sales/:id", async(req,res)=>{
    try{
        const delSales = await Sale.findByIdAndDelete(req.params.id);
        res.json(delSales)
    }catch(error){
        res.json({error: error.message});
    }
})

app.put("/sales/:id",async(req,res)=>{
    try{
        const updatedSales = await Sale.findByIdAndUpdate(req.params.id,
            req.body);
        res.json(updatedSales);
    }catch(error){
        res.json({error:error.message});
    }
})
app.get("/sales/:id",async(req,res)=>{
    try{
        const idSales = await Sale.findById(req.params.id);
        res.json(idSales)
    }catch(error){
        res.json({error: error.message});
    }
})
app.get("/sales",async(req,res)=>{
    try{
        const sales = await Sale.find();
        res.json(sales)
    }catch(error){
        res.json({error: error.message});
    }
})

app.post("/sales",async(req,res)=>{
    try{
        const newSale = await Sale.create(req.body);
        res.json(newSale);
    }catch(error){
        res.json({error: error.message})
    }
})
app.delete("/users", async(req,res)=>{ 
    try{
        const deleteUser = await User.deleteMany({ });
        res.json(deleteUser);
    }catch(error){
        res.json({error: error.message});
    }
})
app.get("/users/search/:Name", async(req,res)=>{
    try{
        const searchName =  await User.find({Name: req.params.Name});
        res.json(searchName)

    }catch(error){
        res.json({error: error.message});
    }
})

app.get("/users/exists/:Email", async(req,res)=>{
    try{
        const tocheck = await User.findOne({ Email: req.params.Email})
        res.json({ exists: !! tocheck});
    }catch(error){
        res.json({error: error.message});
    }
})

app.patch("/users/:id/name", async(req,res)=>{
    try{
        const updatedName = await User.findByIdAndUpdate(
            req.params.id,
            {Name: req.body.Name},
            )
        res.json(updatedName)
    }catch(error){
        res.json({error: error.message});
    }
})
app.get("/users/count", async(req,res)=>{
    try{
        const countUser = await User.countDocuments({User})
        res.json(countUser)
    }catch(error){
        res.json({error: error.message});
    }
})
app.get("/users/Email/:Email", async(req, res)=>{
    try{
        const emailUser = await User.find({Email: req.params.Email});
        res.json({emailUser});
    }catch(error){
        res.json({error: error.message});
    }
})

app.delete("/users/:id", async (req, res) => {
    try {
        const deleteUser = await User.findByIdAndDelete(req.params.id);
        res.json(deleteUser)
    } catch (error) {
        res.json({ error: error.message })
    }
})
app.put("/users/:id", async (req, res) => {
    try {
        const UpdatedUser = await User.findByIdAndUpdate(
            req.params.id,
            req.body);
        res.json(UpdatedUser)
    } catch (error) {
        res.json({ error: error.message });
    }
})

app.get("/users/:id", async (req, res) => {
    try {
        const user = await User.findById(req.params.id)
        res.json(user);
    } catch (error) {
        res.json({ error: error.message });
    }
})

app.get("/users", async (req, res) => {
    try {
        const user = await User.find();
        res.json(user);
    } catch (error) {
        res.json({ error: error.message });
    }
})

app.post("/users", async (req, res) => {
    try {
        const newUser = await User.create(req.body);
        res.json(newUser);
    } catch (error) {
        res.json({ error: error.message })
    }
})

app.get("/cars/available/count", async (req, res) => {
    try {
        const count = await Car.countDocuments({ Available: true });
        res.json(count);
    } catch {
        res.json({ error: error.message });
    }
})
app.get("/cars/Plate/:Plate", async (req, res) => {
    try {
        const plateVehicle = await Car.find({ Plate: req.params.Plate });
        res.json(plateVehicle);
    } catch (error) {
        res.json({ error: error.message });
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
