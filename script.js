// Maglalabas ito ng mensahe sa browser console (F12 > Console)
console.log("Welcome to my portfolio! 🚀");

// Smooth scroll kapag pinindot ang links
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth' });
    });
});
