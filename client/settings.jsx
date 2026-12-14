const React = require('react');
const helper = require('./helper.js');
const { createRoot } = require('react-dom/client');


//Send /updatePassword POST request
const handleUpdatePassword = (e) => {
    e.preventDefault();

    const oldPass = e.target.querySelector('#oldPass').value;
    const newPass1 = e.target.querySelector('#newPass1').value;
    const newPass2 = e.target.querySelector('#newPass2').value;

    helper.sendPost(e.target.action, {oldPass, newPass1, newPass2});
};

//UpdatePasswordForm - form to update password
const UpdatePasswordForm = (props) => {
    return (
        <form onSubmit={(e) => handleUpdatePassword(e)} action="/updatePassword" method="POST">
            <input id="oldPass" type="password" placeholder="Current Password" />
            <br />
            <input id="newPass1" type="password" placeholder="New Password" />
            <br />
            <input id="newPass2" type="password" placeholder="Confirm New Password" />
            <br /><br />

            <input type="submit" className="formSubmit" />
        </form>
    );
};

//Send /upgrade POST request
const handleUpgradeAccount = (e) => {
    e.preventDefault();

    helper.sendPost(e.target.action, {});
};

//UpgradeAccountForm - form to upgrade user account
const UpgradeAccountForm = (props) => {
    return (
        <form onSubmit={(e) => handleUpgradeAccount(e)} action="/upgradeAccount" 
            method="POST" className="mainForm">
            <input type="submit" value="Upgrade Account" />
        </form>
    );
};

const App = () => {
    return (
        <div>
            <UpdatePasswordForm />
            <UpgradeAccountForm />
        </div>
    );
};

const init = () => {
    const root = createRoot(document.getElementById('content'));
    root.render(<App />);
};

window.onload = init;