// UWAGA: UPEWNIJ SIĘ, ŻE DODALES Z POWROTEM W index.html:
// 1. <script src="https://cdn.jsdelivr.net/particles.js/2.0.0/particles.min.js"></script>
// 2. <div id="particles-js"></div> (na początku <body>)

const CORRECT_PIN = "2411";
const PIN_LENGTH = CORRECT_PIN.length;

let currentPin = "";
const pinBoxes = document.querySelectorAll('.pin-box');
const keypad = document.querySelector('.keypad');
const lockScreen = document.getElementById("lock-screen");
const mainContent = document.getElementById("main-content");
const messageElement = document.getElementById("message");
const navButtons = document.querySelectorAll('.nav-button');
const contentContainer = document.getElementById("content-container"); 

let slideIndex = 1;


// --- FUNKCJE PINU I NAWIGACJI ---

function updatePinDisplay() {
    pinBoxes.forEach((box, index) => {
        if (index < currentPin.length) {
            box.classList.add('filled');
        } else {
            box.classList.remove('filled');
        }
    });
}

function checkPin() {
    if (currentPin.length !== PIN_LENGTH) {
        messageElement.textContent = "Wprowadź pełny 4-cyfrowy kod.";
        return;
    }

    if (currentPin === CORRECT_PIN) {
        messageElement.textContent = "Witaj! ❤️";
        
        // Zabezpieczenie: Włączanie widoczności tła cząsteczkowego
        document.body.classList.add('particles-active');
        
        setTimeout(() => {
            if (lockScreen) {
                lockScreen.remove(); 
            }
            
            mainContent.style.display = "block";
            
            if (navButtons.length > 0) {
                const firstButton = navButtons[0];
                loadContent('love_letter.html', firstButton);
            }
        }, 500);

    } else {
        messageElement.textContent = "Niepoprawny PIN! Spróbuj ponownie.";
        currentPin = "";
        updatePinDisplay();
    }
}

function handleKeyClick(key) {
    messageElement.textContent = "";

    if (key >= '0' && key <= '9') {
        if (currentPin.length < PIN_LENGTH) {
            currentPin += key;
            updatePinDisplay();

            if (currentPin.length === PIN_LENGTH) {
                checkPin();
            }
        }
    } else if (key === 'delete') {
        currentPin = currentPin.slice(0, -1);
        updatePinDisplay();
    } else if (key === 'enter') {
        checkPin();
    }
}

if (keypad) {
    keypad.addEventListener('click', (event) => {
        const clickedKey = event.target.closest('.key');

        if (clickedKey) {
            const key = clickedKey.dataset.key;
            handleKeyClick(key);
        }
    });
}


// --- FUNKCJA ŁADOWANIA TREŚCI ---
function loadContent(file, clickedButton) {
    navButtons.forEach(button => {
        button.classList.remove('active');
    });
    if (clickedButton) {
        clickedButton.classList.add('active');
    }

    if (!contentContainer) {
        console.error("Błąd: Nie znaleziono elementu content-container.");
        return;
    }

    fetch(file)
        .then(response => {
             if (!response.ok) {
                 throw new Error(`Błąd HTTP: ${response.status} - Sprawdź nazwę pliku!`);
             }
             return response.text();
        })
        .then(html => {
            contentContainer.innerHTML = html;
            
            if (file === 'gallery_slider.html') {
                initializeSlider();
            }
        })
        .catch(error => {
            contentContainer.innerHTML = `<p style="color: red; text-align: center; padding: 20px;">Błąd ładowania treści: Nie znaleziono pliku ${file}. Upewnij się, że nazwa pliku jest identyczna (wielkość liter ma znaczenie!) i że plik zawiera tylko treść.</p>`;
            console.error('Błąd ładowania pliku:', error);
        });
}


// --- LOGIKA SLIDERA GALERII (Z TRANSFORMATOREM) ---

function plusSlides(n) {
    showSlides(slideIndex += n);
}

function currentSlide(n) {
    showSlides(slideIndex = n);
}

