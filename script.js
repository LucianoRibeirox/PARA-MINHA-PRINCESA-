const letterContent = `Bia,

Talvez eu não seja a melhor pessoa para demonstrar tudo aquilo que sinto, mas fiz este pequeno espaço para tentar mostrar, nem que seja um pouco, o quanto você é especial para mim.

Desde 2020, muitos dias se passaram. Muitas coisas mudaram, muitos momentos vieram e foram, mas uma coisa permaneceu a mesma: o carinho enorme que sinto por você.

Obrigado por cada conversa, por cada sorriso, por cada momento compartilhado e por ser exatamente quem você é. Sua presença tem o poder de tornar meus dias mais leves e melhores, mesmo quando você nem percebe.

Você entrou na minha vida de repente, sem avisar, mas acabou conquistando um espaço enorme dentro dela. E hoje, olhando para tudo o que vivemos, só consigo agradecer por ter tido a oportunidade de conhecer alguém tão incrível.

Obrigado por tudo.

Eu te amo, minha princesa. ❤️`;

function createParticles() {
    const container = document.getElementById('particles-container');
    const particles = ['❤️', '💕', '✨', '🌸', '💗'];
    const messages = [
        "Seu sorriso é meu lugar favorito.",
        "Você nem imagina o quanto é especial.",
        "Meu dia fica melhor com você.",
        "Cada momento ao seu lado é um presente.",
        "Você é o meu melhor de repente.",
        "Te amo muito! ❤️"
    ];
    
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('span');
        particle.className = 'particle';
        particle.textContent = particles[Math.floor(Math.random() * particles.length)];
        particle.setAttribute('data-message', messages[Math.floor(Math.random() * messages.length)]);
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (15 + Math.random() * 10) + 's';
        container.appendChild(particle);
    }
}

function startIntro() {
    const introStep1Text = document.getElementById('intro-step1-text');
    const introAudioContainer = document.getElementById('intro-audio-container');
    const introAudioPlayer = document.getElementById('intro-audio-player');
    const text1 = document.getElementById('intro-text-1');
    const text2 = document.getElementById('intro-text-2');
    const startBtn = document.getElementById('start-btn');

    // Esperar que a música seja tocada para continuar
    introAudioPlayer.addEventListener('play', () => {
        // Esconder o passo 1 e o player
        introStep1Text.classList.remove('show');
        introStep1Text.classList.add('hidden');
        introAudioContainer.classList.add('hidden');
        
        // Mostrar a primeira mensagem após 1 segundo
        setTimeout(() => {
            text1.classList.remove('hidden');
            setTimeout(() => {
                text1.classList.add('show');
            }, 100);
        }, 1000);

        // Continuar com o fluxo original
        setTimeout(() => {
            text1.classList.remove('show');
            setTimeout(() => {
                text1.classList.add('hidden');
                text2.classList.remove('hidden');
                setTimeout(() => {
                    text2.classList.add('show');
                }, 100);
            }, 2000);
        }, 5000);

        setTimeout(() => {
            text2.classList.remove('show');
            setTimeout(() => {
                text2.classList.add('hidden');
                startBtn.classList.remove('hidden');
                startBtn.style.opacity = '1';
                startBtn.style.display = 'inline-block';
            }, 2000);
        }, 10000);
    });
}

document.getElementById('start-btn').addEventListener('click', () => {
    const overlay = document.getElementById('intro-overlay');
    overlay.classList.add('fade-out');
    setTimeout(() => {
        overlay.style.display = 'none';
    }, 1500);
});

document.addEventListener('DOMContentLoaded', () => {
    createParticles();
    startIntro();
});

function nextPage(pageNum) {
    const currentPage = document.querySelector('.page.active');
    const nextElement = document.getElementById('page' + pageNum);
    
    if (currentPage && nextElement) {
        currentPage.classList.remove('active');
        setTimeout(() => {
            nextElement.classList.add('active');
            if (pageNum === 3) {
                animateCounter();
            }
        }, 500);
    }
}

function animateCounter() {
    const targetDays = 2308;
    const targetHours = targetDays * 24;
    const targetMinutes = targetHours * 60;
    
    animateSingleCounter('counter-days', targetDays);
    animateSingleCounter('counter-hours', targetHours);
    animateSingleCounter('counter-minutes', targetMinutes);
}

function animateSingleCounter(id, target) {
    const el = document.getElementById(id);
    const duration = 2500;
    const increment = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            el.textContent = target.toLocaleString('pt-BR');
            clearInterval(timer);
        } else {
            el.textContent = Math.floor(current).toLocaleString('pt-BR');
        }
    }, 16);
}

