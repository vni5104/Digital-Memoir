const helper = require('./helper.js');
const React = require('react');
const { useState, useEffect } = React;
const { createRoot } = require('react-dom/client');


//Send /journal POST request
const handleCreateJournal = (e) => {
    e.preventDefault();
    
    const name = e.target.querySelector('#name').value;
    const description = e.target.querySelector('#description').value;

    helper.sendPost(e.target.action, {name, description});
};

//CreateJournalForm - form to create new journal
const CreateJournalForm = (props) => {
    return (
        <form id="journalForm" onSubmit={(e) => handleCreateJournal(e)} action="/journal" 
            method="POST" className="mainForm">
            <input id="name" type="text" placeholder="Journal Name" />
            <input id="description" type="text" placeholder="Journal Description" />

            <input type="submit" className="formSubmit" />
        </form>
    );
};

const App = () => {
    return (
        <CreateJournalForm />
    )
}

const init = () => {
    const root = createRoot(document.getElementById('content'));
    root.render(<App />);
};

window.onload = init;