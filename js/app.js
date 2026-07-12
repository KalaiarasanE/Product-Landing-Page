/* ==========================================================================
   App Controller - Spectra RGB Keyboard Landing Page
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    app.init();
});

const app = {
    activeRgbMode: 'neon-wave',
    activeKeycapTheme: 'cyberpunk',
    activeSwitchType: 'linear',
    checkoutQuantity: 1,
    basePrice: 9999, // In Indian Rupees (₹)

    init() {
        this.initToast();
        this.initRgbSelector();
        this.initKeycapSelector();
        this.initSwitchSelector();
        this.initKeyboardLayoutInteractions();
        this.initSpecsAccordion();
        this.initCheckoutHandler();
        
        // Initial setup
        this.applyKeycapTheme(this.activeKeycapTheme);
        this.applyRgbMode(this.activeRgbMode);
    },

    /* Toast Notification Utility */
    initToast() {
        let container = document.querySelector('.toast-container');
        if (!container) {
            container = document.createElement('div');
            container.className = 'toast-container';
            document.body.appendChild(container);
        }
        this.toastContainer = container;
    },

    showToast(message, type = 'success', duration = 3000) {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        
        let icon = 'fa-check-circle';
        if (type === 'info') icon = 'fa-info-circle';
        if (type === 'warning') icon = 'fa-exclamation-triangle';

        toast.innerHTML = `
            <div style="display:flex; align-items:center; gap:12px;">
                <i class="fas ${icon}" style="color:var(--rgb-primary);"></i>
                <span style="font-weight:600; font-size:0.9rem;">${message}</span>
            </div>
            <button class="toast-close" style="color:var(--text-secondary); margin-left:14px;"><i class="fas fa-times"></i></button>
        `;

        this.toastContainer.appendChild(toast);

        toast.querySelector('.toast-close').addEventListener('click', () => {
            toast.remove();
        });

        setTimeout(() => {
            toast.style.animation = 'toastIn 0.3s reverse forwards';
            toast.addEventListener('animationend', () => toast.remove());
        }, duration);
    },

    /* Interactive Web Audio API Click Synthesizer */
    playSwitchSound(switchType = this.activeSwitchType) {
        try {
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            const audioCtx = new AudioContextClass();
            
            const osc = audioCtx.createOscillator();
            const gainNode = audioCtx.createGain();
            const filter = audioCtx.createBiquadFilter();

            osc.connect(filter);
            filter.connect(gainNode);
            gainNode.connect(audioCtx.destination);

            const now = audioCtx.currentTime;

            if (switchType === 'linear') {
                // Linear Red: Soft, smooth, deep thump click
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(140, now);
                osc.frequency.exponentialRampToValueAtTime(70, now + 0.05);

                filter.type = 'lowpass';
                filter.frequency.setValueAtTime(250, now);

                gainNode.gain.setValueAtTime(0.18, now);
                gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.06);

                osc.start(now);
                osc.stop(now + 0.07);
            } 
            else if (switchType === 'tactile') {
                // Tactile Brown: Smooth double click (actuation bump + bottom out)
                // 1. Initial bump click
                osc.type = 'sine';
                osc.frequency.setValueAtTime(260, now);
                osc.frequency.exponentialRampToValueAtTime(110, now + 0.02);

                filter.type = 'bandpass';
                filter.frequency.setValueAtTime(350, now);

                gainNode.gain.setValueAtTime(0.08, now);
                gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.02);

                // 2. Second bottoming out click
                const osc2 = audioCtx.createOscillator();
                const gain2 = audioCtx.createGain();
                const filter2 = audioCtx.createBiquadFilter();
                
                osc2.connect(filter2);
                filter2.connect(gain2);
                gain2.connect(audioCtx.destination);

                osc2.type = 'triangle';
                osc2.frequency.setValueAtTime(160, now + 0.015);
                osc2.frequency.exponentialRampToValueAtTime(80, now + 0.06);

                filter2.type = 'lowpass';
                filter2.frequency.setValueAtTime(300, now + 0.015);

                gain2.gain.setValueAtTime(0.14, now + 0.015);
                gain2.gain.exponentialRampToValueAtTime(0.01, now + 0.07);

                osc.start(now);
                osc.stop(now + 0.025);
                osc2.start(now + 0.015);
                osc2.stop(now + 0.075);
            } 
            else if (switchType === 'clicky') {
                // Clicky Blue: High pitch crisp metallic leaf click + solid bottom out
                // 1. Sharp high-frequency transient click
                osc.type = 'sine';
                osc.frequency.setValueAtTime(1400, now);
                osc.frequency.exponentialRampToValueAtTime(800, now + 0.008);

                filter.type = 'highpass';
                filter.frequency.setValueAtTime(900, now);

                gainNode.gain.setValueAtTime(0.3, now);
                gainNode.gain.exponentialRampToValueAtTime(0.005, now + 0.01);

                // 2. Bottom out
                const osc2 = audioCtx.createOscillator();
                const gain2 = audioCtx.createGain();
                const filter2 = audioCtx.createBiquadFilter();
                
                osc2.connect(filter2);
                filter2.connect(gain2);
                gain2.connect(audioCtx.destination);

                osc2.type = 'triangle';
                osc2.frequency.setValueAtTime(200, now + 0.004);
                osc2.frequency.exponentialRampToValueAtTime(90, now + 0.05);

                filter2.type = 'lowpass';
                filter2.frequency.setValueAtTime(400, now + 0.004);

                gain2.gain.setValueAtTime(0.12, now + 0.004);
                gain2.gain.exponentialRampToValueAtTime(0.01, now + 0.05);

                osc.start(now);
                osc.stop(now + 0.015);
                osc2.start(now + 0.004);
                osc2.stop(now + 0.055);
            }
        } catch (e) {
            console.error("Audio Context is blocked or not supported on this browser.", e);
        }
    },

    /* RGB Mode Swapper */
    initRgbSelector() {
        const cards = document.querySelectorAll('.rgb-mode-card');
        cards.forEach(card => {
            card.addEventListener('click', () => {
                cards.forEach(c => c.classList.remove('active'));
                card.classList.add('active');
                
                const mode = card.getAttribute('data-mode');
                this.applyRgbMode(mode);
            });
        });
    },

    applyRgbMode(mode) {
        this.activeRgbMode = mode;
        const chassis = document.querySelector('.keyboard-chassis');
        const heroGlow = document.querySelector('.hero-glow');
        if (!chassis) return;

        // Remove active mode classes
        chassis.className = 'keyboard-chassis';

        if (mode === 'neon-wave') {
            chassis.classList.add('neon-wave');
            document.documentElement.style.setProperty('--rgb-primary', '#818cf8'); // Indigo
            document.documentElement.style.setProperty('--rgb-secondary', '#06b6d4'); // Cyan
            document.documentElement.style.setProperty('--rgb-glow-opacity', '0.15');
            this.showToast('RGB Mode set to: Flowing Neon Wave', 'info');
        } 
        else if (mode === 'breathing-amber') {
            chassis.classList.add('breathing-amber');
            document.documentElement.style.setProperty('--rgb-primary', '#f59e0b'); // Amber
            document.documentElement.style.setProperty('--rgb-secondary', '#d97706'); 
            document.documentElement.style.setProperty('--rgb-glow-opacity', '0.25');
            this.showToast('RGB Mode set to: Breathing Amber', 'info');
        } 
        else if (mode === 'static-ice') {
            document.documentElement.style.setProperty('--rgb-primary', '#38bdf8'); // Sky
            document.documentElement.style.setProperty('--rgb-secondary', '#f8fafc'); 
            document.documentElement.style.setProperty('--rgb-glow-opacity', '0.2');
            this.showToast('RGB Mode set to: Frozen Static Ice', 'info');
        } 
        else if (mode === 'matrix-green') {
            chassis.classList.add('matrix-green');
            document.documentElement.style.setProperty('--rgb-primary', '#10b981'); // Emerald
            document.documentElement.style.setProperty('--rgb-secondary', '#047857');
            document.documentElement.style.setProperty('--rgb-glow-opacity', '0.3');
            this.showToast('RGB Mode set to: Matrix Digital Green', 'info');
        }

        // Trigger layout visualizer glow updates
        const rootStyles = getComputedStyle(document.documentElement);
        const rgbPrimaryVal = rootStyles.getPropertyValue('--rgb-primary');
        if (heroGlow) {
            heroGlow.style.background = `radial-gradient(circle, var(--rgb-glow) 0%, rgba(7,8,13,0) 70%)`;
        }
    },

    /* Keycap Variant customizer */
    initKeycapSelector() {
        const btns = document.querySelectorAll('.keycap-theme-btn');
        btns.forEach(btn => {
            btn.addEventListener('click', () => {
                btns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                const theme = btn.getAttribute('data-theme');
                this.applyKeycapTheme(theme);
            });
        });
    },

    applyKeycapTheme(theme) {
        this.activeKeycapTheme = theme;
        const keycaps = document.querySelectorAll('.key-cap');

        keycaps.forEach(key => {
            // Reset styles
            key.style.backgroundColor = '';
            key.style.color = '';
            key.style.borderColor = '';

            const keyVal = key.textContent.trim();

            if (theme === 'cyberpunk') {
                // Cyberpunk: Alternating Purple / Cyan colors
                key.style.color = '#fff';
                if (['ESC', 'ENTER', 'SHIFT', 'SPACE', 'CTRL'].includes(keyVal)) {
                    key.style.backgroundColor = '#ec4899'; // Hot pink
                    key.style.borderBottomColor = '#9d174d';
                } else if (key.classList.contains('key-spacebar')) {
                    key.style.backgroundColor = '#1e1b4b'; // Deep violet
                    key.style.borderBottomColor = '#0f0b29';
                } else {
                    key.style.backgroundColor = '#164e63'; // Dark Cyan
                    key.style.borderBottomColor = '#083344';
                }
            } 
            else if (theme === 'classic') {
                // Chalk Classic: Clean white and light grey keycaps, red ESC/Enter
                if (['ESC', 'ENTER'].includes(keyVal)) {
                    key.style.backgroundColor = '#ef4444'; // Bright Red
                    key.style.borderBottomColor = '#991b1b';
                    key.style.color = '#fff';
                } else if (['SHIFT', 'CTRL', 'WIN', 'ALT', 'TAB', 'CAPS', 'BACKSPACE'].includes(keyVal)) {
                    key.style.backgroundColor = '#94a3b8'; // Grey modifier
                    key.style.borderBottomColor = '#475569';
                    key.style.color = '#0f172a';
                } else {
                    key.style.backgroundColor = '#f1f5f9'; // Chalk White alpha
                    key.style.borderBottomColor = '#cbd5e1';
                    key.style.color = '#0f172a';
                }
            } 
            else if (theme === 'carbon') {
                // Carbon Orange: Charcoal alphas, light grey modifiers, safety orange accents
                if (['ESC', 'ENTER', 'SPACE'].includes(keyVal) || key.classList.contains('key-spacebar')) {
                    key.style.backgroundColor = '#f97316'; // Vibrant Orange
                    key.style.borderBottomColor = '#c2410c';
                    key.style.color = '#fff';
                } else if (['SHIFT', 'CTRL', 'WIN', 'ALT', 'TAB', 'CAPS', 'BACKSPACE'].includes(keyVal)) {
                    key.style.backgroundColor = '#475569'; // Mid Grey modifiers
                    key.style.borderBottomColor = '#1e293b';
                    key.style.color = '#f8fafc';
                } else {
                    key.style.backgroundColor = '#1e293b'; // Charcoal alphas
                    key.style.borderBottomColor = '#0f172a';
                    key.style.color = '#f8fafc';
                }
            }
        });

        this.showToast(`Applied Keycap Theme: ${theme.toUpperCase()}`, 'success');
    },

    /* Keyboard Interactive Typings */
    initKeyboardLayoutInteractions() {
        const keycaps = document.querySelectorAll('.key-cap');
        keycaps.forEach(key => {
            key.addEventListener('mousedown', () => {
                key.classList.add('pressed');
                this.playSwitchSound();
            });

            key.addEventListener('mouseup', () => {
                key.classList.remove('pressed');
            });

            key.addEventListener('mouseleave', () => {
                key.classList.remove('pressed');
            });
        });

        // Attach global window typing inputs to visual keyboard
        window.addEventListener('keydown', (e) => {
            // Find key caps that match
            const keyVal = e.key.toUpperCase();
            keycaps.forEach(key => {
                const text = key.textContent.trim().toUpperCase();
                if (text === keyVal || 
                    (keyVal === ' ' && text === 'SPACE') ||
                    (keyVal === 'CONTROL' && text === 'CTRL') ||
                    (keyVal === 'META' && text === 'WIN') ||
                    (keyVal === 'ESCAPE' && text === 'ESC') ||
                    (keyVal === 'BACKSPACE' && text === 'BACKSPACE')
                ) {
                    key.classList.add('pressed');
                    this.playSwitchSound();
                }
            });
        });

        window.addEventListener('keyup', (e) => {
            const keyVal = e.key.toUpperCase();
            keycaps.forEach(key => {
                const text = key.textContent.trim().toUpperCase();
                if (text === keyVal || 
                    (keyVal === ' ' && text === 'SPACE') ||
                    (keyVal === 'CONTROL' && text === 'CTRL') ||
                    (keyVal === 'META' && text === 'WIN') ||
                    (keyVal === 'ESCAPE' && text === 'ESC') ||
                    (keyVal === 'BACKSPACE' && text === 'BACKSPACE')
                ) {
                    key.classList.remove('pressed');
                }
            });
        });
    },

    /* Switch selection and testing */
    initSwitchSelector() {
        const cards = document.querySelectorAll('.switch-card');
        const testBtn = document.getElementById('testSwitchSoundBtn');

        cards.forEach(card => {
            card.addEventListener('click', () => {
                cards.forEach(c => c.classList.remove('active'));
                card.classList.add('active');
                
                const type = card.getAttribute('data-switch');
                this.activeSwitchType = type;
                
                // Play sample
                this.playSwitchSound(type);
                this.showToast(`Selected Mechanical Switch: ${type.toUpperCase()}`, 'info');
            });
        });

        if (testBtn) {
            testBtn.addEventListener('click', () => {
                this.playSwitchSound();
            });
        }
    },

    /* Specs Accordion toggler */
    initSpecsAccordion() {
        const items = document.querySelectorAll('.accordion-item');
        items.forEach(item => {
            const trigger = item.querySelector('.accordion-trigger');
            if (trigger) {
                trigger.addEventListener('click', () => {
                    const isActive = item.classList.contains('active');
                    items.forEach(i => i.classList.remove('active'));
                    if (!isActive) {
                        item.classList.add('active');
                    }
                });
            }
        });
    },

    /* Checkout Manager */
    initCheckoutHandler() {
        const qtyValue = document.getElementById('checkoutQtyValue');
        const decBtn = document.getElementById('checkoutQtyDec');
        const incBtn = document.getElementById('checkoutQtyInc');
        const priceDisplay = document.getElementById('checkoutTotalPrice');
        const orderForm = document.getElementById('orderSubmissionForm');

        if (!qtyValue || !decBtn || !incBtn || !priceDisplay) return;

        const updateCheckoutPrice = () => {
            qtyValue.textContent = this.checkoutQuantity;
            const totalPrice = this.basePrice * this.checkoutQuantity;
            priceDisplay.textContent = `₹${totalPrice.toLocaleString('en-IN')}`;
        };

        decBtn.addEventListener('click', () => {
            if (this.checkoutQuantity > 1) {
                this.checkoutQuantity--;
                updateCheckoutPrice();
            }
        });

        incBtn.addEventListener('click', () => {
            this.checkoutQuantity++;
            updateCheckoutPrice();
        });

        if (orderForm) {
            orderForm.addEventListener('submit', (e) => {
                e.preventDefault();
                
                const name = document.getElementById('buyerName').value.trim();
                const phone = document.getElementById('buyerPhone').value.trim();
                const address = document.getElementById('buyerAddress').value.trim();

                if (!name || !phone || !address) {
                    this.showToast('Please fill in all checkout fields.', 'warning');
                    return;
                }

                // Place order simulation
                const submitBtn = orderForm.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerHTML;
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing Order...';

                setTimeout(() => {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalText;
                    orderForm.reset();
                    
                    this.checkoutQuantity = 1;
                    updateCheckoutPrice();

                    this.showToast(`Order Placed! Thank you ${name}. Your keyboard is shipping shortly.`, 'success', 5000);
                }, 2000);
            });
        }
    }
};
