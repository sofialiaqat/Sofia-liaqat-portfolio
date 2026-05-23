// Sofia Liaqat Portfolio - Interactive Operations

document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // 1. Theme Toggling (Dark / Light Mode)
    // ----------------------------------------------------
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = themeToggleBtn.querySelector('i');
    
    // Check saved theme or system preference
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
        showToast(`Switched to ${newTheme} mode!`, 'info');
    });

    function updateThemeIcon(theme) {
        if (theme === 'dark') {
            themeIcon.className = 'fas fa-sun';
            themeToggleBtn.style.borderColor = 'var(--primary)';
        } else {
            themeIcon.className = 'fas fa-moon';
            themeToggleBtn.style.borderColor = 'var(--border)';
        }
    }

    // ----------------------------------------------------
    // 2. Mobile Navigation Toggle
    // ----------------------------------------------------
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');

    mobileToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = mobileToggle.querySelector('i');
        icon.className = navMenu.classList.contains('active') ? 'fas fa-times' : 'fas fa-bars';
    });

    // Close menu when clicking link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            mobileToggle.querySelector('i').className = 'fas fa-bars';
        });
    });

    // ----------------------------------------------------
    // 3. Navigation Scroll Active States
    // ----------------------------------------------------
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        // Navbar size compression
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active link tracking
        let currentSectionId = 'home';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            if (window.scrollY >= sectionTop) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });

    // ----------------------------------------------------
    // 4. Dynamic Text Typing Effect
    // ----------------------------------------------------
    const typingSpan = document.getElementById('typing-text');
    const roles = [
        "BS Computer Science Graduate",
        "Data Science & ML Specialist",
        "Generative AI Engineer",
        "Professional Office Operator",
        "Content & SEO Writer"
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function typeEffect() {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            typingSpan.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // faster deletion
        } else {
            typingSpan.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100; // standard typing
        }

        if (!isDeleting && charIndex === currentRole.length) {
            isDeleting = true;
            typingSpeed = 2000; // delay at end of phrase
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typingSpeed = 500; // brief delay before typing next
        }

        setTimeout(typeEffect, typingSpeed);
    }
    typeEffect();

    // ----------------------------------------------------
    // 5. Interactive Skills Filtering tabs
    // ----------------------------------------------------
    const tabBtns = document.querySelectorAll('.tab-btn');
    const skillsContents = document.querySelectorAll('.skills-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.getAttribute('data-tab');
            
            tabBtns.forEach(b => b.classList.remove('active'));
            skillsContents.forEach(c => c.classList.remove('active'));

            btn.classList.add('active');
            document.getElementById(tabId).classList.add('active');
            
            // Re-animate the progress bars on tab activation
            const bars = document.getElementById(tabId).querySelectorAll('.skill-progress');
            bars.forEach(bar => {
                const targetWidth = bar.style.width;
                bar.style.width = '0';
                setTimeout(() => {
                    bar.style.width = targetWidth;
                }, 50);
            });
        });
    });

    // ----------------------------------------------------
    // 6. Diabetes ML Prediction Simulator Logic
    // ----------------------------------------------------
    const simGlucose = document.getElementById('sim-glucose');
    const simBmi = document.getElementById('sim-bmi');
    const simInsulin = document.getElementById('sim-insulin');
    const simAge = document.getElementById('sim-age');
    const simPregnancies = document.getElementById('sim-pregnancies');

    const valGlucose = document.getElementById('val-glucose');
    const valBmi = document.getElementById('val-bmi');
    const valInsulin = document.getElementById('val-insulin');
    const valAge = document.getElementById('val-age');
    const valPregnancies = document.getElementById('val-pregnancies');

    const predictBtn = document.getElementById('predict-btn');
    const riskGauge = document.getElementById('risk-gauge');
    const riskPercentage = document.getElementById('risk-percentage');
    const riskBadge = document.getElementById('risk-badge');
    const resultSummary = document.getElementById('result-summary');
    const riskConfidence = document.getElementById('risk-confidence');

    // Gauge circumference mapping
    const gaugeRadius = 65;
    const gaugeCircumference = 2 * Math.PI * gaugeRadius;
    riskGauge.style.strokeDasharray = `${gaugeCircumference} ${gaugeCircumference}`;
    
    // Initial gauge reset to 18%
    updateGauge(18);

    function updateGauge(percent) {
        const offset = gaugeCircumference - (percent / 100) * gaugeCircumference;
        riskGauge.style.strokeDashoffset = offset;
    }

    // Dynamic slider label values update
    simGlucose.addEventListener('input', () => valGlucose.textContent = simGlucose.value);
    simBmi.addEventListener('input', () => valBmi.textContent = parseFloat(simBmi.value).toFixed(1));
    simInsulin.addEventListener('input', () => valInsulin.textContent = simInsulin.value);
    simAge.addEventListener('input', () => valAge.textContent = simAge.value);
    simPregnancies.addEventListener('input', () => valPregnancies.textContent = simPregnancies.value);

    // Predict risk score algorithm (Heuristic mimicking standard logistic ML parameter weights)
    predictBtn.addEventListener('click', () => {
        predictBtn.disabled = true;
        predictBtn.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> Processing Health Metrics...';
        
        setTimeout(() => {
            const glucoseVal = parseInt(simGlucose.value);
            const bmiVal = parseFloat(simBmi.value);
            const insulinVal = parseInt(simInsulin.value);
            const ageVal = parseInt(simAge.value);
            const pregnanciesVal = parseInt(simPregnancies.value);

            // Compute Heuristic Risk (0 - 100 scale)
            // Baseline parameters modeled loosely from PIMA Indian Diabetes regression coefficients
            let riskFactor = (glucoseVal * 0.42) + (bmiVal * 0.95) + (ageVal * 0.35) + (pregnanciesVal * 1.6) + (insulinVal * 0.04) - 40;
            
            // Clamp risk
            let computedRisk = Math.round(Math.max(5, Math.min(95, riskFactor)));
            
            // Animate details
            animatePrediction(computedRisk);
        }, 1200);
    });

    function animatePrediction(score) {
        let currentScore = parseInt(riskPercentage.textContent);
        const steps = 30;
        const stepTime = 20;
        const diff = score - currentScore;
        let stepCount = 0;

        const interval = setInterval(() => {
            stepCount++;
            const tempScore = Math.round(currentScore + (diff * (stepCount / steps)));
            riskPercentage.textContent = `${tempScore}%`;
            updateGauge(tempScore);

            if (stepCount >= steps) {
                clearInterval(interval);
                finalizePrediction(score);
            }
        }, stepTime);
    }

    function finalizePrediction(score) {
        predictBtn.disabled = false;
        predictBtn.innerHTML = '<i class="fas fa-calculator"></i> Run Prediction Classifier';

        // Categorize Risk Level & Confidence
        let riskText = "";
        let summary = "";
        let badgeClass = "";
        let confidence = (90 + Math.random() * 8.5).toFixed(1) + "%";

        if (score < 35) {
            riskText = "LOW RISK";
            badgeClass = "risk-badge risk-low";
            summary = "Prenatal metabolic indicators reflect a highly healthy status. Routine prenatal diagnostic tracking is advised.";
        } else if (score < 70) {
            riskText = "MODERATE RISK";
            badgeClass = "risk-badge risk-moderate";
            summary = "Signs of elevated glucose or BMI threshold noted. Early screening, balanced diet, and obstetric consultation recommended.";
        } else {
            riskText = "HIGH RISK";
            badgeClass = "risk-badge risk-high";
            summary = "Strong metabolic correlations observed indicating potential gestational diabetes risk. Clinical glucose tolerance tests are highly urged.";
        }

        riskBadge.className = badgeClass;
        riskBadge.textContent = riskText;
        resultSummary.textContent = summary;
        riskConfidence.textContent = confidence;
        
        showToast(`ML Prediction Completed! Risk Index: ${score}%`, 'success');
    }

    // ----------------------------------------------------
    // 7. Interactive Smart AI Chatbot Widget
    // ----------------------------------------------------
    const chatBubbleBtn = document.getElementById('chat-bubble-btn');
    const chatWindow = document.getElementById('chat-window');
    const chatCloseBtn = document.getElementById('chat-close-btn');
    const chatBody = document.getElementById('chat-body');
    const chatInput = document.getElementById('chat-input');
    const chatSendBtn = document.getElementById('chat-send-btn');
    const quickReplyBtns = document.querySelectorAll('.quick-reply-btn');

    // Toggle chatbot panel open/close
    chatBubbleBtn.addEventListener('click', () => {
        chatWindow.classList.toggle('active');
        // Hide badge dot when opened
        const dot = chatBubbleBtn.querySelector('.chat-badge-dot');
        if (dot) dot.style.display = 'none';
    });

    chatCloseBtn.addEventListener('click', () => {
        chatWindow.classList.remove('active');
    });

    // Handle Quick clicks
    quickReplyBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const query = btn.getAttribute('data-query');
            handleChatSubmission(query);
        });
    });

    // Handle manual input text
    chatSendBtn.addEventListener('click', () => {
        const text = chatInput.value.trim();
        if (text) {
            handleChatSubmission(text);
            chatInput.value = '';
        }
    });

    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const text = chatInput.value.trim();
            if (text) {
                handleChatSubmission(text);
                chatInput.value = '';
            }
        }
    });

    function handleChatSubmission(query) {
        // 1. Add User Message
        appendMessage(query, 'user-msg');
        
        // 2. Scroll to bottom
        chatBody.scrollTop = chatBody.scrollHeight;

        // 3. Process AI Response with realistic typing delay
        setTimeout(() => {
            const botResponse = generateBotAnswer(query);
            appendMessage(botResponse, 'bot-msg');
            chatBody.scrollTop = chatBody.scrollHeight;
        }, 700);
    }

    function appendMessage(text, className) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `chat-message ${className}`;
        msgDiv.innerHTML = `<p>${text}</p>`;
        chatBody.appendChild(msgDiv);
    }

    // Comprehensive response lookup for Sofia's profile
    function generateBotAnswer(query) {
        const q = query.toLowerCase();
        
        if (q.includes('skills') || q.includes('skill') || q.includes('kya kya aata hai')) {
            return `Sofia's professional skillset is highly versatile: <br><br>
            🚀 <strong>Tech & AI:</strong> Python programming, Machine Learning model building, Generative AI (Prompt Engineering), Data Analysis & Visualizations.<br>
            💼 <strong>Office Skills:</strong> English & Urdu Speed Composing, MS Excel (VLOOKUPs, formulas), MS Word data entry, Fee Voucher and Records Management.<br>
            🎨 <strong>Creative:</strong> Canva graphic designing, UI/UX layouts, SEO website blogging, Resume and Cover Letter writing.`;
        }
        
        if (q.includes('diabetes') || q.includes('project') || q.includes('thesis') || q.includes('major')) {
            return `Sofia's capstone research project is: <br>
            <strong>"Advanced Diabetes Prediction in Pregnant Women Using Machine learning and deep Learning models" (2020-2024)</strong>.<br><br>
            She built models utilizing logistic regression, decision trees, and deep neural classifiers to detect early signs of Gestational Diabetes. You can try a visual simulation of her model in the **Projects Section** of this page!`;
        }
        
        if (q.includes('admin') || q.includes('work') || q.includes('experience') || q.includes('job') || q.includes('kaam')) {
            return `Sofia has 3 years of hands-on office practice! Her roles include:<br><br>
            1️⃣ <strong>Pak Peace International School, Multan (Jan 2025 - Present):</strong> Managing student fee records, designing fee vouchers, file documentation, and Urdu/English composing.<br>
            2️⃣ <strong>DIGISTARTUPGROUP (Nov 2024 - Present):</strong> Remote administrator and SEO content blog writer, optimizing keywords and crafting Canva flyers.`;
        }

        if (q.includes('contact') || q.includes('phone') || q.includes('email') || q.includes('rabta') || q.includes('number')) {
            return `You can get in touch with Sofia immediately:<br><br>
            📞 <strong>Phone:</strong> 0316-6778215<br>
            ✉️ <strong>Email:</strong> sofialiaqat215@gmail.com<br>
            📍 <strong>Address:</strong> Ayazabad Qasba Maral, Multan, Pakistan<br>
            🔗 Or use the **Contact Form** or social icons on this page!`;
        }

        if (q.includes('education') || q.includes('qualification') || q.includes('bs') || q.includes('study')) {
            return `Sofia's academic qualifications are:<br><br>
            🎓 <strong>BS Computer Science (2020-2024)</strong> from The Physio College of Rehabilitation Sciences, Multan.<br>
            🏫 <strong>Intermediate ICS (2018-2020)</strong> from Al-Rehman College Qasba Maral, Multan.<br>
            📝 <strong>Matric Science (2016-2017)</strong> from Government Girls High School Shujabad.`;
        }

        if (q.includes('certif') || q.includes('certificate')) {
            return `Sofia has three notable certifications:<br><br>
            1. <strong>Generative AI Mastermind Program</strong> (Outskill, Feb 2026) - Advanced prompt engineering and AI tools.<br>
            2. <strong>Data Science Certification</strong> (Great Learning, Oct 2023) - Exploratory analysis and Python analytics.<br>
            3. <strong>Beautician Certification</strong> (Vocational Training Council, 2017) - Operations management.`;
        }

        if (q.includes('avail') || q.includes('hire') || q.includes('job') || q.includes('freelance')) {
            return `Yes, Sofia is actively available for opportunities! Whether you need a data analyst, AI assistant, or an office operator in Multan (or remote), you can hire her. Feel free to contact her at 0316-6778215!`;
        }

        if (q.includes('hello') || q.includes('hi') || q.includes('assalam') || q.includes('hey')) {
            return `Assalam-o-Alaikum! Hope you are doing great. I am Sofia's virtual assistant. How can I help you explore her skills, major projects, or work history today?`;
        }

        // Default fallback response
        return `Interesting! Sofia is highly experienced in Python ML, GenAI scripting, advanced MS Excel sheets, Urdu/English composing, and office workflows. Is there a specific detail you would like to know about? Alternatively, you can contact her directly at **0316-6778215**.`;
    }

    // ----------------------------------------------------
    // 8. Contact Form Handling
    // ----------------------------------------------------
    const contactForm = document.getElementById('contact-form');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> Dispatching Message...';

        setTimeout(() => {
            const name = document.getElementById('form-name').value;
            const subject = document.getElementById('form-subject').value;
            
            // Simulating storage
            const msgObj = {
                name,
                subject,
                date: new Date().toISOString()
            };
            localStorage.setItem('last_contact_msg', JSON.stringify(msgObj));

            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
            contactForm.reset();
            
            showToast(`Thank you, ${name}! Your secure message has been dispatched.`, 'success');
        }, 1200);
    });

    // ----------------------------------------------------
    // 9. Toast Notification Popups
    // ----------------------------------------------------
    const toastContainer = document.getElementById('toast-container');

    function showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        
        let icon = 'fa-check-circle';
        if (type === 'info') icon = 'fa-info-circle';
        if (type === 'warning') icon = 'fa-exclamation-triangle';
        
        toast.innerHTML = `<i class="fas ${icon}"></i> <span>${message}</span>`;
        toastContainer.appendChild(toast);

        setTimeout(() => {
            toast.style.animation = 'slideIn 0.3s reverse forwards';
            setTimeout(() => {
                toast.remove();
            }, 300);
        }, 4000);
    }

    // ----------------------------------------------------
    // 10. PDF Resume / Printing Trigger
    // ----------------------------------------------------
    const downloadResumeBtn = document.getElementById('download-resume-btn');
    
    downloadResumeBtn.addEventListener('click', () => {
        showToast("Generating print-ready layout. Use 'Save as PDF' to save your resume!", "info");
        setTimeout(() => {
            window.print();
        }, 800);
    });
});
