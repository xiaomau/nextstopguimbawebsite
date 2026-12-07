// =========================================================================
// 1. ON-DEMAND HISTORY DATA LOADER (data/barangays.json WITH CACHE)
// =========================================================================
let cachedHistoryData = null;

async function getHistoryData() {
    if (cachedHistoryData) return cachedHistoryData;

    const response = await fetch('data/barangays.json?v=300', {
        headers: { 'Accept': 'application/json' }
    });

    if (!response.ok) {
        throw new Error(`Failed to load archive (HTTP ${response.status})`);
    }

    cachedHistoryData = await response.json();
    return cachedHistoryData;
}

// =========================================================================
// 2. GLOBAL ROUTING & SEARCHABLE BARANGAY ARCHIVE
// =========================================================================
window.openHistory = async function (type) {
    const displayWindow = document.getElementById('history-content-display');
    const target = document.getElementById('dynamic-content-target');
    if (!target) return;

    if (displayWindow) displayWindow.classList.remove('hidden');

    let historyData;
    try {
        historyData = await getHistoryData();
    } catch (err) {
        target.innerHTML = `
            <div class="alert alert-danger rounded-4 my-3" role="alert">
                <strong>Unable to load historical records.</strong> Please check your connection and refresh the page.
            </div>
        `;
        console.error(err);
        return;
    }

    target.innerHTML = '';
    const pageKey = type.trim().toLowerCase();

    if (pageKey === 'olshco' || pageKey === 'church' || pageKey === 'plaza') {
        const data = historyData[pageKey];
        if (!data) {
            target.innerHTML = `<div class="alert alert-warning rounded-4 my-3" role="alert">Historical record not found.</div>`;
            return;
        }

        target.innerHTML = `
            <article class="nsg-archive-article">
                <h1 class="nsg-archive-title">${data.title}</h1>
                <div class="my-4">
                    <img src="${data.image}" alt="${data.title}" class="nsg-archive-hero-img" onerror="this.src='https://placehold.co/800x400?text=Image+Not+Found'">
                </div>
                <div class="nsg-history-prose mt-4">${data.text}</div>
            </article>
        `;
    } else if (pageKey === 'barangays') {
        const barangaysList = historyData.barangaysList || {};
        const barangayNames = Object.keys(barangaysList);

        if (barangayNames.length === 0) {
            target.innerHTML = `<div class="alert alert-warning text-center">No barangay records found.</div>`;
            return;
        }

        const initialBarangay = barangayNames[0];

        target.innerHTML = `
            <h1 class="nsg-archive-title mb-4">The History of 64 Barangays in Guimba</h1>
            <div class="row g-4 align-items-start">
                <div class="col-lg-4">
                    <div class="sticky-lg-top" style="top: 88px;">
                        <label for="brgy-search-input" class="visually-hidden">Search Barangay</label>
                        <input type="search" id="brgy-search-input" class="form-control mb-2 rounded-3" placeholder="Search barangay name...">
                        <div id="brgy-buttons-container" class="brgy-sidebar shadow-sm"></div>
                    </div>
                </div>
                <div class="col-lg-8">
                    <article id="brgy-info-panel" class="nsg-archive-article p-3 p-md-4 border rounded-4">
                        <h2 id="brgy-title" class="nsg-archive-title">${initialBarangay}</h2>
                        <div class="mb-4">
                            <img id="brgy-img" src="${barangaysList[initialBarangay].img}" alt="${initialBarangay}" class="nsg-archive-hero-img">
                        </div>
                        <div id="brgy-text" class="nsg-history-prose">${barangaysList[initialBarangay].history}</div>
                    </article>
                </div>
            </div>
        `;

        const btnContainer = document.getElementById('brgy-buttons-container');
        const searchInput = document.getElementById('brgy-search-input');

        function renderBarangayButtons(filterText = '') {
            if (!btnContainer) return;
            btnContainer.innerHTML = '';
            const query = filterText.trim().toLowerCase();
            const filtered = barangayNames.filter(name => name.toLowerCase().includes(query));

            if (filtered.length === 0) {
                btnContainer.innerHTML = `<div class="p-3 text-muted small text-center">No matching barangay found.</div>`;
                return;
            }

            filtered.forEach((bName, index) => {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = `brgy-list-btn ${index === 0 ? 'active' : ''}`;
                btn.textContent = bName;
                btn.addEventListener('click', () => window.switchBarangayView(bName, btn));
                btnContainer.appendChild(btn);
            });
        }

        renderBarangayButtons();
        if (searchInput) {
            searchInput.addEventListener('input', e => renderBarangayButtons(e.target.value));
        }
    }
};

