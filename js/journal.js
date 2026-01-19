//Слайдер 
const books = [
    { img: "../images/12weeks.jpg" },
    { img: "../images/48.jpg" },
    { img: "../images/alchemist.jpg" },
    { img: "../images/atom.jpg" },
    { img: "../images/magic_morning.jpg" },
    { img: "../images/sila_podsoznania.jpg" },
    { img: "../images/sila_voli.jpg" },
    { img: "../images/tonkoe.jpg" },
    { img: "../images/vajny_gody.jpg" },
    { img: "../images/telo.jpg" },
    { img: "../images/ps.jpg" },
    { img: "../images/ikigay.jpg" },
    { img: "../images/ksebe.jpg" },
    { img: "../images/harvard.jpg" },
    { img: "../images/self.jpg" }
];

const slider = document.getElementById('bookSlider');
let currentPos = 0;

books.forEach(book => {
    const card = document.createElement('div');
    card.className = 'book-card';

    const img = document.createElement('img');
    img.src = book.img;
    img.alt = book.title;
    img.className = 'book-cover';

    card.appendChild(img);
    // card.appendChild();
    slider.appendChild(card);
});

setInterval(() => {
    const cardWidth = 170; // ширина карточки + отступы
    currentPos -= cardWidth;

    if (currentPos <= -(cardWidth * books.length)) {
        currentPos = 0;
    }
    slider.style.transform = `translateX(${currentPos}px)`;
}, 3000);


// рисование
const canvas = document.getElementById('diaryCanvas');
const ctx = canvas.getContext('2d');
let painting = false;
let mode = 'text';

//размер листа
canvas.width = 800;
canvas.height = 1000;

function setMode(newMode) {
    mode = newMode;
    document.getElementById('btnText').classList.toggle('active', mode === 'text');
    document.getElementById('btnDraw').classList.toggle('active', mode === 'draw');
    canvas.style.pointerEvents = (mode === 'draw') ? 'auto' : 'none';
}

function startPosition(e) {
    if (mode !== 'draw') return;
    painting = true;
    draw(e);
}

function stopPosition() {
    painting = false;
    ctx.beginPath();
}

function draw(e) {
    if (!painting) return;
    const rect = canvas.getBoundingClientRect();
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.strokeStyle = document.getElementById('colorPicker').value;

    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
}

canvas.addEventListener('mousedown', startPosition);
canvas.addEventListener('mouseup', stopPosition);
canvas.addEventListener('mousemove', draw);

function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}

// автосохранение текста
const savers = ['save-1', 'save-2', 'save-3'];
savers.forEach(id => {
    const el = document.getElementById(id);
    el.innerHTML = localStorage.getItem(id) || el.innerHTML;
    el.addEventListener('input', () => {
        localStorage.setItem(id, el.innerHTML);
    });
});

