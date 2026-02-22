document.addEventListener("DOMContentLoaded", () => {
    // Interactive mouse glow effect for the background
    const bgEffects = document.querySelector('.background-effects');
    
    document.addEventListener('mousemove', (e) => {
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;
        
        const glow1 = document.querySelector('.glow-1');
        const glow2 = document.querySelector('.glow-2');
        
        if (glow1 && glow2) {
            glow1.style.transform = `translate(${x * 30}px, ${y * 30}px)`;
            glow2.style.transform = `translate(${x * -30}px, ${y * -30}px)`;
        }
    });
});
