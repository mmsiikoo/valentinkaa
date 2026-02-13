function nextPage(pageNumber) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById('page' + pageNumber).classList.add('active');
}

function createFloatingHeart() {
    const container = document.getElementById('hearts-bg');
    if (!container) return;

    const heart = document.createElement('div');
    const heartIndex = Math.floor(Math.random() * 8) + 1;
    
    heart.style.backgroundImage = `url('assets/h${heartIndex}.png')`;
    heart.className = 'floating-heart';
    
    const size = Math.random() * 30 + 20;
    heart.style.width = size + 'px';
    heart.style.height = size + 'px';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = (Math.random() * 3 + 3) + 's';
    
    container.appendChild(heart);
    setTimeout(() => heart.remove(), 6000);
}

setInterval(createFloatingHeart, 450);