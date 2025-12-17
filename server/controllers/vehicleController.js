import Vehicle from "../models/Vehicle.js";
import cloudinary from "../config/cloudinary.js";

// Upload up to 3 images
const uploadImagesToCloudinary = async (files) => {
    const uploadPromises = files.map(
        (file) =>
            new Promise((resolve, reject) => {
                const upload = cloudinary.uploader.upload_stream(
                    { folder: "vehicles" },
                    (err, result) => {
                        if (err) return reject(err);
                        resolve({
                            url: result.secure_url,
                            public_id: result.public_id,
                        });
                    }
                );

                upload.end(file.buffer); // IMPORTANT
            })
    );

    return Promise.all(uploadPromises);
};



// Convert file buffer to cloudinary upload
const uploadToCloudinary = (file) => {
    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
            { folder: "vehicles" },
            (error, result) => {
                if (error) reject(error);
                else resolve({
                    url: result.secure_url,
                    public_id: result.public_id
                });
            }
        );

        stream.end(file.buffer); // important!
    });
};



// --------------------- ADD VEHICLE ---------------------
export const addVehicle = async (req, res) => {
    try {
        const { title, brand, model, price, category, year, kmDriven, fuelType, description } = req.body;

        if (!req.files || req.files.length === 0) {
            return res.status(400).json({ message: "Please upload at least 1 image" });
        }

        if (req.files.length > 3) {
            return res.status(400).json({ message: "You can upload maximum 3 images" });
        }

        const uploadedImages = await uploadImagesToCloudinary(req.files);

        const vehicle = await Vehicle.create({
            user: req.userId,
            title,
            brand,
            model,
            price,
            category,
            year,
            kmDriven,
            fuelType,
            description,
            images: uploadedImages,
        });

        return res.status(201).json({
            message: "Vehicle added successfully",
            vehicle,
        });

    } catch (error) {
        console.log("Vehicle Add Error:", error);
        return res.status(500).json({ message: "Server error" });
    }
};



// --------------------- GET ALL VEHICLES ---------------------
export const getAllVehicles = async (req, res) => {
    try {
        const vehicles = await Vehicle.find().populate("user", "name email");
        res.status(200).json(vehicles);
    } catch (error) {
        res.status(500).json({ message: "Server error", error });
    }
};

export const getMyVehicles = async (req, res) => {
    try {
        const vehicles = await Vehicle.find({ user: req.userId });
        res.status(200).json(vehicles);
    } catch (error) {
        console.log("Get My Vehicles Error:", error);
        res.status(500).json({ message: "Server error" });
    }
};



// --------------------- GET SINGLE VEHICLE ---------------------
export const getVehicleById = async (req, res) => {
    try {
        const vehicle = await Vehicle.findById(req.params.id).populate("user", "name email");

        if (!vehicle) return res.status(404).json({ message: "Vehicle not found" });

        res.status(200).json(vehicle);

    } catch (error) {
        res.status(500).json({ message: "Server error", error });
    }
};


// --------------------- UPDATE VEHICLE ---------------------
export const updateVehicle = async (req, res) => {
    try {
        const vehicle = await Vehicle.findById(req.params.id);

        if (!vehicle) return res.status(404).json({ message: "Vehicle not found" });
        if (vehicle.user.toString() !== req.userId) {
            return res.status(403).json({ message: "You cannot edit this" });
        }

        let uploadedImages = vehicle.images;

        if (req.files && req.files.length > 0) {
            // delete old cloudinary images
            for (let img of vehicle.images) {
                await cloudinary.uploader.destroy(img.public_id);
            }

            uploadedImages = await uploadImagesToCloudinary(req.files);
        }

        const updated = await Vehicle.findByIdAndUpdate(
            req.params.id,
            { ...req.body, images: uploadedImages },
            { new: true }
        );

        res.status(200).json({ message: "Updated successfully", updated });

    } catch (error) {
        res.status(500).json({ message: "Server error", error });
    }
};


// --------------------- DELETE VEHICLE ---------------------
export const deleteVehicle = async (req, res) => {
    try {
        const vehicle = await Vehicle.findById(req.params.id);

        if (!vehicle) return res.status(404).json({ message: "Vehicle not found" });
        if (vehicle.user.toString() !== req.userId) {
            return res.status(403).json({ message: "You cannot delete this" });
        }

        // delete cloudinary images
        for (let img of vehicle.images) {
            await cloudinary.uploader.destroy(img.public_id);
        }

        await vehicle.deleteOne();

        res.status(200).json({ message: "Vehicle deleted" });

    } catch (error) {
        res.status(500).json({ message: "Server error", error });
    }
};
