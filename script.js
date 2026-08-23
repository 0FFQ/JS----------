const notesInput = document.getElementById("notes-input");
const notesAdd = document.getElementById("notes-add");
const notesList = document.getElementById("notes-list");

// === === === === ===

const notes = [
  {
    title: "Посмотреть аниме ванхельсинг",
    completed: false,
  },
  {
    title: "asdasdasdasda",
    completed: true,
  },
];

// === === === === === render

function render() {
  notesList.innerHTML = '';
  if (notes.length === 0) {
    notesList.innerHTML = '<p>Нет заметок</p>'
  }

  for (let i = 0; i < notes.length; i++) {
    notesList.insertAdjacentHTML("beforeend", getNoteTemplate(notes[i], i));
  }
}

render();

// === === === === === onclick

notesAdd.onclick = function () {
  if (notesInput.value.length === 0) {
    return;
  }

  const newNote = {
    title: notesInput.value,
    completed: false,
  };
  notes.push(newNote);
  render();
  notesInput.value = "";
};

notesList.onclick = function (event) {
  const button = event.target.closest("button");

  if (button) {
    const index = parseInt(button.dataset.index);
    const type = button.dataset.type;

    if (type === "toggle") {
      notes[index].completed = !notes[index].completed
    } else if (type === "remove") {
      notes.splice(index, 1)
    }

    render()
  }
};

// === === === === ===

function getNoteTemplate(note, index) {
  return `

    <li class="notes__item">

        <span class="notes__item-title ${note.completed ? "notes__item-title--line-through" : ""}">${note.title}</span>
        
        <span class="notes__actions">
        <button class="note__button ${note.completed ? "note__button--success" : ""}"

          data-index="${index}"
          data-type="toggle">

            <img
            class="note__icon note__icon--success"
            src="./images/mdi--success.svg"
            alt=""
            />
        </button>
        <button class="note__button note__button--danger"

          data-index="${index}"
          data-type="remove" >

            <img
            class="note__icon note__icon--delete"
            src="./images/material-symbols--delete.svg"
            alt=""
            />
        </button>
        </span>
    </li>
    
    `;
}
