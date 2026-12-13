const helper = require('./helper.js');
const React = require('react');
const { useState, useEffect } = React;
const { createRoot } = require('react-dom/client');

const handleCreateEntry = (e) => {
    e.preventDefault();

    const title = e.target.querySelector("#title").value;
    const content = e.target.querySelector("#content").value;
    const journal = e.target.querySelector('#journal').value;

    helper.sendPost(e.target.action, {title, content, journal});
};

const CreateEntryWindow = (props) => {
    const journalOptions = props.journals.map(journal => {
        return (
            <option value={journal._id}>{journal.name}</option>
        );
    });

    return (
        <details>
            <summary>Create New Entry</summary>
            <form id="entryForm" onSubmit={(e) => handleCreateEntry(e)} action="/entry"
                method="POST">
                <input id="title" type="text" placeholder="Title" />
                <input id="content" type="text" placeholder="Start writing..." />

                <select id="journal">
                    {journalOptions}
                </select>

                <input type="submit" />
            </form>
        </details>
    );
};

const handleCreateJournal = (e) => {
    e.preventDefault();
    
    const name = e.target.querySelector('#name').value;
    const description = e.target.querySelector('#description').value;

    helper.sendPost(e.target.action, {name, description});
};

const CreateJournalForm = (props) => {
    return (
        <form id="journalForm" onSubmit={(e) => handleCreateJournal(e)} action="/journal" 
            method="POST">
            <input id="name" type="text" placeholder="Journal Name" />
            <input id="description" type="text" placeholder="Journal Description" />

            <input type="submit" />
        </form>
    );
};

const WelcomeWindow = (props) => {
    return (
        <div>
            <h2>Welcome to Digital Memoir</h2>
            <p>Get started by creating your first journal</p>
            <CreateJournalForm />
        </div>
    );
};

const EntryList = (props) => {
    const [entries, setEntries] = useState(props.entries);
    
    useEffect(() => {
        const loadEntriesFromServer = async () => {
            const response = await fetch('/getEntries');
            const data = await response.json();
            // console.log(data.entries);
            setEntries(data.entries);
        };

        loadEntriesFromServer();
    }, [props.reload]);

    if (entries.length === 0) {
        return (
            <div>
                <p>No Entries Yet!</p>
            </div>
        );
    }

    const entryNodes = entries.map(entry => {
        return (
            <div key={entry._id}>
                <h3>{entry.title}</h3>
                <p>Posted: {entry.dateCreated}</p>
                <p>{entry.content}</p>
            </div>
        );
    });

    return (
        <div>
            {entryNodes}
        </div>
    );
};

const JournalList = (props) => {
    const [journals, setJournals] = useState(props.journals);
    
    // useEffect(() => {
    //     const loadJournalsFromServer = async () => {
    //         const response = await fetch('/getJournals');
    //         const data = await response.json();
    //         setJournals(data.journals);
    //     };

    //     loadJournalsFromServer();
    // }, [props.journals]);


};

const App = () => {
    const [reload, setReload] = useState(false);

    const [journals, setJournals] = useState([]);
    const [premium, setPremium] = useState(false);

    //Load user's journals from server
    useEffect(() => {
        const loadJournalsFromServer = async () => {
            const response = await fetch('/getJournals');
            const data = await response.json();
            setJournals(data.journals);
        };

        loadJournalsFromServer();
    }, []);

    // useEffect(() => {
    //     const loadPremiumStatus = async () => {
    //         const response = await fetch()
    //     }
    // })

    //If user has no journal, present the welcome screen
    if (journals.length === 0) {
        return (<WelcomeWindow />);
    }

    //Otherwise, present the default home page
    return (
        <div>
            <CreateEntryWindow journals={journals} />
            <JournalList journals={journals} />
            <EntryList entries={[]} reload={reload} />
        </div>
    );    
};

const init = () => {
    const root = createRoot(document.getElementById('app'));
    root.render(<App />);
};

window.onload = init;