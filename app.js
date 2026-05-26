const button = document.getElementById('surpriseBtn');

button.addEventListener('click', function() {
    // 1. Create a burst of floating hearts in the background
    for (let i = 0; i < 15; i++) {
        createHeart();
    }

    // 2. The sweet surprise message
    setTimeout(() => {
        alert("I love you to the moon and back! 🌙✨\n\nThank you for making my world perfect.\n- Your Husband");
    }, 300);
});

// Function to generate randomly scattered floating hearts
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('floating-heart');
    heart.innerText = '❤️';
    
    // Randomize horizontal placement and floating speeds
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 1.5 + 1.5 + 's';
    
    document.body.appendChild(heart);
    
    // Clean up the heart element from the code once the animation ends
    setTimeout(() => {
        heart.remove();
    }, 3000);
}