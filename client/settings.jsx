const React = require('react');
const { createRoot } = require('react-dom/client');

// const handleUpgrade = (e) => {
//     e.preventDefault();
//     return false;
// };

const ChangePasswordForm = (props) => {
    return (
        <form>
            <input type="submit" />
        </form>
    );
};

const UpgradeAccountForm = (props) => {
    return (
        <form>
            <input id="oldPass1" type="password" />
            <input id="oldPass2" type="password" />
            <input type="submit" />
        </form>
    );
};

const App = () => {
    return (
        <div>
            <ChangePasswordForm />
            <UpgradeAccountForm />
        </div>
    );
};

const init = () => {
    const root = createRoot(document.getElementById('content'));
    root.render(<App />);
};

window.onload = init;