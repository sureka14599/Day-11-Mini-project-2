let notes = JSON.parse(localStorage.getItem("notes")) || [];

function renderNotes() {
    const list = document.getElementById("note-list");
    list.innerHTML = "";
    notes.forEach((note, index) => {
        const li = document.createElement("li");
        li.innerHTML = `
          ${note}
          <button class="delete-btn" onclick="deleteNote(${index})">X</button>
        `;
        list.appendChild(li);
    });
    localStorage.setItem("notes", JSON.stringify(notes));
}

function saveNote() {
    const input = document.getElementById("note-input");
    const text = input.value.trim();
    if (text) {
        notes.push(text);
        input.value = "";
        renderNotes();
    }
}

function deleteNote(index) {
    notes.splice(index, 1);
    renderNotes();
}

renderNotes();