window.switchBarangayView = async function (name, element) {
    document.querySelectorAll('.brgy-list-btn').forEach(btn => btn.classList.remove('active'));
    if (element) element.classList.add('active');

    const historyData = await getHistoryData();
    const data = historyData?.barangaysList?.[name];
    if (!data) return;

    const titleElem = document.getElementById('brgy-title');
    const imgElem   = document.getElementById('brgy-img');
    const textElem  = document.getElementById('brgy-text');
    const panel     = document.getElementById('brgy-info-panel');

    if (titleElem) titleElem.textContent = name;
    if (imgElem) {
        imgElem.src = data.img;
        imgElem.alt = name;
        imgElem.onclick = () => window.open(imgElem.src, '_blank');
    }
    if (textElem) textElem.innerHTML = data.history;

    if (panel && window.innerWidth < 992) {
        panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
};

// =========================================================================
// 3. INITIALIZATION, THEME, VIDEO & INTERACTIVE HISTORY SHOWCASE
// =========================================================================
document.addEventListener('DOMContentLoaded', function () {
    // Theme Switcher (available across home and all history subpages)
    const themeToggleBtn = document.getElementById('themeToggleBtn');
    const themeToggleIcon = document.getElementById('themeToggleIcon');

    function syncThemeIcon(theme) {
        if (themeToggleIcon) themeToggleIcon.textContent = theme === 'dark' ? '☀' : '☾';
    }

    syncThemeIcon(document.documentElement.getAttribute('data-theme') || 'dark');

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', function () {
            const current = document.documentElement.getAttribute('data-theme') || 'dark';
            const next = current === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', next);
            try { localStorage.setItem('nsg_theme', next); } catch (e) {}
            syncThemeIcon(next);
        });
    }

    // Subpage router (e.g., ?page=plaza)
    const routeToken = document.getElementById('router-page-type');
    if (routeToken) {
        const pageValue = routeToken.value.trim().toLowerCase();
        if (pageValue !== 'home' && pageValue !== '') {
            window.openHistory(pageValue);
            return;
        }
    }

    // Pause other videos when one starts playing
    const videos = document.querySelectorAll('video');
    videos.forEach(video => {
        video.addEventListener('play', function () {
            videos.forEach(other => {
                if (other !== video) other.pause();
            });
        });
    });

    // Scroll reveal animation
    const nsgReveals = document.querySelectorAll('.nsg-reveal');
    if (nsgReveals.length > 0 && 'IntersectionObserver' in window) {
        const nsgObserver = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });
        nsgReveals.forEach(el => nsgObserver.observe(el));
    } else {
        nsgReveals.forEach(el => el.classList.add('is-visible'));
    }

    // Split History Showcase
    const splitItems = [
        {
            img: 'assets/olscho.jpeg',
            tag: 'INSTITUTION',
            name: 'Our Lady of the Sacred Heart College of Guimba',
            meta: 'Guimba, Nueva Ecija • Educational Heritage',
            badgePrimary: 'OLSHCO',
            badgeSecondary: 'EDUCATIONAL HERITAGE',
            stat1Num: '1/4',
            stat1Label: 'Heritage Topic',
            stat2Num: 'OLSHCO',
            stat2Label: 'School Archive',
            stat3Num: '1947',
            stat3Label: 'Founded',
            heading: 'ACADEMIC ROOTS AND COMMUNITY LEGACY.',
            desc: 'Trace the historical milestones and lasting educational contribution of OLSHCO in Guimba.',
            url: 'index.php?page=olshco'
        },
        {
            img: 'assets/church.jpg',
            tag: 'LANDMARK',
            name: 'St. John the Evangelist Parish Church',
            meta: 'Guimba, Nueva Ecija • Faith & Heritage',
            badgePrimary: 'PARISH',
            badgeSecondary: 'FAITH & ARCHITECTURE',
            stat1Num: '2/4',
            stat1Label: 'Heritage Topic',
            stat2Num: 'PARISH',
            stat2Label: 'Sacred Landmark',
            stat3Num: '1865',
            stat3Label: 'Established',
            heading: 'FAITH AND ARCHITECTURE THROUGH THE YEARS.',
            desc: 'Discover the historical background and enduring presence of St. John the Evangelist Church in town.',
            url: 'index.php?page=church'
        },
        {
            img: 'assets/plaza.jpg',
            tag: 'CIVIC SPACE',
            name: 'Guimba Municipal Plaza',
            meta: 'Guimba, Nueva Ecija • Public Square',
            badgePrimary: 'CIVIC SPACE',
            badgeSecondary: 'TOWN SQUARE',
            stat1Num: '3/4',
            stat1Label: 'Heritage Topic',
            stat2Num: 'PLAZA',
            stat2Label: 'Civic Hub',
            stat3Num: '1939',
            stat3Label: 'Built',
            heading: 'THE HEART OF GATHERINGS AND TOWN LIFE.',
            desc: 'Explore how Guimba Plaza has served as a central civic space and home of Ragragsak Ti Guimba.',
            url: 'index.php?page=plaza'
        },
        {
            img: 'assets/guimba.jpg',
            tag: '64 BARANGAYS',
            name: 'Municipality of Guimba & Its Barangays',
            meta: 'North Nueva Ecija • Local History',
            badgePrimary: '64 BARANGAYS',
            badgeSecondary: 'LOCAL ARCHIVE',
            stat1Num: '4/4',
            stat1Label: 'Heritage Topic',
            stat2Num: '64',
            stat2Label: 'Barangays',
            stat3Num: '1st',
            stat3Label: 'Class Municipality',
            heading: 'EVERY BARANGAY CARRIES LOCAL MEMORY.',
            desc: 'Browse documented origins, stories, and profiles across Guimba and all 64 barangays.',
            url: 'index.php?page=barangays'
        }
    ];

    const splitImg = document.getElementById('nsgSplitImage');
    const splitPhotoTrigger = document.getElementById('nsgSplitPhotoTrigger');
    const splitDotsContainer = document.getElementById('nsgSplitDots');
    const splitPrevBtn = document.getElementById('nsgSplitPrev');
    const splitNextBtn = document.getElementById('nsgSplitNext');
    const splitReadMore = document.getElementById('nsgSplitReadMore');

    if (splitImg && splitPhotoTrigger) {
        splitItems.forEach(item => { const img = new Image(); img.src = item.img; });

        const progressWrap = document.createElement('div');
        progressWrap.className = 'nsg-split-progress';
        const progressBar = document.createElement('div');
        progressBar.className = 'nsg-split-progress-bar';
        progressWrap.appendChild(progressBar);
        splitPhotoTrigger.appendChild(progressWrap);

        const hintPill = document.createElement('span');
        hintPill.className = 'nsg-swipe-hint';
        hintPill.textContent = 'Swipe or Tap to Read →';
        splitPhotoTrigger.appendChild(hintPill);

        let stepIdx = 0;
        let autoTimer = null;
        let swapTimeout = null;
        let pointerStartX = 0;
        let wasSwiped = false;
        const AUTO_DELAY = 5500;
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        const dots = splitItems.map((item, idx) => {
            const dot = document.createElement('button');
            dot.type = 'button';
            dot.className = 'nsg-wonder-dot';
            dot.setAttribute('aria-label', `Show ${item.tag}`);
            dot.addEventListener('click', () => renderSplitStep(idx, true));
            if (splitDotsContainer) splitDotsContainer.appendChild(dot);
            return dot;
        });

        function resetProgressBar(animate) {
            progressBar.style.transition = 'none';
            progressBar.style.width = '0%';
            if (!animate || prefersReduced) return;
            void progressBar.offsetWidth;
            progressBar.style.transition = `width ${AUTO_DELAY}ms linear`;
            progressBar.style.width = '100%';
        }

        function stopAutoAdvance() {
            if (autoTimer) { clearInterval(autoTimer); autoTimer = null; }
            resetProgressBar(false);
        }

        function startAutoAdvance() {
            if (prefersReduced) return;
            stopAutoAdvance();
            resetProgressBar(true);
            autoTimer = setInterval(() => renderSplitStep(stepIdx + 1, false), AUTO_DELAY);
        }

        function applyContent(item) {
            splitImg.src = item.img;
            splitImg.alt = item.name;
            const map = {
                nsgSplitTag: item.tag,
                nsgSplitName: item.name,
                nsgSplitMeta: item.meta,
                nsgSplitBadgePrimary: item.badgePrimary,
                nsgSplitBadgeSecondary: item.badgeSecondary,
                nsgStatNum1: item.stat1Num,
                nsgStatLabel1: item.stat1Label,
                nsgStatNum2: item.stat2Num,
                nsgStatLabel2: item.stat2Label,
                nsgStatNum3: item.stat3Num,
                nsgStatLabel3: item.stat3Label,
                nsgSplitHeading: item.heading,
                nsgSplitDesc: item.desc
            };
            Object.entries(map).forEach(([id, val]) => {
                const el = document.getElementById(id);
                if (el) el.textContent = val;
            });
            if (splitReadMore) splitReadMore.href = item.url;
            dots.forEach((d, i) => d.classList.toggle('is-active', i === stepIdx));
        }

        function renderSplitStep(index, userInitiated = false, immediate = false) {
            stepIdx = ((index % splitItems.length) + splitItems.length) % splitItems.length;
            const item = splitItems[stepIdx];
            if (!item) return;

            if (userInitiated) stopAutoAdvance();
            else resetProgressBar(true);

            if (immediate || prefersReduced) {
                applyContent(item);
                return;
            }

            clearTimeout(swapTimeout);
            splitPhotoTrigger.classList.add('is-transitioning');
            swapTimeout = setTimeout(() => {
                applyContent(item);
                splitPhotoTrigger.classList.remove('is-transitioning');
            }, 200);
        }

        renderSplitStep(0, false, true);
        startAutoAdvance();

        if (splitPrevBtn) splitPrevBtn.addEventListener('click', () => renderSplitStep(stepIdx - 1, true));
        if (splitNextBtn) splitNextBtn.addEventListener('click', () => renderSplitStep(stepIdx + 1, true));

        splitPhotoTrigger.addEventListener('pointerdown', e => { pointerStartX = e.clientX; wasSwiped = false; });
        splitPhotoTrigger.addEventListener('pointerup', e => {
            const deltaX = e.clientX - pointerStartX;
            pointerStartX = 0;
            if (Math.abs(deltaX) > 45) {
                wasSwiped = true;
                renderSplitStep(deltaX < 0 ? stepIdx + 1 : stepIdx - 1, true);
            }
        });
        splitPhotoTrigger.addEventListener('click', () => {
            if (wasSwiped) { wasSwiped = false; return; }
            window.location.href = splitItems[stepIdx].url;
        });
        splitPhotoTrigger.addEventListener('mouseenter', stopAutoAdvance);
    }
});