// --- 0. LOADER LOGIC ---
        let progress = 0;
        const progressText = document.getElementById("progress");
        const loader = document.getElementById("loader");

        const interval = setInterval(() => {
            progress++;
            progressText.textContent = progress + "%";

            if (progress >= 100) {
                clearInterval(interval);
                setTimeout(() => {
                    loader.classList.add("hide");
                }, 300);
            }
        }, 50); // 100 * 50ms = 5s



        // --- LOGIN LOGIC ---
        const state = { emailValid: false, passValid: false };
        const correctEmail = "hussainkadir245@gmail.com"; // Set your email
        const correctPass = "hussitosoo2566";          // Set your password

        const loginBtn = document.getElementById('loginBtn');
        const emailInput = document.getElementById('email');
        const passInput = document.getElementById('password');
        const loginScreen = document.getElementById('login-screen');
        const portfolio = document.getElementById('main-portfolio');

        const validate = () => {
            state.emailValid = emailInput.value === correctEmail;
            state.passValid = passInput.value === correctPass;
            
            document.getElementById('email-dot').style.background = emailInput.value.length > 0 ? (state.emailValid ? '#4dff88' : '#ff4d4d') : '#222';
            document.getElementById('pass-dot').style.background = passInput.value.length > 0 ? (state.passValid ? '#4dff88' : '#ff4d4d') : '#222';

            if (state.emailValid && state.passValid) {
                loginBtn.style.background = '#4dff88';
                loginBtn.innerHTML = "PROCEED";
            } else {
                loginBtn.style.background = '#0077ff';
                loginBtn.innerHTML = "AUTHORIZE";
            }
        };

        const handleMove = () => {
            if (!(state.emailValid && state.passValid)) {
                const x = (Math.random() - 0.5) * 200;
                const y = (Math.random() - 0.5) * 100;
                loginBtn.style.transform = `translate(${x}px, ${y}px)`;
                document.getElementById('card').classList.add('angry-mode');
                setTimeout(() => document.getElementById('card').classList.remove('angry-mode'), 500);
            }
        };

        emailInput.addEventListener('input', validate);
        passInput.addEventListener('input', validate);
        loginBtn.addEventListener('mouseover', handleMove);

        loginBtn.addEventListener('click', () => {
            if (state.emailValid && state.passValid) {
                // Grant Access
                loginScreen.style.transition = "opacity 0.8s ease, transform 0.8s ease";
                loginScreen.style.opacity = "0";
                loginScreen.style.transform = "scale(1.1)";
                
                setTimeout(() => {
                    loginScreen.style.display = "none";
                    portfolio.style.display = "block";
                    // Trigger your portfolio's original scripts
                    initPortfolio();
                }, 800);
            }
        });

        // Background Particles (Your original canvas code)
        const canvas = document.getElementById('canvas-login');
        const ctx = canvas.getContext('2d');
        let particles = [];
        const initCanvas = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
        class Particle {
            constructor() { this.x = Math.random() * canvas.width; this.y = Math.random() * canvas.height; this.size = Math.random() * 2; this.speedX = (Math.random() - 0.5) * 0.5; this.speedY = (Math.random() - 0.5) * 0.5; }
            update() { this.x += this.speedX; this.y += this.speedY; if (this.x > canvas.width || this.x < 0) this.speedX *= -1; if (this.y > canvas.height || this.y < 0) this.speedY *= -1; }
            draw() { ctx.fillStyle = 'rgba(0, 119, 255, 0.3)'; ctx.beginPath(); ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2); ctx.fill(); }
        }
        for (let i = 0; i < 80; i++) particles.push(new Particle());
        function animate() { ctx.clearRect(0, 0, canvas.width, canvas.height); particles.forEach(p => { p.update(); p.draw(); }); requestAnimationFrame(animate); }
        initCanvas(); animate();

        // --- PORTFOLIO SCRIPTS (Your original index.html JS) ---
        function initPortfolio() {
            // Loader logic
            const loader = document.getElementById('loader');
            setTimeout(() => loader.classList.add('loader-hidden'), 2000);

            // Typing Animation
            const typingSpan = document.getElementById('typing-text');
            const roles = ["I craft visually appealing, responsive websites.", "Turning simple ideas into elegant designs."];
            let rIdx = 0, cIdx = 0, deleting = false;
            function type() {
                const full = roles[rIdx];
                typingSpan.textContent = deleting ? full.substr(0, cIdx--) : full.substr(0, cIdx++);
                if(!deleting && cIdx > full.length) { deleting = true; setTimeout(type, 2000); }
                else if(deleting && cIdx < 0) { deleting = false; rIdx = (rIdx+1)%roles.length; setTimeout(type, 500); }
                else setTimeout(type, deleting ? 50 : 100);
            }
            type();
        }


        // --- 4. NAVIGATION & DROPDOWN LOGIC ---
        const menuBtn = document.getElementById('menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        const resumeBtn = document.getElementById('resumeBtn');
        const resumeDropdown = document.getElementById('resumeDropdown');

        // Mobile Menu Toggle
        menuBtn.addEventListener("click", () => {
            mobileMenu.classList.toggle("hidden");
        });

        document.querySelectorAll("#mobile-menu a").forEach(link => {
            link.addEventListener("click", () => {
                mobileMenu.classList.add("hidden");
            });
        });

        // Resume Dropdown Toggle
        resumeBtn.onclick = (e) => {
            e.stopPropagation();
            resumeDropdown.classList.toggle('hidden');
        };

        // Close everything when clicking outside
        // Close mobile menu when a link is clicked
        document.querySelectorAll('#mobile-menu a').forEach(link => {
            link.onclick = () => mobileMenu.classList.add('hidden');
        });




        document.addEventListener('DOMContentLoaded', () => {
            // 1. TYPING ANIMATION
            const typingSpan = document.getElementById('typing-text');
            const roles = ["I craft visually appealing, responsive websites using only HTML and CSS.",
                "My goal is to turn simple ideas into elegant digital designs."];
            typingSpan.style.color = '#8b949e';
            let roleIdx = 0, charIdx = 0, isDeleting = false;

            function typeEffect() {
                const currentRole = roles[roleIdx];
                typingSpan.textContent = isDeleting
                    ? currentRole.substring(0, charIdx--)
                    : currentRole.substring(0, charIdx++);

                let speed = isDeleting ? 50 : 150;
                if (!isDeleting && charIdx === currentRole.length + 1) {
                    speed = 2000; isDeleting = true;
                } else if (isDeleting && charIdx === 0) {
                    isDeleting = false; roleIdx = (roleIdx + 1) % roles.length;
                }
                setTimeout(typeEffect, speed);
            }
            if (typingSpan) typeEffect();

            // 2. CUSTOM TRAILING CURSOR
            const dot = document.createElement('div');
            const outline = document.createElement('div');
            dot.className = 'cursor-dot'; outline.className = 'cursor-outline';
            document.body.append(dot, outline);

            window.addEventListener('mousemove', (e) => {
                const { clientX, clientY } = e;
                dot.style.transform = `translate(${clientX}px, ${clientY}px)`;
                outline.animate({ transform: `translate(${clientX}px, ${clientY}px)` }, { duration: 500, fill: "forwards" });
            });



            // 4. NAVIGATION & DROPDOWN LOGIC (FIXED)

        });



        // 3. SCROLL REVEAL (Intersection Observer)
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) entry.target.classList.add('active');
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('section, .bg-[#161b22]').forEach(el => {
            el.classList.add('reveal');
            observer.observe(el);
        });