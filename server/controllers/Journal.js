const models = require('../models');
const Journal = models.Journal;

const createJournal = async (req, res) => {
    if (!req.body.title || !req.body.description) {
        return res.status(400).json({ error: "Journal requires a title and description" });
    }

    const journalData = {
        title: req.body.title,
        description: req.body.description,
        owner: req.session.account._id
    };

    try {
        const newJournal = new Journal(journalData);
        await newJournal.save();
        return res.status(201).json({title: newJournal.title, description: newJournal.description});
    } catch(err) {
        console.log(err);
        if (err.code === 11000) {
            return res.status(400).json({ error: 'Journal already exists!' });
        }
        return res.status(500).json({ error: 'An error occured creating new journal!' });
    }
};

module.exports = {
    createJournal,
};