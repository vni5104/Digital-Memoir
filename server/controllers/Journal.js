const models = require('../models');
const Journal = models.Journal;
const Account = models.Account;

const journalPage = (req, res) => {
    return res.render('addJournal');
}

//getJournals - retrieve all journals from a user
const getJournals = async (req, res) => {
    try {
        const query = {owner: req.session.account._id};
        const docs = await Journal.find(query).select('name description').lean().exec();

        return res.json({journals: docs});
    } catch (err) {
        console.log(err);
        return res.status(500).json({error: 'Error retrieving journals'});
    }
};

//createJournal - create new journal with given params
const createJournal = async (req, res) => {
    //400 error if missing params
    if (!req.body.name || !req.body.description) {
        return res.status(400).json({ error: "Journal requires a name and description" });
    }

    const journalData = {
        name: req.body.name,
        description: req.body.description,
        owner: req.session.account._id
    };

    try {
        const account = await Account.findOne({_id: req.session.account._id}).select('premium').lean().exec();
        const journals = await Journal.find({owner: req.session.account._id}).lean().exec();

        if (!account.premium) {
            return res.status(400).json({error: "You need a premium account to create more journals"});
        }

        if (journals.length >= 5) {
            return res.status(400).json({error: "You've reached your 5 journal limit"});
        }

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
    journalPage,
    getJournals,
    createJournal,
};