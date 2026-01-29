const magneticButtons = document.querySelectorAll('.magnetic');
if ('ontouchstart' in window) {
    document.body.style.cursor = 'default';
    document.querySelector('.cursor-dot')?.remove();
    document.querySelector('.cursor-ring')?.remove();
}

if ('ontouchstart' in window) {
    const glow = document.querySelector('.cursor-glow');
    if (glow) glow.style.display = 'none';
}

magneticButtons.forEach(button => {
    button.addEventListener('mousemove', (e) => {
        const rect = button.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        button.style.transform = `translate(${x * 0.18}px, ${y * 0.18}px) scale(1.06)`;
    });
const glow = document.querySelector('.cursor-glow');
const magneticTargets = document.querySelectorAll('.btn, .magnetic');

document.addEventListener('mousemove', (e) => {
    glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;

    let isNear = false;

    magneticTargets.forEach(el => {
        const rect = el.getBoundingClientRect();
        const dx = e.clientX - (rect.left + rect.width / 2);
        const dy = e.clientY - (rect.top + rect.height / 2);
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 120) {
            isNear = true;
        }
    });
const cursorDot = document.querySelector('.cursor-dot');
const cursorRing = document.querySelector('.cursor-ring');

document.addEventListener('mousemove', (e) => {
    const x = e.clientX;
    const y = e.clientY;

    cursorDot.style.transform = `translate(${x}px, ${y}px)`;
    cursorRing.style.transform = `translate(${x}px, ${y}px)`;
});
const hoverTargets = document.querySelectorAll('a, button, .btn');

hoverTargets.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursorRing.style.width = '60px';
        cursorRing.style.height = '60px';
        cursorRing.style.borderColor = '#ff9800';
    });

    el.addEventListener('mouseleave', () => {
        cursorRing.style.width = '36px';
        cursorRing.style.height = '36px';
        cursorRing.style.borderColor = 'rgba(255, 152, 0, 0.6)';
    });
});

    if (isNear) {
        glow.style.width = '200px';
        glow.style.height = '200px';
        glow.style.opacity = '1';
    } else {
        glow.style.width = '140px';
        glow.style.height = '140px';
        glow.style.opacity = '0.9';
    }
});

const text = document.querySelector('.reveal-text');
const words = text.innerText.split(' ');
text.innerHTML = '';

words.forEach((word, i) => {
    const span = document.createElement('span');
    span.textContent = word + ' ';
    span.style.animationDelay = `${i * 0.12}s`;
    text.appendChild(span);
});

    button.addEventListener('mouseleave', () => {
        button.style.transform = 'translate(0, 0) scale(1)';
    });
});