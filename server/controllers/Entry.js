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

    const journal = await Journal.findOne({_id: '6b1e2aafa52717b206388455'}).lean().exec();
    console.log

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
            return res.status(400).json({});
        }
        return res.status(500).json({error: 'An error occurred in adding entry'});
    }
};

const getEntries = async (req, res) => {
    let query;

    if (req.body.filter) {
        //
    } else {
        query = {owner: req.session.account._id};
    }

    try {
        const docs = await Entry.find(query).select('title content dateCreated').lean().exec();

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
};