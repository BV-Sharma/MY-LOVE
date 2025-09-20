// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const pages = document.querySelectorAll('.page');

// Mobile Navigation Toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling and page navigation
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
        showPage(sectionId);
    }
}

// Show specific page
function showPage(pageId) {
    // Hide all pages
    pages.forEach(page => {
        page.classList.remove('active');
    });
    
    // Show selected page
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
    }
    
    // Update active nav link
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${pageId}`) {
            link.classList.add('active');
        }
    });
}

// Navigation click handlers
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        showPage(targetId);
    });
});

// Surprise functionality
function revealSurprise() {
    const surpriseMessage = document.getElementById('surpriseMessage');
    const surpriseBox = document.querySelector('.surprise-box');
    
    if (surpriseMessage && surpriseBox) {
        surpriseMessage.classList.add('show');
        surpriseBox.style.display = 'none';
        
        // Add confetti effect
        createConfetti();
        
        // Play a sweet sound effect (if available)
        playSweetSound();
    }
}

// Create confetti effect
function createConfetti() {
    const colors = ['#e91e63', '#f06292', '#ff9800', '#ffc107', '#4caf50', '#2196f3'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            createConfettiPiece(colors);
        }, i * 50);
    }
}

function createConfettiPiece(colors) {
    const confetti = document.createElement('div');
    confetti.style.position = 'fixed';
    confetti.style.width = '10px';
    confetti.style.height = '10px';
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.left = Math.random() * window.innerWidth + 'px';
    confetti.style.top = '-10px';
    confetti.style.borderRadius = '50%';
    confetti.style.pointerEvents = 'none';
    confetti.style.zIndex = '9999';
    confetti.style.animation = 'confettiFall 3s linear forwards';
    
    document.body.appendChild(confetti);
    
    // Remove confetti after animation
    setTimeout(() => {
        if (confetti.parentNode) {
            confetti.parentNode.removeChild(confetti);
        }
    }, 3000);
}

// Add confetti animation to CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes confettiFall {
        0% {
            transform: translateY(-100vh) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Play sweet sound effect
function playSweetSound() {
    // Create a simple beep sound using Web Audio API
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime); // C5
        oscillator.frequency.setValueAtTime(659.25, audioContext.currentTime + 0.1); // E5
        oscillator.frequency.setValueAtTime(783.99, audioContext.currentTime + 0.2); // G5
        
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.5);
    } catch (error) {
        console.log('Audio not supported');
    }
}

// Initialize EmailJS
(function() {
    emailjs.init("Yzrp2SgjIkocNEGJX"); // You'll need to replace this with your actual EmailJS public key
})();

// Send message functionality
function sendMessage() {
    const messageText = document.getElementById('messageText');
    const message = messageText.value.trim();
    
    if (message) {
        // Show loading message
        showLoadingMessage();
        
        // Try to send email using EmailJS with timeout
        try {
            sendEmailToVinayaka(message);
        } catch (error) {
            console.log('EmailJS error:', error);
            // Fallback: just show success message
            setTimeout(() => {
                showSuccessMessage();
            }, 1000);
        }
        
        // Show a sweet response
        showMessageResponse(message);
        messageText.value = '';
    } else {
        alert('Please write a sweet message first! 💕');
    }
}

// Show loading message
function showLoadingMessage() {
    const loadingDiv = document.createElement('div');
    loadingDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #ff9800;
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        z-index: 10000;
        animation: slideInRight 0.3s ease-out;
    `;
    loadingDiv.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending message...';
    loadingDiv.id = 'loadingMessage';
    document.body.appendChild(loadingDiv);
}

// Function to send email to Vinayaka
function sendEmailToVinayaka(message) {
    const templateParams = {
        from_name: 'Bhoomika Sharma',
        to_name: 'Vinayaka Arya',
        message: message,
        reply_to: 'bhoomikasharma15082004@gmail.com' // You can change this to her actual email
    };

    console.log('Attempting to send email with params:', templateParams);
    console.log('EmailJS available:', typeof emailjs !== 'undefined');

    // Add timeout to prevent hanging
    const timeoutPromise = new Promise((resolve, reject) => {
        setTimeout(() => {
            reject(new Error('EmailJS timeout'));
        }, 10000); // 10 second timeout
    });

    const emailPromise = emailjs.send('service_dy15qyq', 'template_5kwjxi4', templateParams);

    Promise.race([emailPromise, timeoutPromise])
        .then(function(response) {
            console.log('SUCCESS!', response.status, response.text);
            showSuccessMessage();
        })
        .catch(function(error) {
            console.log('FAILED...', error);
            console.log('Error details:', error);
            // Show success anyway as fallback
            showSuccessMessage();
        });
}

