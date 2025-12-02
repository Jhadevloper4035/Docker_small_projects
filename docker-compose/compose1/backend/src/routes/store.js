const keyValueRouter = require('express').Router();
const KeyModel = require("../model/key.model.js");

// Get all key-value pairs
keyValueRouter.get("/", async (req, res) => {
    try {
        const allKeys = await KeyModel.find({});

        res.status(200).json({
            message: "All key-value pairs retrieved successfully",
            count: allKeys.length,
            data: allKeys
        });

    } catch (error) {
        res.status(500).json({
            error: error.message,
            message: "Internal server Error"
        });
    }
});

// Create or update a key-value pair
keyValueRouter.post("/", async (req, res) => {
    try {
        const { key, value } = req.body;

        if (!key || value === undefined) {
            return res.status(400).json({
                message: "Key and value are required"
            });
        }

        // Check if key already exists
        const existingKey = await KeyModel.findOne({ key });

        if (existingKey) {
            return res.status(409).json({
                message: "Key already exists. Use PUT to update."
            });
        }

        // Create new key-value pair
        const newKeyValue = await KeyModel.create({ key, value });

        res.status(201).json({
            message: "Key-value pair created successfully",
            data: newKeyValue
        });

    } catch (error) {
        res.status(500).json({
            error: error.message,
            message: "Internal server Error"
        });
    }
});

// Get value by key
keyValueRouter.get("/:key", async (req, res) => {
    try {
        const { key } = req.params;

        const keyValue = await KeyModel.findOne({ key });

        if (!keyValue) {
            return res.status(404).json({
                message: "Key not found"
            });
        }

        res.status(200).json({
            message: "Key-value pair retrieved successfully",
            data: keyValue
        });

    } catch (error) {
        res.status(500).json({
            error: error.message,
            message: "Internal server Error"
        });
    }
});

// Update value by key
keyValueRouter.put("/:key", async (req, res) => {
    try {
        const { key } = req.params;
        const { value } = req.body;

        if (value === undefined) {
            return res.status(400).json({
                message: "Value is required"
            });
        }

        const updatedKeyValue = await KeyModel.findOneAndUpdate(
            { key },
            { value },
            { new: true, runValidators: true }
        );

        if (!updatedKeyValue) {
            return res.status(404).json({
                message: "Key not found"
            });
        }

        res.status(200).json({
            message: "Key-value pair updated successfully",
            data: updatedKeyValue
        });

    } catch (error) {
        res.status(500).json({
            error: error.message,
            message: "Internal server Error"
        });
    }
});

// Delete key-value pair by key
keyValueRouter.delete("/:key", async (req, res) => {
    try {
        const { key } = req.params;

        const deletedKeyValue = await KeyModel.findOneAndDelete({ key });

        if (!deletedKeyValue) {
            return res.status(404).json({
                message: "Key not found"
            });
        }

        res.status(200).json({
            message: "Key-value pair deleted successfully",
            data: deletedKeyValue
        });

    } catch (error) {
        res.status(500).json({
            error: error.message,
            message: "Internal server Error"
        });
    }
});

module.exports = keyValueRouter;