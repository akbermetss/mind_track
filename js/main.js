const slides = document.querySelectorAll('.slide');
let index = 0;

setInterval(() => {
  slides[index].classList.remove('active');
  index = (index + 1) % slides.length;
  slides[index].classList.add('active');
}, 4000);

document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('modalOverlay');
    const closeBtn = document.getElementById('closeModal');
    const signUpBtn = document.getElementById('signUpBtn'); 
    const form = document.getElementById('registrationForm');

    if (!localStorage.getItem('isRegistered')) {
        setTimeout(() => {
            if (modal.style.display !== 'flex') {
                openModal();
            }
        }, 10000);
    }

    function openModal() {
        modal.style.display = 'flex';
    }

    function closeModal() {
        modal.style.display = 'none';
    }

    signUpBtn.addEventListener('click', openModal);
    closeBtn.addEventListener('click', closeModal);

    window.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('regName').value;
        const email = document.getElementById('regEmail').value;
        const password = document.getElementById('regPassword').value;

        const passValidation = /^(?=.*[0-9])(?=.*[!@#$%^&*])[a-zA-Z0-9!@#$%^&*]{8,}$/;

        if (!passValidation.test(password)) {
            alert("Ошибка: Пароль должен быть не менее 8 знаков, содержать хотя бы одну цифру и один специальный символ.");
            return;
        }

        const user = {
            name: name,
            email: email,
            password: password 
        };

        localStorage.setItem('userData', JSON.stringify(user));
        localStorage.setItem('isRegistered', 'true');

        alert("Успешная регистрация!");
        closeModal();
    });
});


let players = [];
let swiper;