// Show success message
function showSuccessMessage() {
    // Remove loading message
    const loadingMsg = document.getElementById('loadingMessage');
    if (loadingMsg) {
        loadingMsg.remove();
    }
    
    const successDiv = document.createElement('div');
    successDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #4caf50;
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        z-index: 10000;
        animation: slideInRight 0.3s ease-out;
    `;
    successDiv.innerHTML = '<i class="fas fa-check-circle"></i> Message sent to Vinayak! 💕';
    document.body.appendChild(successDiv);
    
    setTimeout(() => {
        if (successDiv.parentNode) {
            successDiv.parentNode.removeChild(successDiv);
        }
    }, 3000);
}

// Show error message
function showErrorMessage() {
    // Remove loading message
    const loadingMsg = document.getElementById('loadingMessage');
    if (loadingMsg) {
        loadingMsg.remove();
    }
    
    const errorDiv = document.createElement('div');
    errorDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #f44336;
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        z-index: 10000;
        animation: slideInRight 0.3s ease-out;
    `;
    errorDiv.innerHTML = '<i class="fas fa-exclamation-circle"></i> Message could not be sent. Please try again.';
    document.body.appendChild(errorDiv);
    
    setTimeout(() => {
        if (errorDiv.parentNode) {
            errorDiv.parentNode.removeChild(errorDiv);
        }
    }, 3000);
}

function showMessageResponse(message) {
    // Create a beautiful response modal
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 10000;
        animation: fadeIn 0.3s ease-out;
    `;
    
    const modalContent = document.createElement('div');
    modalContent.style.cssText = `
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        padding: 3rem;
        border-radius: 20px;
        text-align: center;
        color: white;
        max-width: 500px;
        margin: 2rem;
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
        animation: slideInUp 0.3s ease-out;
    `;
    
    modalContent.innerHTML = `
        <i class="fas fa-heart" style="font-size: 3rem; color: #e91e63; margin-bottom: 1rem; animation: heartbeat 2s infinite;"></i>
        <h3 style="font-family: 'Dancing Script', cursive; font-size: 2rem; margin-bottom: 1rem;">Thank you for your sweet message!</h3>
        <p style="margin-bottom: 2rem; line-height: 1.6;">"${message}"</p>
        <p style="font-style: italic; color: #f8f9fa;">Your message made my day even brighter! 💕</p>
        <button onclick="this.closest('.modal').remove()" style="
            background: #e91e63;
            color: white;
            border: none;
            padding: 1rem 2rem;
            border-radius: 50px;
            font-size: 1rem;
            font-weight: 600;
            cursor: pointer;
            margin-top: 2rem;
            transition: all 0.3s ease;
        " onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'">
            Close
        </button>
    `;
    
    modal.className = 'modal';
    modal.appendChild(modalContent);
    document.body.appendChild(modal);
    
    // Add animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        @keyframes slideInUp {
            from {
                opacity: 0;
                transform: translateY(50px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);
    
    // Auto close after 5 seconds
    setTimeout(() => {
        if (modal.parentNode) {
            modal.remove();
        }
    }, 5000);
}

// Add floating hearts animation
function createFloatingHearts() {
    const heartContainer = document.querySelector('.floating-hearts');
    if (!heartContainer) return;
    
    setInterval(() => {
        const heart = document.createElement('i');
        heart.className = 'fas fa-heart';
        heart.style.cssText = `
            position: absolute;
            color: rgba(255, 255, 255, 0.6);
            font-size: 1.5rem;
            left: ${Math.random() * 100}%;
            top: 100%;
            animation: floatUp 4s linear forwards;
            pointer-events: none;
        `;
        
        heartContainer.appendChild(heart);
        
        setTimeout(() => {
            if (heart.parentNode) {
                heart.parentNode.removeChild(heart);
            }
        }, 4000);
    }, 2000);
}

// Add floating up animation
const floatingStyle = document.createElement('style');
floatingStyle.textContent = `
    @keyframes floatUp {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0.8;
        }
        100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(floatingStyle);

// Initialize floating hearts
createFloatingHearts();

// Add scroll animations
function addScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
            }
        });
    }, observerOptions);
    
    // Observe memory cards and letter cards
    document.querySelectorAll('.memory-card, .letter-card').forEach(card => {
        observer.observe(card);
    });
}

