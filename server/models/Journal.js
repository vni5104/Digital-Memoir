const mongoose = require('mongoose');

const JournalSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    owner: {
        type: mongoose.Schema.ObjectId,
        required: true,
        ref: 'Account'
    }
});

const JournalModel = mongoose.model('Journal', JournalSchema);
module.exports = JournalModel;