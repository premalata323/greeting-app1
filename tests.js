/**
 * Test Suite for Greeting App
 * Tests all features as per requirements
 */

const TestRunner = {
    results: [],
    totalTests: 0,
    passedTests: 0,
    failedTests: 0,

    /**
     * Log test result
     */
    log(testName, passed, message = '') {
        this.totalTests++;
        if (passed) {
            this.passedTests++;
            console.log(`✅ PASS: ${testName}`);
        } else {
            this.failedTests++;
            console.log(`❌ FAIL: ${testName} - ${message}`);
        }
        this.results.push({ testName, passed, message });
    },

    /**
     * Display test summary
     */
    showSummary() {
        console.log('\n========================================');
        console.log('TEST SUMMARY');
        console.log('========================================');
        console.log(`Total Tests: ${this.totalTests}`);
        console.log(`Passed: ${this.passedTests}`);
        console.log(`Failed: ${this.failedTests}`);
        console.log(`Success Rate: ${((this.passedTests / this.totalTests) * 100).toFixed(1)}%`);
        console.log('========================================\n');

        // Display in UI
        this.displayResultsInUI();
    },

    /**
     * Display results in the UI
     */
    displayResultsInUI() {
        const resultsDiv = document.getElementById('testResults');
        if (!resultsDiv) return;

        let html = `
            <h3>Test Results</h3>
            <p><strong>Total:</strong> ${this.totalTests} | 
               <strong style="color: green;">Passed:</strong> ${this.passedTests} | 
               <strong style="color: red;">Failed:</strong> ${this.failedTests}</p>
            <ul style="list-style: none; padding: 0;">
        `;

        this.results.forEach(result => {
            const icon = result.passed ? '✅' : '❌';
            const color = result.passed ? 'green' : 'red';
            html += `<li style="color: ${color}; margin: 5px 0;">${icon} ${result.testName}${result.message ? ` - ${result.message}` : ''}</li>`;
        });

        html += '</ul>';
        resultsDiv.innerHTML = html;
    },

    /**
     * Reset test state
     */
    reset() {
        this.results = [];
        this.totalTests = 0;
        this.passedTests = 0;
        this.failedTests = 0;
    }
};

/**
 * Test Cases
 */
