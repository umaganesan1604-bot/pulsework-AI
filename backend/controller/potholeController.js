
import Pothole from "../model/Pothole.js";

// Get all potholes
export const getPotholes = async (req, res) => {
    try {
        const pothole = await Pothole.find();
        res.status(200).json(pothole);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Add Detection
export const addPothole = async (req, res) => {
    try {
        const pothole = await Pothole.create(req.body);
        res.status(201).json(pothole);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// Get one report
export const getPothole = async (req, res) => {
    try {
        const pothole = await Pothole.findById(req.params.id);

        if (!pothole) {
            return res.status(404).json({
                message: "Pothole not found"
            });
        }

        res.status(200).json(pothole);

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Update report
export const updatePothole = async (req, res) => {
    try {
        const pothole = await Pothole.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!pothole) {
            return res.status(404).json({
                message: "Pothole not found"
            });
        }

        res.status(200).json(pothole);

    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// Delete report
export const deletePothole = async (req, res) => {
    try {
        const pothole = await Pothole.findByIdAndDelete(req.params.id);

        if (!pothole) {
            return res.status(404).json({
                message: "Pothole not found"
            });
        }

        res.status(200).json({
            message: "Pothole deleted successfully"
        });

    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};