function onYouTubeIframeAPIReady() {
  const containers = document.querySelectorAll('.yt-player');
  containers.forEach((el, index) => {
    let player = new YT.Player(el.id, {
      videoId: el.dataset.videoId,
      playerVars: { 'autoplay': 0, 'modestbranding': 1 },
      events: {
        'onStateChange': (e) => {
          if (e.data == YT.PlayerState.PLAYING) {
            swiper.autoplay.stop(); 
          } else {
            swiper.autoplay.start(); 
          }
        }
      }
    });
    players.push(player);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  swiper = new Swiper(".myVideoSwiper", {
    slidesPerView: 1, 
    spaceBetween: 0,
    loop: true,
    autoplay: {
      delay: 5000, 
      disableOnInteraction: false,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    on: {
      slideChange: () => {
        players.forEach(p => { if(p.pauseVideo) p.pauseVideo(); });
      }
    }
  });
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, { threshold: 0.2 });

  observer.observe(document.querySelector('.reveal-section'));
});


const questions = [
    // E Экстраверсия vs I Интроверсия
    { t: "Вы чувствуете прилив сил после общения в большой компании?", a: "EI", w: 1 },
    { t: "Вам уютнее работать в одиночестве, чем в команде?", a: "EI", w: -1 },
    { t: "Вы обычно первым начинаете разговор с незнакомцами?", a: "EI", w: 1 },
    { t: "В конце дня вам нужно побыть одному, чтобы 'перезарядиться'?", a: "EI", w: -1 },
    { t: "Вы предпочитаете телефонные звонки или переписки?", a: "EI", w: 1 },
    { t: "Вас утомляет долгое пребывание в центре внимания?", a: "EI", w: -1 },

    // S Сенсорика vs N Интуиция
    { t: "Вы предпочитаете опираться на факты, а не на догадки?", a: "SN", w: 1 },
    { t: "Вас часто посещают идеи о будущем, а не мысли о настоящем?", a: "SN", w: -1 },
    { t: "Вам нравится следовать проверенным методам, а не изобретать свои?", a: "SN", w: 1 },
    { t: "Вы часто ищете скрытый смысл в словах или событиях?", a: "SN", w: -1 },
    { t: "Вы практичный человек, крепко стоящий на ногах?", a: "SN", w: 1 },
    { t: "Вы любите фантазировать и представлять необычные сценарии?", a: "SN", w: -1 },

    // T Логика vs F Этика
    { t: "В споре для вас важнее истина, чем чувства окружающих?", a: "TF", w: 1 },
    { t: "Вы часто принимаете решения, основываясь на эмоциях?", a: "TF", w: -1 },
    { t: "Вы цените справедливость выше, чем милосердие?", a: "TF", w: 1 },
    { t: "Вам легко сопереживать чужим проблемам?", a: "TF", w: -1 },
    { t: "Объективная критика для вас полезнее, чем похвала?", a: "TF", w: 1 },
    { t: "Вы стараетесь любой ценой избегать конфликтов?", a: "TF", w: -1 },

    // J Планирование vs P Спонтанность
    { t: "Ваш рабочий стол всегда в порядке?", a: "JP", w: 1 },
    { t: "Вам нравится оставлять выбор открытым до последнего момента?", a: "JP", w: -1 },
    { t: "Вы всегда составляете списки дел и следуете им?", a: "JP", w: 1 },
    { t: "Вы часто действуете по вдохновению, а не по плану?", a: "JP", w: -1 },
    { t: "Вас раздражает, когда планы внезапно меняются?", a: "JP", w: 1 },
    { t: "Дедлайны — это скорее стимул, чем стресс для вас?", a: "JP", w: -1 },
    { t: "Вы всегда убираете вещи на свои места?", a: "JP", w: 1 }
];

let currentQ = 0;
let scores = { EI: 0, SN: 0, TF: 0, JP: 0 };

function processAnswer(val) {
    let q = questions[currentQ];
    scores[q.a] += (val * q.w);
    
    currentQ++;
    if (currentQ < questions.length) {
        updateUI();
    } else {
        showResult();
    }
}

function updateUI() {
    document.getElementById('question-text').innerText = questions[currentQ].t;
    document.getElementById('question-number').innerText = `Вопрос ${currentQ + 1} из 25`;
    document.getElementById('progress-fill').style.width = `${((currentQ + 1) / questions.length) * 100}%`;
}

updateUI();

function showResult() {
  
    document.getElementById('quiz-content').style.display = 'none';
    
    const resBox = document.getElementById('result-content');
    const typeTitle = document.getElementById('type-title');
    const typeCode = document.getElementById('type-code');
    const typeDesc = document.getElementById('type-description');
    
    resBox.style.display = 'block';

    let type = "";
    type += scores.EI >= 0 ? "E" : "I";
    type += scores.SN >= 0 ? "S" : "N";
    type += scores.TF >= 0 ? "T" : "F";
    type += scores.JP >= 0 ? "J" : "P";

    const typeNames = {
        "INTJ": "Стратег", 
        "INTP": "Ученый", 
        "ENTJ": "Командир", 
        "ENTP": "Полемист",
        "INFJ": "Активист", 
        "INFP": "Посредник", 
        "ENFJ": "Тренер", 
        "ENFP": "Борец",
        "ISTJ": "Администратор", 
        "ISFJ": "Защитник", 
        "ESTJ": "Менеджер", 
        "ESFJ": "Консул",
        "ISTP": "Виртуоз", 
        "ISFP": "Артист", 
        "ESTP": "Делец", 
        "ESFP": "Развлекатель"
    };

    //описания 16 типов
    const descriptions = {
        "INTJ": "Стратег. Проницательный ум, стратегическое мышление и железная воля. Вы видите мир как шахматную доску.",
        "INTP": "Ученый. Неутомимый изобретатель с жаждой знаний. Вы цените логику и инновации выше всего.",
        "ENTJ": "Командир. Смелый и решительный лидер. Вы всегда найдете путь или проложите его сами.",
        "ENTP": "Полемист. Умный и любознательный мыслитель, который не может устоять перед интеллектуальным вызовом.",
        "INFJ": "Активист. Тихий и мистический человек, который вдохновляет и не устает бороться за свои идеалы.",
        "INFP": "Посредник. Поэтичная, добрая и альтруистичная душа, всегда готовая помочь доброму делу.",
        "ENFJ": "Тренер. Харизматичный и вдохновляющий лидер, способный заворожить своих слушателей.",
        "ENFP": "Борец. Энтузиаст, творческая и свободная душа, которая всегда найдет повод для улыбки.",
        "ISTJ": "Администратор. Практичный и опирающийся на факты человек, чья надежность не вызывает сомнений.",
        "ISFJ": "Защитник. Очень заботливый и преданный хранитель, всегда готовый защитить своих близких.",
        "ESTJ": "Менеджер. Отличный администратор, непревзойденный в управлении делами или людьми.",
        "ESFJ": "Консул. Чрезвычайно заботливый, общительный и популярный человек.",
        "ISTP": "Виртуоз. Смелый и практичный мастер, умеющий обращаться с любыми инструментами.",
        "ISFP": "Артист. Гибкий и очаровательный художник, всегда готовый пробовать что-то новое.",
        "ESTP": "Делец. Умный, энергичный человек, который искренне наслаждается жизнью на грани.",
        "ESFP": "Развлекатель. Спонтанный, энергичный и неунывающий — с вами жизнь никогда не бывает скучной."
    };

    typeCode.innerText = type;

    typeTitle.innerText = typeNames[type] || "Уникальный тип";

    typeDesc.innerText = descriptions[type] || "Описание в процессе разработки.";

    resBox.className = "mbti-result-active"; 
    if (["INTJ", "INTP", "ENTJ", "ENTP"].includes(type)) resBox.classList.add("group-analyst");
    if (["INFJ", "INFP", "ENFJ", "ENFP"].includes(type)) resBox.classList.add("group-diplomat");
    if (["ISTJ", "ISFJ", "ESTJ", "ESFJ"].includes(type)) resBox.classList.add("group-sentinel");
    if (["ISTP", "ISFP", "ESTP", "ESFP"].includes(type)) resBox.classList.add("group-explorer");
}