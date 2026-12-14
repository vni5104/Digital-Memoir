const models = require('../models');
const Entry = models.Entry;
const Journal = models.Journal;

const entryPage = (req, res) => {
    return res.render('app');
};

const createEntry = async (req, res) => {
    if (!req.body.title || !req.body.content || !req.body.journal) {
        return res.status(400).json({error: 'All parameters are required'});
    }

    const journal = await Journal.findOne({_id: req.body.journal}).lean().exec();

    const entryData = {
        title: req.body.title,
        content: req.body.content,
        journal: journal._id,
        owner: req.session.account._id,
    };

    try {
        //const journal = await Journal.find({owner: req.session.account._id, name: req.body.journal}).lean().exec();
        //console.log(journal);
        const newEntry = new Entry(entryData);
        await newEntry.save();
        return res.status(201).json({title: newEntry.title, content: newEntry.content, date: newEntry.dateCreated});
    } catch(err) {
        console.log(err);
        if (err.code === 11000) {
            return res.status(400).json({error: 'Journal already exists!'});
        }
        return res.status(500).json({error: 'An error occurred in adding entry'});
    }
};

const getEntries = async (req, res) => {
    try {
        const query = {owner: req.session.account._id};
        const docs = await Entry.find(query).select('title content dateCreated journal').lean().exec();

        return res.json({entries: docs});
    } catch(err) {
        console.log(err);
        return res.status(500).json({error: 'Error retrieving entries'});
    }
};

const getEntriesByJournal = async (req, res) => {
    if (!req.query.name) {
        return res.status(400).json({error: 'Journal name is required for query'});
    }

    try {
        const journal = await Journal.findOne(
            {owner: req.session.account._id, name: req.query.name}
        ).select('name description').lean().exec();
        // console.log(journal);

        const docs = await Entry.find({journal: journal._id}).lean().exec();
        return res.json({entries: docs});
    } catch(err) {
        console.log(err);
        return res.status(500).json({error: 'Error retrieving entries'});
    }
};

module.exports = {
    entryPage,
    createEntry,
    getEntries,
    getEntriesByJournal,
};