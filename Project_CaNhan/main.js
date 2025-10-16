// =======================================
// 1. HIỆU ỨNG GÕ CHỮ ĐỘNG (TYPING/DELETING)
// =======================================
document.addEventListener("DOMContentLoaded", function() {
    const roleElement = document.getElementById('changing-role');
    
    // Danh sách các vai trò
    const roles = ["Web Developer", "Student", "Designer", "Content Creator"]; 
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingSpeed = 150; 
    const deletingSpeed = 75; 
    const delayBetweenRoles = 1500; 

    function typeEffect() {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            roleElement.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
        } else {
            roleElement.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
        }

        let speed = isDeleting ? deletingSpeed : typingSpeed;

        if (!isDeleting && charIndex === currentRole.length) {
            speed = delayBetweenRoles;
            isDeleting = true; 
        } 
        else if (isDeleting && charIndex === 0) {
            isDeleting = false; 
            roleIndex = (roleIndex + 1) % roles.length; 
        }

        setTimeout(typeEffect, speed);
    }

    setTimeout(typeEffect, 500); 
});


// =======================================
// 2. HIỆU ỨNG HẠT RƠI (FALLING PARTICLES)
// =======================================
document.addEventListener("DOMContentLoaded", function() {
    const particlesContainer = document.getElementById('falling-particles');
    const numberOfParticles = 80; 

    for (let i = 0; i < numberOfParticles; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');

        const size = Math.random() * 4 + 2; 
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';

        particle.style.left = Math.random() * 100 + '%';

        const duration = Math.random() * 8 + 4; 
        particle.style.animationDuration = duration + 's';

        const delay = Math.random() * 12;
        particle.style.animationDelay = delay + 's';

        particlesContainer.appendChild(particle);
    }
});


// =======================================
// 3. HIỆU ỨNG SẤM SÉT CHỚP (LIGHTNING FLASH)
// =======================================
document.addEventListener("DOMContentLoaded", function() {
    const lightningOverlay = document.getElementById('lightning-overlay');

    function triggerLightning() {
        const duration = Math.random() * 0.8 + 0.7; // 0.7s đến 1.5s
        lightningOverlay.style.animation = `lightningFlash ${duration}s forwards`;

        // Reset animation sau khi chạy xong
        setTimeout(() => {
            lightningOverlay.style.animation = 'none';
            void lightningOverlay.offsetWidth; 
        }, duration * 1000); 

        // Ngẫu nhiên thời gian cho lần chớp tiếp theo (3s đến 8s)
        const nextFlashTime = Math.random() * 5000 + 3000; 
        setTimeout(triggerLightning, nextFlashTime);
    }

    // Bắt đầu chớp lần đầu sau 2-5 giây
    setTimeout(triggerLightning, Math.random() * 3000 + 2000); 
});


// =======================================
// 4. MINI GAME: CLICKER CHALLENGE (ROCKET LAUNCH)
// =======================================
document.addEventListener("DOMContentLoaded", function() {
    const clickerButton = document.getElementById('clicker-button');
    const clickCountDisplay = document.getElementById('click-count');
    const feedbackText = document.getElementById('game-feedback');
    let clickCount = 0;

    // Kiểm tra xem các phần tử HTML của game có tồn tại không
    if (!clickerButton || !clickCountDisplay || !feedbackText) {
        // Nếu không có, game sẽ không chạy. 
        return; 
    }

    const thresholds = [
        { count: 10, message: "Good start! Keep it up!" },
        { count: 25, message: "Firing rockets fast! 🚀" },
        { count: 50, message: "Half a hundred launches! 🛰️" },
        { count: 100, message: "MAXIMUM POWER! You win bragging rights!" }
    ];

    clickerButton.addEventListener('click', () => {
        clickCount++;
        clickCountDisplay.textContent = clickCount;

        // 1. KÍCH HOẠT HIỆU ỨNG TÊN LỬA
        const rocket = document.createElement('div');
        rocket.classList.add('rocket');
        rocket.textContent = '🔥'; 
        
        const rect = clickerButton.getBoundingClientRect();
        
        const rocketX = rect.left + window.scrollX + rect.width / 2;
        const rocketY = rect.top + window.scrollY + rect.height / 2;

        rocket.style.left = rocketX + 'px';
        rocket.style.top = rocketY + 'px';
        
        document.body.appendChild(rocket);

        const duration = Math.random() * 0.8 + 0.7; 
        
        const randomOffsetX = (Math.random() - 0.5) * 100; 
        
        // Đặt biến CSS cho animation
        rocket.style.setProperty('--random-offset-x', `${randomOffsetX}px`);
        
        rocket.style.animation = `launchRocket ${duration}s ease-out forwards`;


        // Xóa tên lửa khỏi DOM sau khi animation kết thúc
        setTimeout(() => {
            rocket.remove();
        }, duration * 1000); 

        // 2. PHẢN HỒI GAME
        feedbackText.textContent = ''; 
        thresholds.forEach(threshold => {
            if (clickCount === threshold.count) {
                feedbackText.textContent = threshold.message;
            }
        });
        
        if (clickCount % 10 !== 0 || clickCount < 100) {
            setTimeout(() => {
                feedbackText.textContent = '';
            }, 3000);
        }
    });
});