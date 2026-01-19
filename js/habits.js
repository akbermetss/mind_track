const habitTable = document.getElementById('habitBody');
const headerRow = document.getElementById('headerRow');
const habitInput = document.getElementById('habitInput');
const addHabitBtn = document.getElementById('addHabitBtn');

const DAYS_IN_MONTH = 31;

// 1. Генерируем заголовки дней (1-31)
for (let i = 1; i <= DAYS_IN_MONTH; i++) {
    const th = document.createElement('th');
    th.textContent = i;
    headerRow.appendChild(th);
}

// 2. Загрузка данных из LocalStorage
let habits = JSON.parse(localStorage.getItem('myHabits')) || [];

function renderHabits() {
    habitTable.innerHTML = '';
    habits.forEach((habit, index) => {
        const tr = document.createElement('tr');
        
        const nameTd = document.createElement('td');
        nameTd.className = 'habit-col';
        nameTd.textContent = habit.name;
        tr.appendChild(nameTd);

        const deleteTd = document.createElement('td');
        const delBtn = document.createElement('button');
        delBtn.innerHTML = '✕';
        delBtn.style.background = '#ff4d4d';
        delBtn.style.padding = '5px 10px';
        delBtn.onclick = () => {
            if(confirm('Удалить привычку?')) {
                habits.splice(index, 1);
                saveData();
                renderHabits();
            }
        };
        deleteTd.appendChild(delBtn);
        tr.appendChild(deleteTd);

        for (let day = 0; day < DAYS_IN_MONTH; day++) {
            const td = document.createElement('td');
            const cb = document.createElement('input');
            cb.type = 'checkbox';
            cb.checked = habit.days[day] || false;
            
            cb.addEventListener('change', () => {
                habits[index].days[day] = cb.checked;
                saveData();
            });
            
            td.appendChild(cb);
            tr.appendChild(td);
        }
        habitTable.appendChild(tr);
    });
}


addHabitBtn.addEventListener('click', () => {
    const text = habitInput.value.trim();
    if (text) {
        habits.push({
            name: text,
            days: new Array(DAYS_IN_MONTH).fill(false)
        });
        habitInput.value = '';
        saveData();
        renderHabits();
    }
});

function saveData() {
    localStorage.setItem('myHabits', JSON.stringify(habits));
}

renderHabits();