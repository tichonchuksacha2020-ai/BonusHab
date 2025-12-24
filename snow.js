document.addEventListener('DOMContentLoaded', () => {
    const snowContainer = document.createElement('div');
    snowContainer.classList.add('snow');
    document.body.appendChild(snowContainer);

    setInterval(() => {
        const snow = document.createElement('div');
        snow.classList.add('flake');
        snow.style.left = Math.random() * window.innerWidth + 'px';
        snow.style.animationDuration = 3 + Math.random() * 2 + 's';
        snowContainer.appendChild(snow);

        setTimeout(() => snow.remove(), 5000);
    }, 200);
});