function showSlides(n) {
    let i;
    const slides = document.getElementsByClassName("slide");
    const dots = document.getElementsByClassName("dot");
    const wrapper = document.querySelector(".slider-wrapper");

    if (!wrapper || slides.length === 0) return; 

    if (n > slides.length) {
        slideIndex = 1;
    } 
    if (n < 1) {
        slideIndex = slides.length;
    }
    
    const offset = -(slideIndex - 1) * 100;
    wrapper.style.transform = `translateX(${offset}%)`; 
    
    for (i = 0; i < slides.length; i++) {
        slides[i].classList.remove('active'); 
    }

    slides[slideIndex - 1].classList.add('active'); 

    for (i = 0; i < dots.length; i++) {
        dots[i].classList.remove('active');
    }
    
    if (dots.length > 0) {
        dots[slideIndex - 1].classList.add('active');
    }
}

function initializeSlider() {
    const slides = document.getElementsByClassName("slide");
    const dotsContainer = document.querySelector(".slider-dots");
    
    if (!dotsContainer || slides.length === 0) return;

    dotsContainer.innerHTML = '';
    
    for (let i = 0; i < slides.length; i++) {
        const dot = document.createElement("span");
        dot.className = "dot";
        dot.onclick = function() { currentSlide(i + 1); };
        dotsContainer.appendChild(dot);
    }
    
    showSlides(slideIndex);
}


// Funkcje pomocnicze dla ładowanych podstron:
function toggleLetter() {
    const letterContent = document.getElementById('letter-content');
    if (letterContent) {
        letterContent.style.display = letterContent.style.display === 'block' ? 'none' : 'block';
    }
}
function toggleNote(clickedElement) {
    const noteItem = clickedElement.closest('.note-item'); 
    if (!noteItem) return;
    const noteContent = noteItem.querySelector('.note-content'); 
    
    if (noteContent.style.display === 'block') {
        noteContent.style.display = 'none';
        clickedElement.classList.remove('active');
    } else {
        noteContent.style.display = 'block';
        clickedElement.classList.add('active');
    }
}


// ----------------------------------------------------------------------
// KONFIGURACJA PARTICLES.JS (Z TWOIM KODEM)
// ----------------------------------------------------------------------
if (typeof particlesJS !== 'undefined') {
    particlesJS('particles-js', {
        "particles": {
            "number": {
                "value": 100,
                "density": {
                    "enable": false,
                    "value_area": 800
                }
            },
            "color": {
                "value": "#ffffff"
            },
            "shape": {
                "type": "star",
                "stroke": {
                    "width": 0,
                    "color": "#000000"
                },
                "polygon": {
                    "nb_sides": 5
                },
                "image": {
                    // UWAGA: To jest niepoprawny adres URL. Prawdopodobnie powinieneś użyć lokalnego pliku obrazu.
                    // Jeśli ten link zewnętrzny nie działa, nie zobaczysz żadnego obrazka w cząsteczkach.
                    "src": "http://wiki.lexisnexis.com/academic/images/f/fb/Itunes_podcast_icon_300.jpg",
                    "width": 100,
                    "height": 100
                }
            },
            "opacity": {
                "value": 0.5,
                "random": false,
                "anim": {
                    "enable": false,
                    "speed": 1,
                    "opacity_min": 0.1,
                    "sync": false
                }
            },
            "size": {
                "value": 4,
                "random": true,
                "anim": {
                    "enable": false,
                    "speed": 40,
                    "size_min": 0.1,
                    "sync": false
                }
            },
            "line_linked": {
                "enable": false,
                "distance": 150,
                "color": "#ffffff",
                "opacity": 0.4,
                "width": 1
            },
            "move": {
                "enable": true,
                "speed": 14,
                "direction": "left",
                "random": false,
                "straight": true,
                "out_mode": "out",
                "bounce": false,
                "attract": {
                    "enable": false,
                    "rotateX": 600,
                    "rotateY": 1200
                }
            }
        },
        "interactivity": {
            "detect_on": "canvas",
            "events": {
                "onhover": {
                    "enable": false,
                    "mode": "grab"
                },
                "onclick": {
                    "enable": true,
                    "mode": "repulse"
                }
            },
            "modes": {
                "grab": {
                    "distance": 200,
                    "line_linked": {
                        "opacity": 1
                    }
                },
                "bubble": {
                    "distance": 400,
                    "size": 40,
                    "duration": 2,
                    "opacity": 8,
                    "speed": 3
                },
                "repulse": {
                    "distance": 200,
                    "duration": 0.4
                },
                "push": {
                    "particles_nb": 4
                },
                "remove": {
                    "particles_nb": 2
                }
            }
        },
        "retina_detect": true
    });
}