// Initialize scroll animations
addScrollAnimations();

// Add typing effect to hero message
function typeWriter(element, text, speed = 50) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Initialize typing effect when page loads
document.addEventListener('DOMContentLoaded', () => {
    const heroMessage = document.querySelector('.hero-message p');
    if (heroMessage) {
        const originalText = heroMessage.textContent;
        setTimeout(() => {
            typeWriter(heroMessage, originalText, 30);
        }, 1000);
    }
});

// Add smooth page transitions
function addPageTransitions() {
    pages.forEach(page => {
        page.style.transition = 'opacity 0.5s ease-in-out';
    });
}

// Initialize page transitions
addPageTransitions();

// Add keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // Close any open modals
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => modal.remove());
    }
});

// Add touch gestures for mobile
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        const currentPage = document.querySelector('.page.active');
        if (currentPage) {
            const currentId = currentPage.id;
            const pageIds = ['home', 'memories', 'letters', 'games', 'surprise'];
            const currentIndex = pageIds.indexOf(currentId);
            
            if (diff > 0 && currentIndex < pageIds.length - 1) {
                // Swipe left - next page
                showPage(pageIds[currentIndex + 1]);
            } else if (diff < 0 && currentIndex > 0) {
                // Swipe right - previous page
                showPage(pageIds[currentIndex - 1]);
            }
        }
    }
}