const Tests = {
    /**
     * Test 1: Verify label "Enter your Name" exists
     */
    testLabelExists() {
        const label = document.querySelector('.input-label');
        const exists = label !== null;
        const hasCorrectText = exists && label.textContent === 'Enter your Name';
        TestRunner.log(
            'Label "Enter your Name" exists',
            exists && hasCorrectText,
            !exists ? 'Label not found' : (!hasCorrectText ? `Found: "${label.textContent}"` : '')
        );
        return exists && hasCorrectText;
    },

    /**
     * Test 2: Verify text input exists with correct placeholder
     */
    testInputExists() {
        const input = document.getElementById('nameInput');
        const exists = input !== null;
        const hasCorrectPlaceholder = exists && input.placeholder === 'Type your name here';
        TestRunner.log(
            'Text input with placeholder "Type your name here" exists',
            exists && hasCorrectPlaceholder,
            !exists ? 'Input not found' : (!hasCorrectPlaceholder ? `Found placeholder: "${input.placeholder}"` : '')
        );
        return exists && hasCorrectPlaceholder;
    },

    /**
     * Test 3: Verify button labeled "Greet" exists
     */
    testButtonExists() {
        const button = document.getElementById('greetBtn');
        const exists = button !== null;
        const hasCorrectText = exists && button.textContent === 'Greet';
        TestRunner.log(
            'Button labeled "Greet" exists',
            exists && hasCorrectText,
            !exists ? 'Button not found' : (!hasCorrectText ? `Found: "${button.textContent}"` : '')
        );
        return exists && hasCorrectText;
    },

    /**
     * Test 4: Verify greeting display area exists
     */
    testGreetingDisplayExists() {
        const display = document.getElementById('greetingDisplay');
        const exists = display !== null;
        TestRunner.log(
            'Greeting display area exists',
            exists,
            !exists ? 'Greeting display not found' : ''
        );
        return exists;
    },

    /**
     * Test 5: Verify greeting shows "Hello" with entered name
     */
    testGreetingFunctionality() {
        const input = document.getElementById('nameInput');
        const button = document.getElementById('greetBtn');
        const display = document.getElementById('greetingDisplay');

        if (!input || !button || !display) {
            TestRunner.log('Greeting functionality', false, 'Required elements not found');
            return false;
        }

        // Clear and set test name
        input.value = 'TestUser';
        
        // Simulate click
        button.click();

        // Check if greeting appears
        return new Promise(resolve => {
            setTimeout(() => {
                const greetingText = display.querySelector('.greeting-text');
                const hasGreeting = greetingText !== null;
                const correctText = hasGreeting && greetingText.textContent.includes('Hello') && 
                                   greetingText.textContent.includes('TestUser');
                
                TestRunner.log(
                    'Greeting shows "Hello" with entered name',
                    hasGreeting && correctText,
                    !hasGreeting ? 'Greeting text not found' : 
                    (!correctText ? `Found: "${greetingText.textContent}"` : '')
                );

                resolve(hasGreeting && correctText);
            }, 100);
        });
    },

    /**
     * Test 6: Verify AnimationManager exists with 3 animations
     */
    testAnimationManagerExists() {
        const exists = window.AnimationManager !== undefined;
        const hasConfetti = exists && typeof window.AnimationManager.playConfetti === 'function';
        const hasPartyPopper = exists && typeof window.AnimationManager.playPartyPopper === 'function';
        const hasGlowingBurst = exists && typeof window.AnimationManager.playGlowingBurst === 'function';
        
        const allAnimations = hasConfetti && hasPartyPopper && hasGlowingBurst;
        
        TestRunner.log(
            'AnimationManager exists with 3 animation methods',
            exists && allAnimations,
            !exists ? 'AnimationManager not found' : 
            (!allAnimations ? 'Missing animation methods' : '')
        );
        return exists && allAnimations;
    },

    /**
     * Test 7: Verify animations can be cleared
     */
    testAnimationClear() {
        const exists = window.AnimationManager !== undefined;
        const hasClear = exists && typeof window.AnimationManager.clearAnimations === 'function';
        
        TestRunner.log(
            'Animation clear functionality exists',
            exists && hasClear,
            !exists ? 'AnimationManager not found' : 
            (!hasClear ? 'clearAnimations method not found' : '')
        );
        return exists && hasClear;
    },

    /**
     * Test 8: Verify random animation selection works
     */
    testRandomAnimationSelection() {
        if (!window.AnimationManager) {
            TestRunner.log('Random animation selection', false, 'AnimationManager not found');
            return false;
        }

        // Run multiple times to check randomness
        const animationsCalled = new Set();
        
        for (let i = 0; i < 30; i++) {
            // Mock to track which animation is called
            window.AnimationManager.clearAnimations();
            window.AnimationManager.playRandomAnimation();
            const state = window.AnimationManager.getState();
            if (state.currentAnimation) {
                animationsCalled.add(state.currentAnimation);
            }
        }

        const hasRandomness = animationsCalled.size > 1;
        
        TestRunner.log(
            'Random animation selection works',
            hasRandomness,
            !hasRandomness ? `Only found: ${Array.from(animationsCalled).join(', ')}` : ''
        );

        // Cleanup
        window.AnimationManager.clearAnimations();
        
        return hasRandomness;
    },

    /**
     * Test 9: Verify animation containers exist
     */
    testAnimationContainersExist() {
        const confetti = document.getElementById('confettiContainer');
        const partyPopper = document.getElementById('partyPopperContainer');
        const glowingBurst = document.getElementById('glowingBurstContainer');

        const allExist = confetti !== null && partyPopper !== null && glowingBurst !== null;
        
        TestRunner.log(
            'All 3 animation containers exist',
            allExist,
            !allExist ? 'Missing animation containers' : ''
        );
        return allExist;
    },

    /**
     * Test 10: Verify UI is centered
     */
    testUICentered() {
        const container = document.querySelector('.container');
        const card = document.querySelector('.card');
        
        if (!container || !card) {
            TestRunner.log('UI is centered', false, 'Container or card not found');
            return false;
        }

        const containerRect = container.getBoundingClientRect();
        const windowWidth = window.innerWidth;
        const windowHeight = window.innerHeight;
        
        // Check if container is roughly centered (within 100px tolerance)
        const horizontallyCentered = Math.abs((containerRect.left + containerRect.right) / 2 - windowWidth / 2) < 100;
        const verticallyCentered = Math.abs((containerRect.top + containerRect.bottom) / 2 - windowHeight / 2) < 150;
        
        const isCentered = horizontallyCentered && verticallyCentered;
        
        TestRunner.log(
            'UI is centered',
            isCentered,
            !isCentered ? 'UI not properly centered' : ''
        );
        return isCentered;
    },

    /**
     * Test 11: Verify confetti animation creates particles
     */
    async testConfettiCreatesParticles() {
        if (!window.AnimationManager) {
            TestRunner.log('Confetti creates particles', false, 'AnimationManager not found');
            return false;
        }

        window.AnimationManager.clearAnimations();
        window.AnimationManager.playConfetti();

        return new Promise(resolve => {
            setTimeout(() => {
                const container = document.getElementById('confettiContainer');
                const particles = container ? container.querySelectorAll('.confetti-piece') : [];
                const hasParticles = particles.length > 0;
                
                TestRunner.log(
                    'Confetti animation creates particles',
                    hasParticles,
                    !hasParticles ? 'No confetti particles created' : `Created ${particles.length} particles`
                );

                window.AnimationManager.clearAnimations();
                resolve(hasParticles);
            }, 200);
        });
    },

    /**
     * Test 12: Verify party popper animation creates particles
     */
    async testPartyPopperCreatesParticles() {
        if (!window.AnimationManager) {
            TestRunner.log('Party popper creates particles', false, 'AnimationManager not found');
            return false;
        }

        window.AnimationManager.clearAnimations();
        window.AnimationManager.playPartyPopper();

        return new Promise(resolve => {
            setTimeout(() => {
                const container = document.getElementById('partyPopperContainer');
                const particles = container ? container.querySelectorAll('.party-particle') : [];
                const hasParticles = particles.length > 0;
                
                TestRunner.log(
                    'Party popper animation creates particles',
                    hasParticles,
                    !hasParticles ? 'No party particles created' : `Created ${particles.length} particles`
                );

                window.AnimationManager.clearAnimations();
                resolve(hasParticles);
            }, 200);
        });
    },

    /**
     * Test 13: Verify glowing burst animation creates particles
     */
    async testGlowingBurstCreatesParticles() {
        if (!window.AnimationManager) {
            TestRunner.log('Glowing burst creates particles', false, 'AnimationManager not found');
            return false;
        }

        window.AnimationManager.clearAnimations();
        window.AnimationManager.playGlowingBurst();

        return new Promise(resolve => {
            setTimeout(() => {
                const container = document.getElementById('glowingBurstContainer');
                const particles = container ? container.querySelectorAll('.glow-particle') : [];
                const hasParticles = particles.length > 0;
                
                TestRunner.log(
                    'Glowing burst animation creates particles',
                    hasParticles,
                    !hasParticles ? 'No glow particles created' : `Created ${particles.length} particles`
                );

                window.AnimationManager.clearAnimations();
                resolve(hasParticles);
            }, 200);
        });
    },

    /**
     * Test 14: Verify animations clear properly
     */
    async testAnimationsClearProperly() {
        if (!window.AnimationManager) {
            TestRunner.log('Animations clear properly', false, 'AnimationManager not found');
            return false;
        }

        // Start an animation
        window.AnimationManager.playConfetti();

        return new Promise(resolve => {
            setTimeout(() => {
                // Clear it
                window.AnimationManager.clearAnimations();

                setTimeout(() => {
                    const confetti = document.getElementById('confettiContainer');
                    const partyPopper = document.getElementById('partyPopperContainer');
                    const glowingBurst = document.getElementById('glowingBurstContainer');

                    const confettiEmpty = confetti && confetti.children.length === 0;
                    const partyPopperEmpty = partyPopper && partyPopper.children.length === 0;
                    const glowingBurstEmpty = glowingBurst && glowingBurst.children.length === 0;

                    const allCleared = confettiEmpty && partyPopperEmpty && glowingBurstEmpty;

                    TestRunner.log(
                        'Animations clear properly before next one',
                        allCleared,
                        !allCleared ? 'Animation containers not properly cleared' : ''
                    );

                    resolve(allCleared);
                }, 100);
            }, 200);
        });
    },

    /**
     * Test 15: Verify empty name shows error message
     */
    testEmptyNameValidation() {
        const input = document.getElementById('nameInput');
        const button = document.getElementById('greetBtn');
        const display = document.getElementById('greetingDisplay');

        if (!input || !button || !display) {
            TestRunner.log('Empty name validation', false, 'Required elements not found');
            return false;
        }

        // Clear input and click
        input.value = '';
        button.click();

        return new Promise(resolve => {
            setTimeout(() => {
                const greetingText = display.querySelector('.greeting-text');
                const showsError = greetingText !== null && 
                                  greetingText.textContent.includes('Please enter your name');
                
                TestRunner.log(
                    'Empty name shows validation message',
                    showsError,
                    !showsError ? 'Validation message not shown for empty input' : ''
                );

                resolve(showsError);
            }, 100);
        });
    }
};

