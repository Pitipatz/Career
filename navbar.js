(function() {
    // 1. Create and inject styles for the navbar with dropdowns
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
            height: 48px;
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
            font-size: 0.88rem;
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
            padding: 6px 12px;
            font-size: 0.88rem;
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
            font-size: 0.85rem !important;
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
            font-size: 0.82rem;
            opacity: 0.8;
        }

        .arrow {
            font-size: 0.65rem;
            opacity: 0.7;
            transition: transform 0.2s ease;
        }

        .nav-dropdown:hover .arrow {
            transform: rotate(180deg);
        }

        /* Adjust page layouts to accommodate the navbar */
        body {
            padding-top: 48px !important;
        }

        #slides {
            height: calc(100vh - 48px) !important;
            margin-top: 48px !important;
        }

        .vp {
            height: calc(100vh - 48px) !important;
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

    // 3. Create navbar HTML
    const navbar = document.createElement('div');
    navbar.id = 'shared-navbar';

    // Check language context (default to TH if page is TH or if html lang is th)
    const isTh = document.documentElement.lang === 'th' || document.body.classList.contains('th') || !isIndex;

    const labels = {
        back: isTh ? '← กลับหน้าแรก' : '← Back to Portal',
        catIntro: isTh ? 'แนะนำตัว' : 'Introduction',
        catTest: isTh ? 'การทดสอบ' : 'Testing',
        ace: 'ACE Interview',
        aeon: 'AEON Interview',
        solar: 'Solar Farm Review'
    };

    navbar.innerHTML = `
        <div class="nav-left">
            ${isIndex ? '<span style="font-weight:600;font-size:0.95rem;">🌐 Pitipat Portfolio</span>' : `<a href="index.html">${labels.back}</a>`}
        </div>
        <div class="nav-center">
            <!-- Category 1 Dropdown: Introduction -->
            <div class="nav-dropdown ${isIntroActive ? 'active' : ''}">
                <button class="nav-dropbtn">${labels.catIntro} <span class="arrow">▼</span></button>
                <div class="nav-dropdown-content">
                    <a href="ACE_Interview_Presentation.html" class="${isACE ? 'active' : ''}">${labels.ace}</a>
                    <a href="slide_content.html" class="${isAEON ? 'active' : ''}">${labels.aeon}</a>
                </div>
            </div>

            <!-- Category 2 Dropdown: Testing -->
            <div class="nav-dropdown ${isTestActive ? 'active' : ''}">
                <button class="nav-dropbtn">${labels.catTest} <span class="arrow">▼</span></button>
                <div class="nav-dropdown-content">
                    <a href="Solar_Farm_Model_Review_Presentation.html" class="${isSolar ? 'active' : ''}">${labels.solar}</a>
                </div>
            </div>
        </div>
        <div class="nav-right">
            <span>Portfolio Portal</span>
        </div>
    `;

    // Adjust body padding and layout
    if (!isIndex) {
        const adjustmentStyles = `
            body {
                padding-top: 48px !important;
            }
            #slides {
                height: calc(100vh - 48px) !important;
                margin-top: 48px !important;
            }
            .vp {
                height: calc(100vh - 48px) !important;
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
})();
