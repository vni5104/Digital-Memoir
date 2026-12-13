const models = require('../models');
const Journal = models.Journal;

const getJournals = async (req, res) => {
    try {
        const query = {owner: req.session.account._id};
        const docs = await Journal.find(query).select('name description').lean().exec();
        //console.log(docs);

        // const temp = await Journal.findOne({_id: '6b1e2aafa52717b206388455'}).lean().exec();
        // console.log("From temp: ", temp);
        // console.log("From temp: ", temp._id);

        return res.json({journals: docs});
    } catch (err) {
        console.log(err);
        return res.status(500).json({error: 'Error retrieving journals'});
    }
};

const createJournal = async (req, res) => {
    if (!req.body.name || !req.body.description) {
        return res.status(400).json({ error: "Journal requires a name and description" });
    }

    const journalData = {
        name: req.body.name,
        description: req.body.description,
        owner: req.session.account._id
    };

    try {
        const newJournal = new Journal(journalData);
        await newJournal.save();
        return res.status(201).json({name: newJournal.name, description: newJournal.description});
    } catch(err) {
        console.log(err);
        if (err.code === 11000) {
            return res.status(400).json({ error: 'Journal already exists!' });
        }
        return res.status(500).json({ error: 'An error occured creating new journal!' });
    }
};

module.exports = {
    getJournals,
    createJournal,
};