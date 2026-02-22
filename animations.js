/**
 * Animation Module for Greeting App
 * Contains 3 different background animations:
 * 1. Confetti - falling colorful pieces
 * 2. Party Popper - explosion effect from center
 * 3. Glowing Burst - radial glow particles
 */

const AnimationManager = {
    isAnimating: false,
    currentAnimation: null,
    animationTimeout: null,

    colors: [
        '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', 
        '#FFEAA7', '#DDA0DD', '#98D8C8', '#F7DC6F',
        '#BB8FCE', '#85C1E9', '#F1948A', '#82E0AA'
    ],

    /**
     * Clear all animations and reset state
     */
    clearAnimations() {
        if (this.animationTimeout) {
            clearTimeout(this.animationTimeout);
            this.animationTimeout = null;
        }

        const containers = [
            document.getElementById('confettiContainer'),
            document.getElementById('partyPopperContainer'),
            document.getElementById('glowingBurstContainer')
        ];

        containers.forEach(container => {
            if (container) {
                container.innerHTML = '';
            }
        });

        this.isAnimating = false;
        this.currentAnimation = null;
    },

    /**
     * Get random color from palette
     */
    getRandomColor() {
        return this.colors[Math.floor(Math.random() * this.colors.length)];
    },

    /**
     * Confetti Animation - colorful pieces falling from top
     */
    playConfetti() {
        const container = document.getElementById('confettiContainer');
        if (!container) return;

        const pieceCount = 100;
        const shapes = ['square', 'circle', 'triangle'];

        for (let i = 0; i < pieceCount; i++) {
            const piece = document.createElement('div');
            const shape = shapes[Math.floor(Math.random() * shapes.length)];
            piece.className = `confetti-piece ${shape}`;
            
            const color = this.getRandomColor();
            if (shape === 'triangle') {
                piece.style.borderBottomColor = color;
            } else {
                piece.style.backgroundColor = color;
            }

            piece.style.left = `${Math.random() * 100}vw`;
            piece.style.top = `-20px`;
            piece.style.width = `${Math.random() * 10 + 5}px`;
            piece.style.height = `${Math.random() * 10 + 5}px`;
            piece.style.animation = `confettiFall ${Math.random() * 2 + 2}s linear forwards`;
            piece.style.animationDelay = `${Math.random() * 0.5}s`;

            container.appendChild(piece);
        }

        this.animationTimeout = setTimeout(() => {
            this.clearAnimations();
        }, 3500);
    },

    /**
     * Party Popper Animation - explosion from center
     */
    playPartyPopper() {
        const container = document.getElementById('partyPopperContainer');
        if (!container) return;

        const particleCount = 80;
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'party-particle';
            particle.style.backgroundColor = this.getRandomColor();
            particle.style.left = `${centerX}px`;
            particle.style.top = `${centerY}px`;

            const angle = (Math.PI * 2 * i) / particleCount + Math.random() * 0.5;
            const distance = Math.random() * 300 + 150;
            const endX = Math.cos(angle) * distance;
            const endY = Math.sin(angle) * distance;

            particle.style.setProperty('--end-position', `translate(${endX}px, ${endY}px)`);
            particle.style.width = `${Math.random() * 12 + 6}px`;
            particle.style.height = `${Math.random() * 12 + 6}px`;
            particle.style.animation = `partyExplode ${Math.random() * 0.8 + 0.8}s ease-out forwards`;
            particle.style.animationDelay = `${Math.random() * 0.1}s`;

            container.appendChild(particle);
        }

        this.animationTimeout = setTimeout(() => {
            this.clearAnimations();
        }, 2000);
    },

    /**
     * Glowing Burst Animation - radial glowing particles
     */
    playGlowingBurst() {
        const container = document.getElementById('glowingBurstContainer');
        if (!container) return;

        const particleCount = 60;
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'glow-particle';
            
            const color = this.getRandomColor();
            particle.style.backgroundColor = color;
            particle.style.boxShadow = `0 0 20px ${color}, 0 0 40px ${color}`;
            particle.style.left = `${centerX}px`;
            particle.style.top = `${centerY}px`;

            const angle = (Math.PI * 2 * i) / particleCount;
            const distance = Math.random() * 400 + 200;
            const endX = Math.cos(angle) * distance;
            const endY = Math.sin(angle) * distance;

            particle.style.setProperty('--end-position', `translate(${endX}px, ${endY}px)`);
            particle.style.width = `${Math.random() * 20 + 15}px`;
            particle.style.height = `${Math.random() * 20 + 15}px`;
            particle.style.animation = `glowBurst ${Math.random() * 1 + 1.5}s ease-out forwards`;
            particle.style.animationDelay = `${Math.random() * 0.2}s`;

            container.appendChild(particle);
        }

        this.animationTimeout = setTimeout(() => {
            this.clearAnimations();
        }, 3000);
    },

    /**
     * Play a random animation
     * Ensures no overlap - clears previous animation before starting new one
     * @returns {string} Name of the animation played
     */
    playRandomAnimation() {
        // Clear any existing animation first
        this.clearAnimations();

        // Select animation type synchronously for immediate state access
        const animations = ['confetti', 'partyPopper', 'glowingBurst'];
        const randomIndex = Math.floor(Math.random() * animations.length);
        this.currentAnimation = animations[randomIndex];
        this.isAnimating = true;

        // Small delay to ensure cleanup is complete before playing
        const animationType = this.currentAnimation;
        setTimeout(() => {
            switch (animationType) {
                case 'confetti':
                    this.playConfetti();
                    break;
                case 'partyPopper':
                    this.playPartyPopper();
                    break;
                case 'glowingBurst':
                    this.playGlowingBurst();
                    break;
            }
        }, 50);

        return this.currentAnimation;
    },

    /**
     * Get current animation state
     */
    getState() {
        return {
            isAnimating: this.isAnimating,
            currentAnimation: this.currentAnimation
        };
    }
};

// Make AnimationManager available globally
window.AnimationManager = AnimationManager;
