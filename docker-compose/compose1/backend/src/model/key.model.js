const mongoose = require('mongoose');

const keySchema = new mongoose.Schema({
    key: {
        type: String,
        required: [true, 'Key is required'],
        unique: true,
        trim: true,
        maxlength: [255, 'Key cannot exceed 255 characters']
    },
    value: {
        type: mongoose.Schema.Types.Mixed,
        required: [true, 'Value is required']
    }
}, {
    timestamps: true
});

// Index for faster key lookups
keySchema.index({ key: 1 });

const KeyModel = mongoose.model('Key', keySchema);

module.exports = KeyModel;