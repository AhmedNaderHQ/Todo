const inputBox = document.getElementById("input-box");
const addBtn = document.getElementById("add-btn");
const listContainer = document.getElementById("list-container");

addBtn.addEventListener("click", () => {
    addTask();
});

inputBox.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        addTask();
    }
});

document.addEventListener("DOMContentLoaded", () => {
    loadData();
    updateLastSaved();
});

function addTask() {
    if (inputBox.value.trim() === '') {
        alert('يجب إدخال نص المهمة!');
        return;
    }

    const li = document.createElement('li');
    li.textContent = inputBox.value;
    listContainer.appendChild(li);

    const span = document.createElement('span');
    span.innerHTML = '×';
    li.appendChild(span);

    inputBox.value = '';
    inputBox.focus();
    saveData();
}

listContainer.addEventListener('click', (e) => {
    if (e.target.tagName === 'LI') {
        e.target.classList.toggle('checked');
        saveData();
    } else if (e.target.tagName === 'SPAN') {
        e.target.parentElement.remove();
        saveData();
    }
});

function saveData() {
    try {
        localStorage.setItem('todoData', listContainer.innerHTML);
        localStorage.setItem('lastSaved', new Date().toISOString());
        updateLastSaved();
    } catch (error) {
        console.error('خطأ في حفظ البيانات:', error);
    }
}

function loadData() {
    try {
        const savedData = localStorage.getItem('todoData');
        if (savedData) {
            listContainer.innerHTML = savedData;
        }
    } catch (error) {
        console.error('خطأ في تحميل البيانات:', error);
    }
}
