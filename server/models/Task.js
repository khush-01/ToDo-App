const { model, Schema } = require('mongoose');

const taskSchema = new Schema({
    id: {
        type: Number,
        required: true,
    },
    title: {
        type: String,
        default: '',
    },
    completed: {
        type: Boolean,
        default: false,
    },
});

module.exports = model('Task', taskSchema);