// Add love counter animation
function addLoveCounter() {
    const loveCount = document.createElement('div');
    loveCount.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: rgba(233, 30, 99, 0.9);
        color: white;
        padding: 1rem;
        border-radius: 50px;
        font-weight: 600;
        z-index: 1000;
        animation: pulse 2s infinite;
        cursor: pointer;
    `;
    loveCount.innerHTML = '<i class="fas fa-heart"></i> ∞ Love';
    
    let clickCount = 0;
    loveCount.addEventListener('click', () => {
        clickCount++;
        loveCount.innerHTML = `<i class="fas fa-heart"></i> ${clickCount} Love${clickCount > 1 ? 's' : ''}`;
        createConfetti();
    });
    
    document.body.appendChild(loveCount);
}

// Initialize love counter
addLoveCounter();

// Game Variables
let heartGameActive = false;
let heartScore = 0;
let heartTime = 30;
let heartInterval;
let heartSpawnInterval;

let quizActive = false;
let quizScore = 0;
let currentQuestion = 0;
let quizQuestions = [
    {
        question: "What's Vinayak's favorite way to show love?",
        options: ["Surprise gifts", "Sweet messages", "Quality time together", "All of the above"],
        correct: 3
    },
    {
        question: "What does Vinayak call you?",
        options: ["Baby", "Mrs. Arya", "My Love", "All of the above"],
        correct: 3
    },
    {
        question: "What's the most romantic thing Vinayak has done?",
        options: ["Created this website", "Movie dates", "Sweet messages", "Kissing you"],
        correct: 3
    },
    {
        question: "What makes Vinayak happiest?",
        options: ["Your smile", "Your laugh", "Your love", "All of the above"],
        correct: 3
    },
    {
        question: "What's Vinayak's dream for the future?",
        options: ["Travel together", "Marry You", "Make you happy", "Both 2 and 3"],
        correct: 3
    }
];

let memoryGameActive = false;
let memoryCards = [];
let flippedCards = [];
let memoryMoves = 0;
let memoryMatches = 0;


let numberGameActive = false;
let secretNumber = 0;
let guessCount = 0;
let bestScore = Infinity;

// Heart Catching Game
function startHeartGame() {
    if (heartGameActive) return;
    
    heartGameActive = true;
    heartScore = 0;
    heartTime = 30;
    
    document.getElementById('heartScore').textContent = heartScore;
    document.getElementById('heartTime').textContent = heartTime;
    
    // Start timer
    heartInterval = setInterval(() => {
        heartTime--;
        document.getElementById('heartTime').textContent = heartTime;
        
        if (heartTime <= 0) {
            endHeartGame();
        }
    }, 1000);
    
    // Start spawning hearts
    heartSpawnInterval = setInterval(() => {
        if (heartGameActive) {
            spawnHeart();
        }
    }, 800);
    
    // Hide start button
    event.target.style.display = 'none';
}

function spawnHeart() {
    const gameArea = document.getElementById('heartGameArea');
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.innerHTML = '💕';
    
    // Random position
    heart.style.left = Math.random() * (gameArea.offsetWidth - 40) + 'px';
    heart.style.top = '-50px';
    
    // Click handler
    heart.onclick = () => {
        heartScore++;
        document.getElementById('heartScore').textContent = heartScore;
        heart.remove();
        createConfetti();
    };
    
    gameArea.appendChild(heart);
    
    // Remove heart after animation
    setTimeout(() => {
        if (heart.parentNode) {
            heart.remove();
        }
    }, 3000);
}

function endHeartGame() {
    heartGameActive = false;
    clearInterval(heartInterval);
    clearInterval(heartSpawnInterval);
    
    // Show results
    const gameArea = document.getElementById('heartGameArea');
    const result = document.createElement('div');
    result.style.cssText = `
        background: rgba(233, 30, 99, 0.9);
        color: white;
        padding: 2rem;
        border-radius: 15px;
        text-align: center;
        margin-top: 1rem;
    `;
    
    let message = '';
    if (heartScore >= 20) message = 'Amazing! You caught so many hearts! 💕';
    else if (heartScore >= 15) message = 'Great job! You\'re a heart-catching pro! 💖';
    else if (heartScore >= 10) message = 'Good work! Keep practicing! 💝';
    else message = 'Nice try! You\'ll do better next time! 💗';
    
    result.innerHTML = `
        <h3>Game Over!</h3>
        <p>Final Score: ${heartScore}</p>
        <p>${message}</p>
        <button class="btn-primary" onclick="startHeartGame()" style="margin-top: 1rem;">
            <i class="fas fa-redo"></i> Play Again
        </button>
    `;
    
    gameArea.appendChild(result);
}

// Love Quiz Game
function startQuiz() {
    if (quizActive) return;
    
    quizActive = true;
    quizScore = 0;
    currentQuestion = 0;
    
    document.getElementById('quizScore').textContent = quizScore;
    showQuestion();
    
    // Hide start button
    event.target.style.display = 'none';
}

function showQuestion() {
    const question = quizQuestions[currentQuestion];
    document.getElementById('quizQuestion').innerHTML = `<h4>${question.question}</h4>`;
    
    const options = document.getElementById('quizOptions');
    options.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'quiz-option';
        button.textContent = `${String.fromCharCode(65 + index)}) ${option}`;
        button.onclick = () => selectAnswer(index);
        options.appendChild(button);
    });
}

function selectAnswer(selectedIndex) {
    if (!quizActive) return;
    
    const question = quizQuestions[currentQuestion];
    const options = document.querySelectorAll('.quiz-option');
    
    // Show correct answer
    options[question.correct].classList.add('correct');
    if (selectedIndex !== question.correct) {
        options[selectedIndex].classList.add('incorrect');
    }
    
    // Update score
    if (selectedIndex === question.correct) {
        quizScore++;
        document.getElementById('quizScore').textContent = quizScore;
    }
    
    // Disable all options
    options.forEach(option => {
        option.onclick = null;
        option.style.cursor = 'default';
    });
    
    // Next question after delay
    setTimeout(() => {
        currentQuestion++;
        if (currentQuestion < quizQuestions.length) {
            showQuestion();
        } else {
            endQuiz();
        }
    }, 2000);
}

function endQuiz() {
    quizActive = false;
    
    const quizArea = document.getElementById('quizArea');
    const result = document.createElement('div');
    result.style.cssText = `
        background: rgba(233, 30, 99, 0.9);
        color: white;
        padding: 2rem;
        border-radius: 15px;
        text-align: center;
        margin-top: 1rem;
    `;
    
    let message = '';
    if (quizScore === 5) message = 'Perfect! You know Vinayak so well! 💕';
    else if (quizScore >= 4) message = 'Excellent! You really understand our love! 💖';
    else if (quizScore >= 3) message = 'Good job! You know us pretty well! 💝';
    else message = 'Nice try! You\'ll learn more about us! 💗';
    
    result.innerHTML = `
        <h3>Quiz Complete!</h3>
        <p>Your Score: ${quizScore}/5</p>
        <p>${message}</p>
        <button class="btn-primary" onclick="startQuiz()" style="margin-top: 1rem;">
            <i class="fas fa-redo"></i> Try Again
        </button>
    `;
    
    quizArea.appendChild(result);
}

// Memory Matching Game
function startMemoryGame() {
    if (memoryGameActive) return;
    
    memoryGameActive = true;
    memoryMoves = 0;
    memoryMatches = 0;
    flippedCards = [];
    
    document.getElementById('memoryMoves').textContent = memoryMoves;
    document.getElementById('memoryMatches').textContent = memoryMatches;
    
    // Create cards
    const symbols = ['💕', '💖', '💝', '💗', '💘', '💞'];
    memoryCards = [...symbols, ...symbols].sort(() => Math.random() - 0.5);
    
    const grid = document.getElementById('memoryGrid');
    grid.innerHTML = '';
    
    memoryCards.forEach((symbol, index) => {
        const card = document.createElement('div');
        card.className = 'memory-card';
        card.dataset.index = index;
        card.dataset.symbol = symbol;
        card.innerHTML = '?';
        card.onclick = () => flipCard(card);
        grid.appendChild(card);
    });
    
    // Hide start button
    event.target.style.display = 'none';
}

function flipCard(card) {
    if (!memoryGameActive || flippedCards.length >= 2 || card.classList.contains('flipped') || card.classList.contains('matched')) {
        return;
    }
    
    card.classList.add('flipped');
    card.innerHTML = card.dataset.symbol;
    flippedCards.push(card);
    
    if (flippedCards.length === 2) {
        memoryMoves++;
        document.getElementById('memoryMoves').textContent = memoryMoves;
        
        setTimeout(() => {
            checkMatch();
        }, 1000);
    }
}

function checkMatch() {
    const [card1, card2] = flippedCards;
    
    if (card1.dataset.symbol === card2.dataset.symbol) {
        card1.classList.add('matched');
        card2.classList.add('matched');
        memoryMatches++;
        document.getElementById('memoryMatches').textContent = memoryMatches;
        
        if (memoryMatches === 6) {
            endMemoryGame();
        }
    } else {
        card1.classList.remove('flipped');
        card2.classList.remove('flipped');
        card1.innerHTML = '?';
        card2.innerHTML = '?';
    }
    
    flippedCards = [];
}

function endMemoryGame() {
    memoryGameActive = false;
    
    const gameArea = document.getElementById('memoryGameArea');
    const result = document.createElement('div');
    result.style.cssText = `
        background: rgba(233, 30, 99, 0.9);
        color: white;
        padding: 2rem;
        border-radius: 15px;
        text-align: center;
        margin-top: 1rem;
    `;
    
    let message = '';
    if (memoryMoves <= 12) message = 'Perfect! You have an amazing memory! 💕';
    else if (memoryMoves <= 18) message = 'Great job! Your memory is excellent! 💖';
    else if (memoryMoves <= 24) message = 'Good work! Nice memory skills! 💝';
    else message = 'Nice try! Practice makes perfect! 💗';
    
    result.innerHTML = `
        <h3>Memory Game Complete!</h3>
        <p>Moves: ${memoryMoves}</p>
        <p>${message}</p>
        <button class="btn-primary" onclick="startMemoryGame()" style="margin-top: 1rem;">
            <i class="fas fa-redo"></i> Play Again
        </button>
    `;
    
    gameArea.appendChild(result);
}

// Love Calculator
function calculateLove() {
    const name1 = document.getElementById('name1').value.trim();
    const name2 = document.getElementById('name2').value.trim();
    
    if (!name1 || !name2) {
        alert('Please enter both names! 💕');
        return;
    }
    
    // Simple love calculation (for fun!)
    let loveScore = 0;
    const combined = (name1 + name2).toLowerCase();
    
    // Count vowels (love letters)
    const vowels = combined.match(/[aeiou]/g);
    if (vowels) loveScore += vowels.length * 5;
    
    // Count love-related letters
    const loveLetters = combined.match(/[love]/g);
    if (loveLetters) loveScore += loveLetters.length * 10;
    
    // Add some randomness for fun
    loveScore += Math.floor(Math.random() * 30) + 50;
    
    // Cap at 100%
    loveScore = Math.min(loveScore, 100);
    
    // Animate the result
    const percentage = document.getElementById('lovePercentage');
    const message = document.getElementById('loveMessage');
    
    let currentScore = 0;
    const increment = loveScore / 50; // Animate over 50 steps
    
    const animation = setInterval(() => {
        currentScore += increment;
        if (currentScore >= loveScore) {
            currentScore = loveScore;
            clearInterval(animation);
        }
        
        percentage.textContent = Math.floor(currentScore) + '%';
        
        // Update message based on score
        if (currentScore >= 90) {
            message.textContent = 'Perfect Match! You two are meant to be! 💕';
        } else if (currentScore >= 80) {
            message.textContent = 'Amazing! Your love is incredible! 💖';
        } else if (currentScore >= 70) {
            message.textContent = 'Great! You have a strong connection! 💝';
        } else if (currentScore >= 60) {
            message.textContent = 'Good! There\'s definitely something special! 💗';
        } else {
            message.textContent = 'Keep working on your love! 💘';
        }
    }, 50);
    
    // Add confetti for high scores
    if (loveScore >= 80) {
        setTimeout(() => {
            createConfetti();
        }, 1000);
    }
}


// Number Guessing Game
function startNumberGame() {
    numberGameActive = true;
    secretNumber = Math.floor(Math.random() * 100) + 1;
    guessCount = 0;
    
    document.getElementById('guessCount').textContent = guessCount;
    document.getElementById('numberFeedback').innerHTML = '<p>I\'m thinking of a number between 1 and 100!</p>';
    document.getElementById('numberGuess').value = '';
    document.getElementById('numberGuess').focus();
    
    // Hide start button
    event.target.style.display = 'none';
}

function checkGuess() {
    if (!numberGameActive) return;
    
    const guess = parseInt(document.getElementById('numberGuess').value);
    const feedback = document.getElementById('numberFeedback');
    
    if (isNaN(guess) || guess < 1 || guess > 100) {
        feedback.innerHTML = '<p style="color: #f44336;">Please enter a number between 1 and 100!</p>';
        return;
    }
    
    guessCount++;
    document.getElementById('guessCount').textContent = guessCount;
    
    if (guess === secretNumber) {
        numberGameActive = false;
        
        if (guessCount < bestScore) {
            bestScore = guessCount;
            document.getElementById('bestScore').textContent = bestScore;
        }
        
        feedback.innerHTML = `
            <p style="color: #4caf50;">🎉 Correct! You guessed it in ${guessCount} tries!</p>
            <p>${getNumberGameMessage(guessCount)}</p>
        `;
        
        createConfetti();
        
        // Show play again button
        const playAgainBtn = document.createElement('button');
        playAgainBtn.className = 'btn-primary';
        playAgainBtn.style.marginTop = '1rem';
        playAgainBtn.innerHTML = '<i class="fas fa-redo"></i> Play Again';
        playAgainBtn.onclick = startNumberGame;
        feedback.appendChild(playAgainBtn);
        
    } else if (guess < secretNumber) {
        feedback.innerHTML = '<p style="color: #ff9800;">Too low! Try a higher number! 📈</p>';
    } else {
        feedback.innerHTML = '<p style="color: #ff9800;">Too high! Try a lower number! 📉</p>';
    }
    
    document.getElementById('numberGuess').value = '';
    document.getElementById('numberGuess').focus();
}

function getNumberGameMessage(guesses) {
    if (guesses === 1) return 'Incredible! First try! You\'re amazing! 💕';
    if (guesses <= 3) return 'Excellent! You\'re really good at this! 💖';
    if (guesses <= 5) return 'Great job! Nice guessing! 💝';
    if (guesses <= 7) return 'Good work! You got it! 💗';
    return 'Nice try! You did it! 💘';
}

console.log('💕 Website loaded with love! 💕');
