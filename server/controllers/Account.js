const models = require('../models');
const Account = models.Account;

const bcrypt = require('bcrypt');

const loginPage = (req, res) => {
    return res.render('login');
};

const logout = (req, res) => {
    req.session.destroy();
    return res.redirect('/');
};

const login = (req, res) => {
    const username = `${req.body.username}`;
    const pass = `${req.body.pass}`;

    if (!username || !pass) {
        return res.status(400).json({ error: 'All fields are required!' });
    }

    return Account.authenticate(username, pass, (err, account) => {
        if (err || !account) {
            return res.status(401).json({ error: 'Wrong username or password! '});
        }

        req.session.account = Account.toAPI(account);
        // console.log(req.session.account);
        // console.log(req.session.account.password);

        return res.json({ redirect: '/entry'});
    });
};

const signup = async (req, res) => {
    const username = `${req.body.username}`;
    const pass = `${req.body.pass}`;
    const pass2 = `${req.body.pass2}`;

    if (!username || !pass || !pass2) {
        return res.status(400).json({ error: 'All fields are required!' });
    }

    if (pass !== pass2) {
        return res.status(400).json({ error: 'Passwords do not match!' });
    }

    try {
        const hash = await Account.generateHash(pass);
        const newAccount = new Account({username, password: hash});
        
        await newAccount.save();
        req.session.account = Account.toAPI(newAccount);
        
        return res.json({ redirect: '/entry' });
    } catch (err) {
        console.log(err);

        if (err.code === 11000) {
            return res.status(400).json({ error: 'Username already in use!' });
        }
        return res.status(500).json({ error: 'An error occured!' });
    }
};

const settingsPage = (req, res) => {
    return res.render('settings');
};

const updatePassword = async (req, res) => {
    if (!req.body.oldPass || !req.body.newPass1 || !req.body.newPass2) {
        return res.status(400).json({error: "All fields are required"});
    }

    try {
        const account = await Account.findOne({_id: req.session.account._id}).lean().exec();
        const match = await bcrypt.compare(req.body.oldPass, account.password);

        if (!match) {
            return res.status(400).json({error: "Current password is incorrect"});
        }

        if (req.body.newPass1 != req.body.newPass2) {
            return res.status(400).json({error: "New passwords must match"});
        }

        const hash = await Account.generateHash(req.body.newPass1);

        const updatedAccount = await Account.findOneAndUpdate(
            { _id: req.session.account._id},
            { $set: {password: hash}},
            { returnDocument: 'after'}
        );
        await updatedAccount.save();

        return res.json({ redirect: '/logout'});
    } catch (err) {
        console.log(err);
        return res.status(500).json({error: 'An error occured updating password'});
    }
};

const upgradeAccount = async (req, res) => {
    const upgradedAccount = await Account.findOneAndUpdate(
        {_id: req.session.account._id},
        { $set: {premium: true} },
        { returnDocument: 'after'}
    );

    await upgradedAccount.save();

    return res.json({ redirect: '/entry'});
};

module.exports = {
    loginPage,
    login,
    logout,
    signup,
    settingsPage,
    updatePassword,
    upgradeAccount,
};