// ============================================
// INNSIKT PAGE - INTERACTIVE DEMOS
// ============================================

document.addEventListener('DOMContentLoaded', function() {

    // ============================================
    // SECTION 1: BLINK TEST (50ms)
    // ============================================
    const blinkTestBtn = document.getElementById('blinkTestBtn');
    const blinkGood = document.getElementById('blinkGood');
    const blinkBad = document.getElementById('blinkBad');
    const blinkResult = document.getElementById('blinkResult');

    if (blinkTestBtn && blinkGood && blinkBad) {
        blinkTestBtn.addEventListener('click', function() {
            // Disable button during animation
            blinkTestBtn.disabled = true;
            blinkTestBtn.style.opacity = '0.6';

            // Flash both mockups for 50ms
            blinkGood.classList.add('flash');
            blinkBad.classList.add('flash');

            // Show mockups for 50ms
            setTimeout(() => {
                blinkGood.classList.remove('flash');
                blinkBad.classList.remove('flash');
            }, 50);

            // Hide again after 50ms
            setTimeout(() => {
                blinkGood.classList.add('flash');
                blinkBad.classList.add('flash');
            }, 100);

            // Show permanently after delay
            setTimeout(() => {
                blinkGood.classList.remove('flash');
                blinkBad.classList.remove('flash');

                // Show result
                if (blinkResult) {
                    blinkResult.classList.add('visible');
                }

                // Re-enable button
                blinkTestBtn.disabled = false;
                blinkTestBtn.style.opacity = '1';
                blinkTestBtn.innerHTML = `
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M23 4v6h-6"/>
                        <path d="M1 20v-6h6"/>
                        <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>
                    </svg>
                    Test igjen
                `;
            }, 800);
        });
    }

    // ============================================
    // SECTION 2: COLOR PSYCHOLOGY
    // ============================================
    const colorPreview = document.getElementById('colorPreview');
    const paletteBtns = document.querySelectorAll('.palette-btn');
    const colorMockup = document.querySelector('.color-mockup');

    if (colorMockup && paletteBtns.length > 0) {
        paletteBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                // Remove active class from all buttons
                paletteBtns.forEach(b => b.classList.remove('active'));

                // Add active class to clicked button
                this.classList.add('active');

                // Get palette name
                const palette = this.dataset.palette;

                // Update mockup data attribute
                colorMockup.setAttribute('data-palette', palette);
            });
        });

        // Set initial palette
        colorMockup.setAttribute('data-palette', 'trust');
    }

    // ============================================
    // SECTION 5: WHITESPACE SLIDER
    // ============================================
    const whitespaceSlider = document.getElementById('whitespaceSlider');
    const whitespacePreview = document.getElementById('whitespacePreview');
    const whitespaceMockup = document.querySelector('.whitespace-mockup');
    const readabilityFill = document.getElementById('readabilityFill');
    const readabilityValue = document.getElementById('readabilityValue');

    if (whitespaceSlider && whitespaceMockup) {
        function updateWhitespace(value) {
            // Map slider value (0-100) to padding (16px - 64px)
            const padding = 16 + (value / 100) * 48;
            const gap = 8 + (value / 100) * 24;
            const lineHeight = 1.4 + (value / 100) * 0.4;

            whitespaceMockup.style.setProperty('--ws-padding', `${padding}px`);
            whitespaceMockup.style.setProperty('--ws-gap', `${gap}px`);
            whitespaceMockup.style.setProperty('--ws-line-height', lineHeight);

            // Update readability indicator
            let readability, fillWidth, fillColor;

            if (value < 25) {
                readability = 'Dårlig';
                fillWidth = 20 + value;
                fillColor = '#EF4444';
            } else if (value < 40) {
                readability = 'OK';
                fillWidth = 40 + (value - 25);
                fillColor = '#F59E0B';
            } else if (value < 70) {
                readability = 'God';
                fillWidth = 60 + (value - 40) * 0.5;
                fillColor = '#22C55E';
            } else if (value < 85) {
                readability = 'Utmerket';
                fillWidth = 85;
                fillColor = '#22C55E';
            } else {
                readability = 'For mye';
                fillWidth = 70 - (value - 85);
                fillColor = '#F59E0B';
            }

            if (readabilityFill) {
                readabilityFill.style.width = `${fillWidth}%`;
                readabilityFill.style.background = fillColor;
            }

            if (readabilityValue) {
                readabilityValue.textContent = readability;
                readabilityValue.style.color = fillColor;
            }
        }

        whitespaceSlider.addEventListener('input', function() {
            updateWhitespace(this.value);
        });

        // Initialize
        updateWhitespace(whitespaceSlider.value);
    }

    // ============================================
    // SECTION 7: MICRO-INTERACTIONS
    // ============================================

    // Loading button
    const loadingBtn = document.getElementById('loadingBtn');
    if (loadingBtn) {
        loadingBtn.addEventListener('click', function() {
            if (this.classList.contains('loading')) return;

            this.classList.add('loading');

            setTimeout(() => {
                this.classList.remove('loading');
            }, 2000);
        });
    }

    // Success button
    const successBtn = document.getElementById('successBtn');
    if (successBtn) {
        successBtn.addEventListener('click', function() {
            if (this.classList.contains('success')) {
                this.classList.remove('success');
                return;
            }

            this.classList.add('success');

            setTimeout(() => {
                this.classList.remove('success');
            }, 2000);
        });
    }

    // ============================================
    // SCROLL ANIMATIONS
    // ============================================
    const sections = document.querySelectorAll('.innsikt-section');

    if (sections.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        sections.forEach(section => {
            observer.observe(section);
        });
    }

    // ============================================
    // EYE TRACKING ANIMATION REPLAY
    // ============================================
    const eyetrackMockup = document.getElementById('eyetrackMockup');

    if (eyetrackMockup) {
        const fPattern = eyetrackMockup.querySelector('.f-pattern');

        const eyeObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && fPattern) {
                    // Reset and replay animation
                    fPattern.style.animation = 'none';
                    fPattern.offsetHeight; // Trigger reflow
                    fPattern.style.animation = 'drawPath 3s ease forwards';
                }
            });
        }, {
            threshold: 0.5
        });

        eyeObserver.observe(eyetrackMockup);
    }

    // ============================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

});
