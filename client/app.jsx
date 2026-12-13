const helper = require('./helper.js');
const React = require('react');
const { useState, useEffect } = React;
const { createRoot } = require('react-dom/client');

const handleCreateEntry = (e) => {
    e.preventDefault();

    const title = e.target.querySelector("#title").value;
    const content = e.target.querySelector("#content").value;
};

const CreateEntryWindow = (props) => {
    return (
        <form id="entryForm">
            <input id="title" type="text" placeholder="Title" />
            <input id="content" type="text" placeholder="Start writing..." />

            <select id="journal"></select>

            <input type="submit" />
        </form>
    );
};

const CreateJournalWindow = (props) => {
    return (
        <form id="journalForm">
            <input id="title" type="text" placeholder="Journal Name" />
            <input id="description" type="text" placeholder="Journal Description" />

            <input type="submit" />
        </form>
    );
};

const WelcomeWindow = (props) => {
    return (
        <div>
            <h2>Welcome to Digital Memoir</h2>
            <p>You don't have a journal yet</p>
            <a>Create Your First Journal</a>
        </div>
    )
};

const EntryList = (props) => {
    return (
        <div></div>
    );
};

const JournalList = (props) => {
    const [journals, setJournals] = useState(props.journals);
    
    useEffect(() => {
        const loadJournalsFromServer = async () => {
            const response = await fetch('/getJournals');
            const data = await response.json();
            setJournals(data.journals);
        };

        loadJournalsFromServer();
    }, []);
};

const App = () => {
    const [reload, setReload] = useState(false);
    const [journals, setJournals] = useState([]);

    // const welcome = document.getElementById('welcome');

    useEffect(() => {
        const loadJournalsFromServer = async () => {
            const response = await fetch('/getJournals');
            const data = await response.json();
            setJournals(data.journals);
        };

        loadJournalsFromServer();
    }, []);

    if (journals.length === 0) {
        // setShowWelcome(true);
        return (
            <WelcomeWindow />
        );
    }

    return (
        <div>
            <CreateEntryWindow />
            <JournalList journals={journals} />
        </div>
    );    
};

const init = () => {
    const root = createRoot(document.getElementById('app'));


    // const firstJournalButton = document.getElementById('createFirstJournalButton');
    // console.log(firstJournalButton);

    // firstJournalButton.addEventListener('click', (e) => {
    //     e.preventDefault();
    //     root.render(<CreateJournalWindow />);
    //     return false;
    // });

    root.render(<App />);
};

window.onload = init;