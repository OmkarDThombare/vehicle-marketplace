import mongoose from "mongoose";

const vehicleSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    title: {
        type: String,
        required: true
    },

    brand: { type: String, required: true },
    model: { type: String, required: true },

    price: { type: Number, required: true },

    category: { 
        type: String, 
        enum: ["car", "bike"], 
        required: true 
    },

    year: { type: Number, required: true },
    kmDriven: { type: Number, required: true },

    fuelType: { 
        type: String, 
        enum: ["Petrol", "Diesel", "Electric"], 
        required: true 
    },

    description: { type: String },

    images: [
        {
            url: String,
            public_id: String
        }
    ]

}, { timestamps: true });

const Vehicle = mongoose.model("Vehicle", vehicleSchema);
export default Vehicle;
