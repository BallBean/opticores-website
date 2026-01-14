document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initScrollAnimations();
    initCounterAnimations();
    initSmoothScroll();
    initNavbarScroll();
    initI18n();
    initCustomCursor();
    initTiltCards();
    initMagneticButtons();
    initRevealAnimations();
    initTextScramble();
    initHamburgerMenu();
});
function initHamburgerMenu() {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    if (!hamburger || !navLinks) return;
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
}
const translations = {
    en: {
        nav: {
            features: "Features",
            howItWorks: "How It Works",
            performance: "Performance",
            download: "Download"
        },
        hero: {
            badge: "🎮 Optimized for Gaming",
            title1: "Unleash Your PC's",
            title2: "Full Potential",
            subtitle: "OptiCores is the ultimate Windows optimization tool. Boost gaming performance, clean junk files, manage system resources, and keep your PC running at peak performance.",
            downloadBtn: "Download Free",
            exploreBtn: "Explore Features",
            stat1: "Games Optimized",
            stat2: "Optimization Tools",
            stat3num: "Real-time",
            stat3: "Monitoring"
        },
        features: {
            badge: "Features",
            title1: "Everything You Need for",
            title2: "Peak Performance",
            subtitle: "Powerful tools designed to optimize every aspect of your Windows PC",
            f1: { title: "Game Mode", desc: "Automatically detects games and applies optimizations for maximum FPS. Stops background services, sets high priority, and enables 1ms timer resolution." },
            f2: { title: "Real-time Monitor", desc: "Monitor CPU, RAM, GPU, and disk usage in real-time. Per-core CPU stats, GPU VRAM, temperature monitoring, and detailed process information." },
            f3: { title: "Priority Balancer", desc: "Dynamically manages process priorities based on CPU load. Automatically lowers background process priority to keep your system responsive." },
            f4: { title: "Junk Cleaner", desc: "Clean temporary files, browser caches, Windows prefetch, and more. Free up gigabytes of disk space with one click." },
            f5: { title: "Memory Optimizer", desc: "Intelligent memory management that trims working sets and clears standby lists. Detect memory leaks and keep RAM available." },
            f6: { title: "Network Optimizer", desc: "Apply network tweaks for lower latency gaming. Optimize TCP settings, disable Nagle's algorithm, and more." },
            f7: { title: "CPU Benchmark", desc: "Real benchmarks using compression, cryptography, prime sieves, and matrix operations. Compare your PC's performance." },
            f8: { title: "Windows Tweaks", desc: "Disable Xbox Game Bar, sticky keys, fullscreen optimizations, and more. Apply gaming-friendly Windows registry tweaks." }
        },
        howItWorks: {
            badge: "Simple Process",
            title1: "How",
            title2: "Works",
            subtitle: "Get your PC optimized in three simple steps",
            step1: { title: "Download & Install", desc: "Download OptiCores and run the installer. No complicated setup required." },
            step2: { title: "Enable Features", desc: "Turn on Game Mode, Memory Optimizer, or any features you need from the dashboard." },
            step3: { title: "Enjoy Performance", desc: "OptiCores works in the background, automatically optimizing your system." }
        },
        stats: {
            badge: "Performance",
            title1: "Real",
            title2: "Results",
            subtitle: "These are results from our testing",
            fps: "FPS Improvement",
            space: "Space Freed",
            boot: "Faster Boot",
            ram: "RAM Optimized"
        },
        download: {
            title1: "Ready to",
            title2: "Optimize",
            title3: "Your PC?",
            desc: "Download OptiCores now and experience the difference. Free, no ads, no bloatware.",
            btn: "Coming Soon",
            sysReq: "System Requirements",
            req1: "Windows 10 / 11 (64-bit)",
            req2: "4 GB RAM minimum",
            req3: "50 MB disk space",
            req4: "Administrator privileges"
        },
        comparison: {
            badge: "Why OptiCores?",
            title: "Compare With",
            subtitle: "See why OptiCores is different from other optimization tools",
            feature: "Feature",
            opticores: "OptiCores",
            others: "Others",
            free: "Free to Use",
            noAds: "No Ads",
            monitor: "Real-time Monitor",
            gameDetect: "Game Detection",
            benchmark: "CPU Benchmark",
            safe: "Safe & Reversible"
        },
        shortcuts: {
            badge: "Quick Access",
            title: "Keyboard",
            subtitle: "Control OptiCores without touching your mouse",
            s1: "Toggle Game Mode on/off",
            s2: "Optimize Memory instantly",
            s3: "Show FPS Overlay",
            s4: "Refresh system stats",
            s5: "Run CPU Benchmark",
            s6: "Minimize to system tray"
        },
        tips: {
            badge: "Pro Tips",
            title: "Get the",
            title2: "Most",
            title3: "Out of It",
            t1title: "Run as Admin",
            t1desc: "Some features need admin rights to work properly. Right-click and \"Run as administrator\".",
            t2title: "Add to Startup",
            t2desc: "Enable \"Start with Windows\" in settings so Game Mode is always ready when you play.",
            t3title: "Use Game Profiles",
            t3desc: "Save different settings for each game. Some games need different optimizations.",
            t4title: "Clean Weekly",
            t4desc: "Run the Junk Cleaner once a week to keep your PC fast and free up space."
        },
        demo: {
            badge: "Preview",
            title1: "Watch",
            title2: "Demo",
            subtitle: "See OptiCores in action",
            caption: "OptiCores demonstration video"
        },
        footer: {
            tagline: "Your PC optimization companion",
            copyright: "© 2026 OptiCores. All rights reserved."
        }
    },
    th: {
        nav: {
            features: "ฟีเจอร์",
            howItWorks: "วิธีใช้งาน",
            performance: "ประสิทธิภาพ",
            download: "ดาวน์โหลด"
        },
        hero: {
            badge: "🎮 ปรับแต่งสำหรับเกมแล้ว",
            title1: "ปลดปล่อยศักยภาพ",
            title2: "เต็มพลังของ PC !!",
            subtitle: "OptiCores คือเครื่องมือเพิ่มประสิทธิภาพ Windows ที่สุดยอดดดด เพื่อเพิ่ม FPS ในเกม ล้างไฟล์ขยะ จัดการทรัพยากรระบบ และรักษาประสิทธิภาพสูงสุดของ PC",
            downloadBtn: "ดาวน์โหลดฟรี",
            exploreBtn: "สำรวจฟีเจอร์",
            stat1: "เกมที่รองรับ",
            stat2: "เครื่องมือปรับแต่ง",
            stat3num: "เรียลไทม์",
            stat3: "การมอนิเตอร์"
        },
        features: {
            badge: "ฟีเจอร์",
            title1: "ทุกสิ่งที่คุณต้องการเพื่อ",
            title2: "ประสิทธิภาพสูงสุด",
            subtitle: "เครื่องมือที่ทรงพลังออกแบบมาเพื่อปรับแต่งทุกด้านของ Windows PC ของคุณ",
            f1: { title: "โหมดเกม", desc: "ตรวจจับเกมอัตโนมัติและปรับแต่งเพื่อ FPS สูงสุด หยุดบริการพื้นหลัง ตั้งค่าความสำคัญสูง และเปิดความละเอียดตัวจับเวลา 1ms" },
            f2: { title: "มอนิเตอร์เรียลไทม์", desc: "ตรวจสอบ CPU, RAM, GPU และการใช้ดิสก์แบบเรียลไทม์ สถิติ CPU ต่อคอร์, GPU VRAM, การตรวจสอบอุณหภูมิ และข้อมูลโปรเซสโดยละเอียด" },
            f3: { title: "ตัวปรับสมดุล Priority", desc: "จัดการลำดับความสำคัญของโปรเซสแบบไดนามิกตามโหลด CPU ลดลำดับความสำคัญของโปรเซสพื้นหลังโดยอัตโนมัติเพื่อให้ระบบตอบสนองได้ดี" },
            f4: { title: "ตัวล้างไฟล์ขยะ", desc: "ล้างไฟล์ชั่วคราว แคชเบราว์เซอร์ Windows prefetch และอื่นๆ ปลดปล่อยพื้นที่ดิสก์หลาย GB ด้วยคลิกเดียว" },
            f5: { title: "ตัวปรับแต่งหน่วยความจำ", desc: "การจัดการหน่วยความจำอัจฉริยะที่ตัด working sets และล้าง standby lists ตรวจจับ memory leaks และรักษา RAM ให้พร้อมใช้งาน" },
            f6: { title: "ตัวปรับแต่งเครือข่าย", desc: "ใช้การปรับแต่งเครือข่ายเพื่อลด latency ในเกม ปรับแต่งการตั้งค่า TCP ปิด Nagle's algorithm และอื่นๆ" },
            f7: { title: "ทดสอบประสิทธิภาพ CPU", desc: "การทดสอบจริงโดยใช้การบีบอัด, การเข้ารหัส, prime sieves และการคูณเมทริกซ์ เปรียบเทียบประสิทธิภาพของ PC" },
            f8: { title: "ปรับแต่ง Windows", desc: "ปิด Xbox Game Bar, sticky keys, fullscreen optimizations และอื่นๆ ใช้การปรับแต่ง registry ที่เหมาะกับเกม" }
        },
        howItWorks: {
            badge: "ขั้นตอนง่ายๆ",
            title1: "วิธีที่",
            title2: "ทำงาน",
            subtitle: "ปรับแต่ง PC ของคุณใน 3 ขั้นตอนง่ายๆ",
            step1: { title: "ดาวน์โหลด & ติดตั้ง", desc: "ดาวน์โหลด OptiCores และเปิดตัวติดตั้ง ไม่ต้องตั้งค่าซับซ้อน" },
            step2: { title: "เปิดใช้ฟีเจอร์", desc: "เปิดโหมดเกม, Memory Optimizer หรือฟีเจอร์ใดๆ ที่คุณต้องการจากแดชบอร์ด" },
            step3: { title: "เพลิดเพลินกับประสิทธิภาพ", desc: "OptiCores ทำงานเบื้องหลัง ปรับแต่งระบบของคุณโดยอัตโนมัติ" }
        },
        stats: {
            badge: "ประสิทธิภาพ",
            title1: "ผลลัพธ์",
            title2: "จริง",
            subtitle: "นี่คือผลลัพธ์จากการทดสอบของเรา",
            fps: "FPS เพิ่มขึ้น",
            space: "พื้นที่ว่างที่ได้",
            boot: "บูตเร็วขึ้น",
            ram: "RAM ที่ปรับแต่ง"
        },
        download: {
            title1: "พร้อมที่จะ",
            title2: "ปรับแต่ง",
            title3: "PC ของคุณ?",
            desc: "ดาวน์โหลด OptiCores ตอนนี้และสัมผัสความแตกต่าง ฟรี ไม่มีโฆษณา ไม่มี bloatware",
            btn: "เร็วๆ นี้",
            sysReq: "ความต้องการของระบบ",
            req1: "Windows 10 / 11 (64-bit)",
            req2: "RAM ขั้นต่ำ 4 GB",
            req3: "พื้นที่ดิสก์ 50 MB",
            req4: "สิทธิ์ผู้ดูแลระบบ"
        },
        comparison: {
            badge: "ทำไมต้อง OptiCores?",
            title: "เปรียบเทียบกับ",
            subtitle: "ดูว่าทำไม OptiCores ถึงแตกต่างจากเครื่องมืออื่น",
            feature: "ฟีเจอร์",
            opticores: "OptiCores",
            others: "ตัวอื่น",
            free: "ใช้ฟรี",
            noAds: "ไม่มีโฆษณา",
            monitor: "มอนิเตอร์เรียลไทม์",
            gameDetect: "ตรวจจับเกม",
            benchmark: "ทดสอบ CPU",
            safe: "ปลอดภัย ยกเลิกได้"
        },
        shortcuts: {
            badge: "ทางลัด",
            title: "ปุ่มลัด",
            subtitle: "ควบคุม OptiCores โดยไม่ต้องใช้เมาส์",
            s1: "เปิด/ปิด Game Mode",
            s2: "ปรับแต่ง Memory ทันที",
            s3: "แสดง FPS Overlay",
            s4: "รีเฟรชข้อมูลระบบ",
            s5: "ทดสอบ CPU",
            s6: "ย่อเก็บที่ถาดระบบ"
        },
        tips: {
            badge: "เคล็ดลับ",
            title: "ใช้งานให้เกิด",
            title2: "ผลประโยชน์",
            title3: "สูงสุด",
            t1title: "รันเป็น Admin",
            t1desc: "บางฟีเจอร์ต้องการสิทธิ์ admin คลิกขวาแล้วเลือก \"Run as administrator\"",
            t2title: "เปิดตอน Startup",
            t2desc: "เปิด \"Start with Windows\" ในการตั้งค่าเพื่อให้ Game Mode พร้อมใช้ตลอด",
            t3title: "ใช้ Game Profiles",
            t3desc: "บันทึกการตั้งค่าต่างกันสำหรับแต่ละเกม เกมบางเกมต้องการการปรับแต่งต่างกัน",
            t4title: "ล้างทุกสัปดาห์",
            t4desc: "ใช้ Junk Cleaner สัปดาห์ละครั้งเพื่อให้ PC เร็วและมีพื้นที่ว่าง"
        },
        demo: {
            badge: "ตัวอย่าง",
            title1: "ดู",
            title2: "เดโม",
            subtitle: "ดู OptiCores ทำงานจริง",
            caption: "วิดีโอสาธิต OptiCores"
        },
        footer: {
            tagline: "เพื่อนคู่ใจเพิ่มประสิทธิภาพ PC",
            copyright: "© 2026 OptiCores. สงวนลิขสิทธิ์"
        }
    }
};
let currentLang = 'en';
function initI18n() {
    const savedLang = localStorage.getItem('opticores-lang');
    if (savedLang && translations[savedLang]) {
        currentLang = savedLang;
    }
    applyTranslations(currentLang);
    updateLangButton(currentLang);
    const langSwitch = document.getElementById('langSwitch');
    if (langSwitch) {
        langSwitch.addEventListener('click', () => {
            currentLang = currentLang === 'en' ? 'th' : 'en';
            localStorage.setItem('opticores-lang', currentLang);
            applyTranslations(currentLang);
            updateLangButton(currentLang);
        });
    }
}
function applyTranslations(lang) {
    const t = translations[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        const value = getNestedValue(t, key);
        if (value !== undefined && value !== null) {
            el.textContent = value;
            if (value === '') {
                el.style.display = 'none';
            } else {
                el.style.display = '';
            }
        }
    });
    if (lang === 'th') {
        document.body.classList.add('lang-th');
    } else {
        document.body.classList.remove('lang-th');
    }
}
function getNestedValue(obj, path) {
    return path.split('.').reduce((current, key) => current && current[key], obj);
}
function updateLangButton(lang) {
    const langSwitch = document.getElementById('langSwitch');
    if (!langSwitch) return;
    const flag = langSwitch.querySelector('.lang-flag');
    const code = langSwitch.querySelector('.lang-code');
    if (lang === 'en') {
        flag.textContent = '🇺🇸';
        code.textContent = 'EN';
    } else {
        flag.textContent = '🇹🇭';
        code.textContent = 'ไทย';
    }
}
function initParticles() {
    const container = document.getElementById('particles');
    const particleCount = 30;
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (10 + Math.random() * 10) + 's';
        particle.style.width = (2 + Math.random() * 4) + 'px';
        particle.style.height = particle.style.width;
        container.appendChild(particle);
    }
}
function initScrollAnimations() {
    const elements = document.querySelectorAll('[data-aos]');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.dataset.aosDelay || 0;
                setTimeout(() => {
                    entry.target.classList.add('aos-animate');
                }, delay);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    elements.forEach(el => observer.observe(el));
}
function initCounterAnimations() {
    const counters = document.querySelectorAll('.stat-value[data-target]');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    counters.forEach(counter => observer.observe(counter));
}
function animateCounter(element) {
    const target = parseInt(element.dataset.target);
    const duration = 2000;
    const start = 0;
    const startTime = performance.now();
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(start + (target - start) * easeOut);
        element.textContent = current;
        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            element.textContent = target;
        }
    }
    requestAnimationFrame(update);
}
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(13, 17, 23, 0.95)';
        } else {
            navbar.style.background = 'rgba(13, 17, 23, 0.8)';
        }
    });
}
function initDashboardAnimation() {
    const metricFills = document.querySelectorAll('.metric-fill');
    setInterval(() => {
        metricFills.forEach(fill => {
            const currentWidth = parseFloat(fill.style.width) || 50;
            const variation = (Math.random() - 0.5) * 10;
            const newWidth = Math.max(20, Math.min(85, currentWidth + variation));
            fill.style.width = newWidth + '%';
            const valueEl = fill.closest('.metric-card')?.querySelector('.metric-value');
            if (valueEl) {
                valueEl.textContent = Math.round(newWidth) + '%';
            }
        });
    }, 2000);
}
setTimeout(initDashboardAnimation, 1000);
function initCustomCursor() {
    const cursor = document.getElementById('customCursor');
    const dot = document.getElementById('cursorDot');
    if (!cursor || !dot) return;
    cursor.style.opacity = '0';
    dot.style.opacity = '0';
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    let hasMovedMouse = false;
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        if (!hasMovedMouse) {
            hasMovedMouse = true;
            cursor.style.opacity = '1';
            dot.style.opacity = '1';
            cursorX = mouseX;
            cursorY = mouseY;
        }
        dot.style.left = mouseX - 4 + 'px';
        dot.style.top = mouseY - 4 + 'px';
    });
    function animate() {
        cursorX += (mouseX - cursorX) * 0.15;
        cursorY += (mouseY - cursorY) * 0.15;
        cursor.style.left = cursorX - 10 + 'px';
        cursor.style.top = cursorY - 10 + 'px';
        requestAnimationFrame(animate);
    }
    animate();
    const interactives = document.querySelectorAll('a, button, .feature-card, .stat-card, .btn');
    interactives.forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hovering'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hovering'));
    });
}
function initTiltCards() {
    const cards = document.querySelectorAll('.feature-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
        });
    });
}
function initMagneticButtons() {
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translate(0, 0)';
        });
    });
}
function initRevealAnimations() {
    const sections = document.querySelectorAll('.section-container');
    sections.forEach(section => {
        section.classList.add('reveal-blur');
    });
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, { threshold: 0.1 });
    sections.forEach(section => observer.observe(section));
}
function initTextScramble() {
    const chars = '!<>-_\\/[]{}—=+*^?#________';
    class TextScramble {
        constructor(el) {
            this.el = el;
            this.chars = chars;
            this.update = this.update.bind(this);
        }
        setText(newText) {
            const oldText = this.el.innerText;
            const length = Math.max(oldText.length, newText.length);
            const promise = new Promise((resolve) => this.resolve = resolve);
            this.queue = [];
            for (let i = 0; i < length; i++) {
                const from = oldText[i] || '';
                const to = newText[i] || '';
                const start = Math.floor(Math.random() * 40);
                const end = start + Math.floor(Math.random() * 40);
                this.queue.push({ from, to, start, end });
            }
            cancelAnimationFrame(this.frameRequest);
            this.frame = 0;
            this.update();
            return promise;
        }
        update() {
            let output = '';
            let complete = 0;
            for (let i = 0, n = this.queue.length; i < n; i++) {
                let { from, to, start, end, char } = this.queue[i];
                if (this.frame >= end) {
                    complete++;
                    output += to;
                } else if (this.frame >= start) {
                    if (!char || Math.random() < 0.28) {
                        char = this.chars[Math.floor(Math.random() * this.chars.length)];
                        this.queue[i].char = char;
                    }
                    output += `<span class="scramble-char">${char}</span>`;
                } else {
                    output += from;
                }
            }
            this.el.innerHTML = output;
            if (complete === this.queue.length) {
                this.resolve();
            } else {
                this.frameRequest = requestAnimationFrame(this.update);
                this.frame++;
            }
        }
    }
    const logo = document.querySelector('.logo-text');
    if (logo) {
        const originalText = logo.innerText;
        const fx = new TextScramble(logo);
        logo.addEventListener('mouseenter', () => {
            fx.setText(originalText);
        });
    }
}
document.addEventListener('mousemove', (e) => {
    const shapes = document.querySelectorAll('.shape');
    const blobs = document.querySelectorAll('.gradient-blob');
    const x = (e.clientX - window.innerWidth / 2) / 50;
    const y = (e.clientY - window.innerHeight / 2) / 50;
    shapes.forEach((shape, i) => {
        const speed = (i + 1) * 0.5;
        shape.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
    });
    blobs.forEach((blob, i) => {
        const speed = (i + 1) * 0.3;
        blob.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
    });
});