const apiUrl = 'http://localhost:3001/api';
const authContainer = document.getElementById('auth-container');
const notesContainer = document.getElementById('notes-container');
const authForm = document.getElementById('auth-form');
const noteForm = document.getElementById('note-form');
const notesList = document.getElementById('notes-list');
const loginBtn = document.getElementById('login-btn');
const signupBtn = document.getElementById('signup-btn');
const logoutBtn = document.getElementById('logout-btn');

let token = localStorage.getItem('token');

const showNotesContainer = () => {
    authContainer.classList.add('hidden');
    notesContainer.classList.remove('hidden');
};

const showAuthContainer = () => {
    authContainer.classList.remove('hidden');
    notesContainer.classList.add('hidden');
};

const handleAuth = async (endpoint) => {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    try {
        const res = await fetch(`${apiUrl}/auth/${endpoint}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password }),
        });

        const data = await res.json();

        if (res.ok) {
            token = data.token;
            localStorage.setItem('token', token);
            showNotesContainer();
            getNotes();
        } else {
            alert(data.msg);
        }
    } catch (err) {
        console.error(err);
        alert('An error occurred.');
    }
};

const getNotes = async () => {
    try {
        const res = await fetch(`${apiUrl}/notes`, {
            headers: { 'x-auth-token': token },
        });

        const notes = await res.json();

        if (res.ok) {
            notesList.innerHTML = '';
            notes.forEach(note => {
                const noteEl = document.createElement('div');
                noteEl.classList.add('note');
                noteEl.innerHTML = `
                    <div>
                        <h3>${note.title}</h3>
                        <p>${note.content}</p>
                    </div>
                    <button class="delete-btn" data-id="${note._id}">Delete</button>
                `;
                notesList.appendChild(noteEl);
            });
        } else {
            alert(notes.msg);
        }
    } catch (err) {
        console.error(err);
        alert('An error occurred.');
    }
};

const createNote = async (e) => {
    e.preventDefault();
    const title = document.getElementById('note-title').value;
    const content = document.getElementById('note-content').value;

    try {
        const res = await fetch(`${apiUrl}/notes`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-auth-token': token,
            },
            body: JSON.stringify({ title, content }),
        });

        if (res.ok) {
            getNotes();
            noteForm.reset();
        } else {
            const data = await res.json();
            alert(data.msg);
        }
    } catch (err) {
        console.error(err);
        alert('An error occurred.');
    }
};

const deleteNote = async (e) => {
    if (e.target.classList.contains('delete-btn')) {
        const noteId = e.target.dataset.id;

        try {
            const res = await fetch(`${apiUrl}/notes/${noteId}`, {
                method: 'DELETE',
                headers: { 'x-auth-token': token },
            });

            if (res.ok) {
                getNotes();
            } else {
                const data = await res.json();
                alert(data.msg);
            }
        } catch (err) {
            console.error(err);
            alert('An error occurred.');
        }
    }
};

const logout = () => {
    token = null;
    localStorage.removeItem('token');
    showAuthContainer();
};

authForm.addEventListener('submit', (e) => {
    e.preventDefault();
    handleAuth('login');
});
signupBtn.addEventListener('click', () => handleAuth('signup'));
noteForm.addEventListener('submit', createNote);
notesList.addEventListener('click', deleteNote);
logoutBtn.addEventListener('click', logout);

if (token) {
    showNotesContainer();
    getNotes();
}
