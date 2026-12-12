const helper = require('./helper.js');
const React = require('react');
const { useState, useEffect } = React;
const { createRoot } = require('react-dom/client');

// const handleCreateEntry = (e) => {
//     e.preventDefault();

//     const title = e.target.querySelector("#title").value;
//     const content = e.target.querySelector("#content").value;
// };

const CreateEntryWindow = (props) => {
    return (
        <form id="entryForm">
            <input id="title" type="text" placeholder="Title" />
            <input id="content" type="text" placeholder="Start writing..." />

            <input type="submit" />
        </form>
    );
};

const ViewEntryWindow = (props) => {
    return (
        <div></div>
    );
};

const App = () => {
    //const [reloadDomos, setReloadDomos] = useState(false);

    return (
        <div>
            <CreateEntryWindow />
        </div>
    );
};

const init = () => {
    const root = createRoot(document.getElementById('app'));
    root.render(<App />);
};

window.onload = init;