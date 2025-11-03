// Simple JavaScript for a "Back to Top" button (Agar aap add karna chahein)
const header = document.querySelector('.header');

// Simple JS to change header background on scroll
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
    } else {
        header.style.backgroundColor = '#fff';
    }
});

// A simple function to alert when a project link is clicked (Just a demo)
document.querySelectorAll('.project-card a').forEach(link => {
    link.addEventListener('click', (e) => {
        // e.preventDefault(); // Uncomment this line if you don't want the link to work
        console.log(`Link clicked for: ${e.target.closest('.project-card').querySelector('h3').innerText}`);
    });
});