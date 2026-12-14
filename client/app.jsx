const helper = require('./helper.js');
const React = require('react');
const { useState, useEffect } = React;
const { createRoot } = require('react-dom/client');


//Send /entry POST request
const handleCreateEntry = (e, onEntryAdded) => {
    e.preventDefault();

    const title = e.target.querySelector("#title").value;
    const content = e.target.querySelector("#content").value;
    const journal = e.target.querySelector('#journal').value;

    helper.sendPost(e.target.action, {title, content, journal}, onEntryAdded);
};

//CreateEntryForm - form to create new entry
const CreateEntryForm = (props) => {
    const journalOptions = props.journals.map(journal => {
        return (
            <option value={journal._id}>{journal.name}</option>
        );
    });

    return (
        <details id="createEntry">
            <summary>Create New Entry</summary>
            <form id="createEntryForm" onSubmit={(e) => handleCreateEntry(e, props.triggerReload)} action="/entry"
                method="POST">
                <input id="title" type="text" placeholder="Title" />
                <br />
                <input id="content" type="text" placeholder="Start writing..." />
                <br />

                <label for="journalOption">Journal: </label>
                <select id="journal" name="journalOption">
                    {journalOptions}
                </select>
                <br /><br />

                <input type="submit" />
            </form>
        </details>
    );
};

//WelcomeWindow - screen to welcome new user and prompt them to create a journal
const WelcomeWindow = (props) => {
    return (
        <div>
            <h2>Welcome to Digital Memoir</h2>
            <p>Get started by creating your first journal</p>
            <a href='/journal'>Create Journal</a>
        </div>
    );
};

//EntryList - list of user's entries
const EntryList = (props) => {
    const [entries, setEntries] = useState(props.entries);
    
    useEffect(() => {
        const loadEntriesFromServer = async () => {
            const response = await fetch('/getEntries');
            const data = await response.json();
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
                <p className="postedDate">Posted: {entry.dateCreated}</p>
                <p className="entryContent">{entry.content}</p>
                <p className="entryJournal">Journal: {entry.journal}</p>
            </div>
        );
    });

    return (
        <div id="entrySection">
            <h2>My Entries</h2>
            <div id="entries">
                {entryNodes}
            </div>
        </div>
    );
};

//JournalList - list of user's journal(s)
const JournalList = (props) => {
    const [journals, setJournals] = useState(props.journals);

    const journalItems = journals.map(journal => {
        return (
            <li key={journal._id}>
                {journal.name} ({journal._id})
            </li>
        );
    });

    return (
        <div id="journals">
            <h2>My Journals</h2>
            <ul>
                {journalItems}
            </ul>
            <a href='/journal'>Create New Journal</a>
        </div>
    )
};

const App = () => {
    const [reload, setReload] = useState(false);

    const [journals, setJournals] = useState([]);

    //Load user's journals from server
    useEffect(() => {
        const loadJournalsFromServer = async () => {
            const response = await fetch('/getJournals');
            const data = await response.json();
            setJournals(data.journals);
        };

        loadJournalsFromServer();
    }, []);

    //If user has no journal, present the welcome screen
    if (journals.length === 0) {
        return (<WelcomeWindow />);
    }

    //Otherwise, present the default home page
    return (
        <div>
            <div id="menu">
                <CreateEntryForm journals={journals} triggerReload={() => setReload(!reload)} />
                <JournalList journals={journals} />
            </div>
            <EntryList entries={[]} reload={reload} />
        </div>
    );    
};

const init = () => {
    const root = createRoot(document.getElementById('app'));
    root.render(<App />);
};

window.onload = init;