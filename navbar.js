(function() {
    // 1. Create and inject styles for the navbar with dropdowns and auto-hiding bottom navigation
    const styles = `
        :root {
            --nav-bg: rgba(15, 23, 42, 0.7);
            --nav-border: rgba(255, 255, 255, 0.08);
            --nav-text: #e2e8f0;
            --nav-hover: #3b82f6;
            --nav-font: 'Outfit', 'Sarabun', 'Inter', sans-serif;
            --drop-bg: rgba(30, 41, 59, 0.95);
        }

        #shared-navbar {
            width: 100%;
            height: 40px;
            background: var(--nav-bg);
            border-bottom: 1px solid var(--nav-border);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            position: fixed;
            top: 0;
            left: 0;
            z-index: 99999;
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 0 1.5rem;
            font-family: var(--nav-font);
            box-sizing: border-box;
            color: var(--nav-text);
            transition: all 0.3s ease;
        }

        #shared-navbar a {
            color: var(--nav-text);
            text-decoration: none;
            font-size: 0.85rem;
            font-weight: 500;
            display: flex;
            align-items: center;
            gap: 0.5rem;
            transition: color 0.2s ease;
        }

        #shared-navbar a:hover {
            color: var(--nav-hover);
        }

        .nav-left {
            display: flex;
            align-items: center;
        }

        .nav-center {
            display: flex;
            gap: 1rem;
            align-items: center;
        }

        /* Dropdown styling */
        .nav-dropdown {
            position: relative;
            display: inline-block;
        }

        .nav-dropbtn {
            background: transparent;
            color: var(--nav-text);
            border: none;
            padding: 4px 10px;
            font-size: 0.85rem;
            font-weight: 500;
            font-family: var(--nav-font);
            cursor: pointer;
            border-radius: 6px;
            display: flex;
            align-items: center;
            gap: 0.35rem;
            transition: all 0.2s ease;
        }

        .nav-dropdown:hover .nav-dropbtn {
            color: var(--nav-hover);
            background: rgba(255, 255, 255, 0.03);
        }

        .nav-dropdown.active .nav-dropbtn {
            color: #3b82f6;
            background: rgba(59, 130, 246, 0.1);
            font-weight: 600;
        }

        .nav-dropdown-content {
            display: none;
            position: absolute;
            background: var(--drop-bg);
            border: 1px solid var(--nav-border);
            border-radius: 10px;
            box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.5);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            min-width: 180px;
            z-index: 100000;
            top: 100%;
            left: 0;
            padding: 6px;
            margin-top: 6px;
            transform: translateY(10px);
            transition: all 0.2s ease;
        }

        .nav-dropdown:hover .nav-dropdown-content {
            display: block;
            transform: translateY(0);
        }

        .nav-dropdown-content a {
            padding: 8px 12px !important;
            border-radius: 6px;
            font-size: 0.82rem !important;
            display: block !important;
            white-space: nowrap;
        }

        .nav-dropdown-content a:hover {
            background: rgba(59, 130, 246, 0.15);
            color: #60a5fa !important;
        }

        .nav-dropdown-content a.active {
            color: #60a5fa !important;
            font-weight: 600;
            background: rgba(59, 130, 246, 0.1);
        }

        .nav-right {
            display: flex;
            align-items: center;
            font-size: 0.8rem;
            opacity: 0.8;
        }

        .arrow {
            font-size: 0.6rem;
            opacity: 0.7;
            transition: transform 0.2s ease;
        }

        .nav-dropdown:hover .arrow {
            transform: rotate(180deg);
        }

        /* Adjust page layouts to accommodate the navbar */
        body {
            padding-top: 40px !important;
        }

        #slides {
            height: calc(100vh - 40px) !important;
        }

        .vp {
            height: calc(100vh - 40px) !important;
        }

        /* Auto-hide transition for bottom slide nav */
        #nav {
            transition: opacity 0.4s cubic-bezier(0.16, 1, 0.3, 1), transform 0.4s cubic-bezier(0.16, 1, 0.3, 1) !important;
        }

        #nav.nav-idle {
            opacity: 0.05 !important; /* Virtually transparent to prevent overlapping content */
        }

        #nav:hover {
            opacity: 1 !important;
        }

        @media (max-width: 768px) {
            .nav-center {
                display: none;
            }
        }
    `;

    const styleEl = document.createElement('style');
    styleEl.innerHTML = styles;
    document.head.appendChild(styleEl);

    // 2. Determine active page and category status
    const currentPath = window.location.pathname;
    const isIndex = currentPath.endsWith('index.html') || currentPath.endsWith('/') || !currentPath.includes('.html');
    const isACE = currentPath.includes('ACE_Interview_Presentation.html');
    const isAEON = currentPath.includes('slide_content.html');
    const isSolar = currentPath.includes('Solar_Farm_Model_Review_Presentation.html');

    const isIntroActive = isACE || isAEON;
    const isTestActive = isSolar;

    // 3. Create navbar HTML container
    const navbar = document.createElement('div');
    navbar.id = 'shared-navbar';

    // Labels for translation mapping
    const translations = {
        th: {
            back: '← กลับหน้าแรก',
            catIntro: 'แนะนำตัว',
            catTest: 'การทดสอบ',
            ace: 'ACE Interview',
            aeon: 'AEON Interview',
            solar: 'Solar Farm Review',
            brand: '🌐 ปิติพัฒน์ พอร์ตโฟลิโอ',
            portal: 'พอร์ตโฟลิโอพอร์ทัล'
        },
        en: {
            back: '← Back to Portal',
            catIntro: 'Introduction',
            catTest: 'Testing',
            ace: 'ACE Interview',
            aeon: 'AEON Interview',
            solar: 'Solar Farm Review',
            brand: '🌐 Pitipat Portfolio',
            portal: 'Portfolio Portal'
        }
    };

    // Dynamically update the labels inside navbar
    function updateNavbarLanguage(lang) {
        const trans = translations[lang];
        
        // Brand/Back button
        const navLeft = navbar.querySelector('.nav-left');
        if (navLeft) {
            navLeft.innerHTML = isIndex 
                ? `<span style="font-weight:600;font-size:0.92rem;">${trans.brand}</span>`
                : `<a href="index.html">${trans.back}</a>`;
        }

        // Dropdown Buttons Text
        const btnIntroText = navbar.querySelector('#nav-btn-intro');
        if (btnIntroText) {
            btnIntroText.innerHTML = `${trans.catIntro} <span class="arrow">▼</span>`;
        }

        const btnTestText = navbar.querySelector('#nav-btn-test');
        if (btnTestText) {
            btnTestText.innerHTML = `${trans.catTest} <span class="arrow">▼</span>`;
        }

        // Dropdown Links Text
        const linkAce = navbar.querySelector('#nav-link-ace');
        if (linkAce) linkAce.textContent = trans.ace;
        
        const linkAeon = navbar.querySelector('#nav-link-aeon');
        if (linkAeon) linkAeon.textContent = trans.aeon;

        const linkSolar = navbar.querySelector('#nav-link-solar');
        if (linkSolar) linkSolar.textContent = trans.solar;

        // Right side info
        const navRight = navbar.querySelector('.nav-right span');
        if (navRight) {
            navRight.textContent = trans.portal;
        }
    }

    navbar.innerHTML = `
        <div class="nav-left"></div>
        <div class="nav-center">
            <!-- Category 1 Dropdown: Introduction -->
            <div class="nav-dropdown ${isIntroActive ? 'active' : ''}">
                <button id="nav-btn-intro" class="nav-dropbtn"></button>
                <div class="nav-dropdown-content">
                    <a href="ACE_Interview_Presentation.html" id="nav-link-ace" class="${isACE ? 'active' : ''}"></a>
                    <a href="slide_content.html" id="nav-link-aeon" class="${isAEON ? 'active' : ''}"></a>
                </div>
            </div>

            <!-- Category 2 Dropdown: Testing -->
            <div class="nav-dropdown ${isTestActive ? 'active' : ''}">
                <button id="nav-btn-test" class="nav-dropbtn"></button>
                <div class="nav-dropdown-content">
                    <a href="Solar_Farm_Model_Review_Presentation.html" id="nav-link-solar" class="${isSolar ? 'active' : ''}"></a>
                </div>
            </div>
        </div>
        <div class="nav-right">
            <span></span>
        </div>
    `;

    // Adjust body padding and layout
    if (!isIndex) {
        const adjustmentStyles = `
            body {
                padding-top: 40px !important;
            }
            #slides {
                height: calc(100vh - 40px) !important;
                margin-top: 0px !important;
            }
            .vp {
                height: calc(100vh - 40px) !important;
            }
        `;
        const adjEl = document.createElement('style');
        adjEl.innerHTML = adjustmentStyles;
        document.head.appendChild(adjEl);
    }

    // 4. Injected on DOM load
    if (document.body) {
        document.body.prepend(navbar);
    } else {
        document.addEventListener('DOMContentLoaded', () => {
            document.body.prepend(navbar);
        });
    }

    // 5. Setup Language Observer/Poller
    let lastLang = null;
    function checkLanguage() {
        let currentLang = 'th'; // Default to TH
        
        if (isIndex) {
            currentLang = document.documentElement.lang === 'en' ? 'en' : 'th';
        } else if (isSolar) {
            currentLang = document.body.classList.contains('en') ? 'en' : 'th';
        } else if (isACE) {
            currentLang = document.body.classList.contains('th-mode') ? 'th' : 'en';
        }
        
        if (currentLang !== lastLang) {
            lastLang = currentLang;
            updateNavbarLanguage(currentLang);
        }
    }

    // Poll to detect language changes seamlessly across page instances
    setInterval(checkLanguage, 250);
    checkLanguage();

    // 6. Setup Inactivity Autohide for Slide Controller (#nav)
    if (!isIndex) {
        // Wait for element to load in DOM
        const setupBottomNavObserver = () => {
            const bottomNav = document.getElementById('nav');
            if (bottomNav) {
                let idleTimer;
                
                const resetIdleTimer = () => {
                    bottomNav.classList.remove('nav-idle');
                    clearTimeout(idleTimer);
                    idleTimer = setTimeout(() => {
                        // Only auto-hide if mouse is not hovering the navigation bar
                        if (!bottomNav.matches(':hover')) {
                            bottomNav.classList.add('nav-idle');
                        }
                    }, 2000); // Hide after 2 seconds of inactivity
                };

                // Track active user events
                window.addEventListener('mousemove', resetIdleTimer);
                window.addEventListener('keydown', resetIdleTimer);
                window.addEventListener('touchstart', resetIdleTimer);
                
                // Keep visible on mouse enter, resume timer on leave
                bottomNav.addEventListener('mouseenter', () => {
                    bottomNav.classList.remove('nav-idle');
                    clearTimeout(idleTimer);
                });
                bottomNav.addEventListener('mouseleave', resetIdleTimer);

                resetIdleTimer();
            }
        };

        if (document.readyState === 'complete') {
            setupBottomNavObserver();
        } else {
            window.addEventListener('load', setupBottomNavObserver);
        }
    }
})();
