const controllers = require('./controllers');
const mid = require('./middleware');

const router = (app) => {
    app.get('/login', mid.requiresSecure, mid.requiresLogout, controllers.Account.loginPage);
    app.post('/login', mid.requiresSecure, mid.requiresLogout, controllers.Account.login);

    app.post('/signup', mid.requiresSecure, mid.requiresLogout, controllers.Account.signup);
    app.get('/logout', mid.requiresLogin, controllers.Account.logout);
    
    app.get('/getEntries', mid.requiresLogin, controllers.Entry.getEntries);
    app.get('/getEntriesByJournal', mid.requiresLogin, controllers.Entry.getEntriesByJournal);
    
    app.get('/entry', mid.requiresLogin, controllers.Entry.entryPage);
    app.post('/entry', mid.requiresLogin, controllers.Entry.createEntry);

    app.get('/getJournals', mid.requiresLogin, controllers.Journal.getJournals);

    app.get('/journal', mid.requiresLogin, controllers.Journal.journalPage);
    app.post('/journal', mid.requiresLogin, controllers.Journal.createJournal);

    app.get('/settings', mid.requiresLogin, controllers.Account.settingsPage);

    app.post('/updatePassword', mid.requiresLogin, controllers.Account.updatePassword);
    app.post('/upgradeAccount', mid.requiresLogin, controllers.Account.upgradeAccount);

    app.get('/', mid.requiresSecure, mid.requiresLogout, controllers.Account.loginPage);
};

module.exports = router;