//Слайдер 
const books = [
    { id: 1, img: "../images/12weeks.jpg" },
    { id: 2, img: "../images/48.jpg" },
    { id: 3, img: "../images/alchemist.jpg" },
    { id: 4, img: "../images/atom.jpg" },
    { id: 5, img: "../images/magic_morning.jpg" },
    { id: 6, img: "../images/sila_podsoznania.jpg" },
    { id: 7, img: "../images/sila_voli.jpg" },
    { id: 8, img: "../images/tonkoe.jpg" },
    { id: 9, img: "../images/vajny_gody.jpg" },
    { id: 10, img: "../images/telo.jpg" },
    { id: 11, img: "../images/ps.jpg" },
    { id: 12, img: "../images/ikigay.jpg" },
    { id: 13, img: "../images/ksebe.jpg" },
    { id: 14, img: "../images/harvard.jpg" },
    { id: 15, img: "../images/self.jpg" }
];

const slider = document.getElementById('bookSlider');

function createCards() {
    books.forEach(book => {
        const card = document.createElement('div');
        card.className = 'book-card';
        card.style.cursor = 'pointer';
        
        card.onclick = () => {
            window.location.href = `book.html?id=${book.id}`; 
        };

        const img = document.createElement('img');
        img.src = book.img;
        img.className = 'book-cover';

        card.appendChild(img);
        slider.appendChild(card);
    });
}

createCards();

const clone = slider.innerHTML;
slider.innerHTML += clone;

let currentPos = 0;
const cardWidth = 170; 
const totalWidth = cardWidth * books.length; 

setInterval(() => {
    currentPos -= cardWidth;
    
 
    slider.style.transition = "transform 0.5s ease-in-out";
    slider.style.transform = `translateX(${currentPos}px)`;

    if (Math.abs(currentPos) >= totalWidth) {
        setTimeout(() => {
            slider.style.transition = "none"; 
            currentPos = 0;
            slider.style.transform = `translateX(0px)`;
        }, 500);
    }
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