let currentPolaroidIndex = 0;
const totalPolaroids = 6;

function showPolaroid(index) {
    const items = document.querySelectorAll('.polaroid-item');
    const dots = document.querySelectorAll('.dot');
    const nextBtn = document.getElementById('next-page-btn');

    if (index >= totalPolaroids) {
        currentPolaroidIndex = totalPolaroids - 1;
        return;
    }
    if (index < 0) {
        currentPolaroidIndex = 0;
        return;
    }

    items.forEach(item => item.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    items[index].classList.add('active');
    dots[index].classList.add('active');
    currentPolaroidIndex = index;

    // Mostrar o botão "Próximo" apenas na última foto
    if (currentPolaroidIndex === totalPolaroids - 1) {
        nextBtn.style.display = 'inline-block';
        nextBtn.classList.add('fade-in');
    }
}

function nextPolaroid() {
    showPolaroid(currentPolaroidIndex + 1);
}

function prevPolaroid() {
    showPolaroid(currentPolaroidIndex - 1);
}

function currentPolaroid(index) {
    showPolaroid(index);
}

function checkSecretCode() {
    const input = document.getElementById('secret-code');
    const errorMessage = document.getElementById('error-message');
    const code = input.value.trim();
    
    if (code === '09012006') {
        errorMessage.textContent = '';
        showHeartsAnimation();
        setTimeout(() => {
            nextPage(6);
            setTimeout(typeLetter, 500);
        }, 3000);
    } else {
        errorMessage.textContent = 'Ops! Código incorreto. Tente novamente!';
        input.value = '';
    }
}

document.getElementById('secret-code').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        checkSecretCode();
    }
});

function showHeartsAnimation() {
    const container = document.getElementById('hearts-container');
    container.classList.add('show');
    
    for (let i = 0; i < 100; i++) {
        setTimeout(() => {
            const heart = document.createElement('span');
            heart.className = 'heart';
            heart.textContent = '❤️';
            heart.style.left = Math.random() * 100 + '%';
            heart.style.top = Math.random() * 100 + '%';
            heart.style.animationDelay = Math.random() * 0.5 + 's';
            container.appendChild(heart);
            
            setTimeout(() => heart.remove(), 3000);
        }, i * 30);
    }
}

function openEnvelope() {
    const envelope = document.querySelector('.envelope');
    const wrapper = document.getElementById('envelope-wrapper');
    const letterBox = document.getElementById('letter-box');
    
    envelope.classList.add('open');
    
    setTimeout(() => {
        wrapper.classList.add('hidden');
        letterBox.classList.remove('hidden');
        typeLetter();
    }, 1500);
}

function typeLetter() {
    const letterText = document.getElementById('letter-text');
    let index = 0;

    function type() {
        if (index < letterContent.length) {
            letterText.textContent =
                letterContent.substring(0, index + 1);

            index++;
            setTimeout(type, 35);
        } else {
            document.querySelector('.cursor').style.display = 'none';

            const psText = document.getElementById('ps-text');
            psText.classList.remove('hidden');
            psText.classList.add('show');

            document.getElementById('final-btn')
                .classList.remove('hidden');
        }
    }

    type();
}

function startFinalImpact() {
    const overlay = document.getElementById('final-impact-overlay');
    const text1 = document.getElementById('final-text-1');
    const text2 = document.getElementById('final-text-2');
    const finishBtn = document.getElementById('finish-btn');
    
    overlay.classList.remove('hidden');
    overlay.style.opacity = '1';
    
    setTimeout(() => {
        text1.classList.add('show');
    }, 1000);
    
    setTimeout(() => {
        text1.classList.remove('show');
        setTimeout(() => {
            text1.classList.add('hidden');
            text2.classList.remove('hidden');
            setTimeout(() => {
                text2.classList.add('show');
            }, 100);
        }, 2000);
    }, 5000);
    
    setTimeout(() => {
        finishBtn.classList.remove('hidden');
        finishBtn.style.opacity = '1';
        finishBtn.style.display = 'inline-block';
    }, 9000);
}

function showThankYou() {
    const text2 = document.getElementById('final-text-2');
    const finishBtn = document.getElementById('finish-btn');
    const thankYou = document.getElementById('thank-you-text');
    
    text2.classList.remove('show');
    finishBtn.classList.add('hidden');
    
    setTimeout(() => {
        text2.classList.add('hidden');
        thankYou.classList.remove('hidden');
        setTimeout(() => {
            thankYou.classList.add('show');
        }, 100);
    }, 1500);
}
