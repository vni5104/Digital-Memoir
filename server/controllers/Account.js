const models = require('../models');
const Account = models.Account;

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

// const changePassword = async (req, res) => {
//     if (!req.body.oldPass || !req.body.newPass1 || !req.body.newPass2) {
//         return res.status(400).json({error: "All fields are required"});
//     }

//     // try {
//     //     const doc = Account.findOne({req.session.account})
//     // } catch (err) {
//     //     console.log(err);
//     // }

//     if (req.body.newPass1 != req.body.newPass2) {
//         return res.status(400).json({error: "New passwords must match"});
//     }
//     //
// };

module.exports = {
    loginPage,
    login,
    logout,
    signup,
    settingsPage,
    //changePassword,
};