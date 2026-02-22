/**
 * Main Application Logic for Greeting App
 */

document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const nameInput = document.getElementById('nameInput');
    const greetBtn = document.getElementById('greetBtn');
    const greetingDisplay = document.getElementById('greetingDisplay');

    /**
     * Display greeting message with animation
     * @param {string} name - The name to greet
     */
    function displayGreeting(name) {
        // Clear previous greeting
        greetingDisplay.innerHTML = '';

        // Create greeting element
        const greetingText = document.createElement('span');
        greetingText.className = 'greeting-text';
        greetingText.textContent = `Hello, ${name}!`;

        // Add to display
        greetingDisplay.appendChild(greetingText);
    }

    /**
     * Handle greet button click
     */
    function handleGreet() {
        const name = nameInput.value.trim();

        if (name === '') {
            // Show a subtle message if no name entered
            greetingDisplay.innerHTML = '<span class="greeting-text" style="color: #ef4444; -webkit-text-fill-color: #ef4444;">Please enter your name!</span>';
            nameInput.focus();
            return;
        }

        // Display the greeting
        displayGreeting(name);

        // Play random animation
        if (window.AnimationManager) {
            window.AnimationManager.playRandomAnimation();
        }
    }

    // Event Listeners
    greetBtn.addEventListener('click', handleGreet);

    // Allow pressing Enter to trigger greet
    nameInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            handleGreet();
        }
    });

    // Focus input on page load
    nameInput.focus();
});
