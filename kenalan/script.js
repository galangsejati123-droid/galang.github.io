function nextSlide(slideNumber) {
    // Sembunyikan semua slide
    const slides = document.querySelectorAll('.slide');
    slides.forEach(slide => {
        slide.classList.remove('active');
    });
    
    // Tampilkan slide yang dipilih
    const activeSlide = document.getElementById(`slide${slideNumber}`);
    activeSlide.classList.add('active');
    
    // Efek tambahan saat pindah slide
    createConfetti();
}

// Fungsi untuk membuat efek confetti sederhana
function createConfetti() {
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffeaa7', '#dfe6e9'];
    
    for (let i = 0; i < 30; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-10px';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.borderRadius = '50%';
        confetti.style.zIndex = '9999';
        confetti.style.animation = `fall ${Math.random() * 3 + 2}s linear`;
        
        document.body.appendChild(confetti);
        
        // Hapus confetti setelah animasi selesai
        setTimeout(() => {
            confetti.remove();
        }, 5000);
    }
}

// Tambahkan keyframe animation untuk confetti
const style = document.createElement('style');
style.textContent = `
    @keyframes fall {
        to {
            transform: translateY(100vh) rotate(360deg);
        }
    }
`;
document.head.appendChild(style);

// Efek keren saat halaman dimuat
window.addEventListener('load', () => {
    console.log('Halaman siap! Yuk kenalan! 🎉');
    
    // Efek typing di slide 2
    const thankYouText = document.querySelector('.thankyou');
    if (thankYouText) {
        thankYouText.style.opacity = '0';
        setTimeout(() => {
            thankYouText.style.transition = 'opacity 2s';
            thankYouText.style.opacity = '1';
        }, 500);
    }
});