/**
 * Run all tests
 */
async function runAllTests() {
    console.log('\n========================================');
    console.log('STARTING GREETING APP TESTS');
    console.log('========================================\n');

    TestRunner.reset();

    // Synchronous tests
    Tests.testLabelExists();
    Tests.testInputExists();
    Tests.testButtonExists();
    Tests.testGreetingDisplayExists();
    Tests.testAnimationManagerExists();
    Tests.testAnimationClear();
    Tests.testRandomAnimationSelection();
    Tests.testAnimationContainersExist();
    Tests.testUICentered();

    // Asynchronous tests
    await Tests.testGreetingFunctionality();
    await Tests.testConfettiCreatesParticles();
    await Tests.testPartyPopperCreatesParticles();
    await Tests.testGlowingBurstCreatesParticles();
    await Tests.testAnimationsClearProperly();
    await Tests.testEmptyNameValidation();

    // Show summary
    TestRunner.showSummary();

    return {
        total: TestRunner.totalTests,
        passed: TestRunner.passedTests,
        failed: TestRunner.failedTests,
        results: TestRunner.results
    };
}

// Make runAllTests available globally
window.runAllTests = runAllTests;
window.TestRunner = TestRunner;
window.Tests = Tests;

console.log('Test suite loaded. Run tests by calling: runAllTests()');
