// =============================================
// 1. DOM ELEMENTS
// =============================================
const nav = document.querySelector('.nav');
const mobileToggle = document.querySelector('.mobile-toggle');
const themeToggle = document.getElementById('theme-toggle');
const navLinks = document.querySelectorAll('.nav__link');
const sections = document.querySelectorAll('section[id]');
const contactForm = document.querySelector('.contact__form');

// =============================================
// 2. EMBEDDED SITE DATA (Fallback for local file access)
// =============================================
const siteData = {
    "profile": {
        "name": "Nurul Annisa",
        "tagline": "Oceanography Graduate & GIS Specialist",
        "subtitle": "Hello, I'm",
        "description": "A dedicated <strong>Oceanography Graduate</strong> from Universitas Diponegoro with expertise in <strong>GIS, Data Processing, and Marine Conservation</strong>. Bridging the gap between spatial analysis and environmental sustainability.",
        "image": "assets/rull.png",
        "cv": "CV_Nurul Annisa.pdf",
        "phone": "082181342731",
        "email": "nrl.ans26@gmail.com",
        "location": "Palembang, Sumatera Selatan",
        "linkedin": "https://www.linkedin.com/in/nurulannisa26"
    },
    "about": {
        "paragraphs": [
            "I am a <strong>Fresh Graduate</strong> from <strong>Universitas Diponegoro</strong>, majoring in Oceanography, with hands-on experience in GIS, mapping, data processing, environmental conservation, and financial management. I have completed K3 training and possess skills in spatial data analysis and financial transaction recording to support accurate and timely budget reporting.",
            "I am ready to face new challenges, adapt quickly, and am committed to making real contributions to company development and achieving shared goals. I also hold certifications as an <strong>Ahli K3 Umum</strong> (General OHS Expert) and <strong>One Star Scuba Diver</strong>."
        ],
        "stats": [
            { "value": "3.72", "label": "GPA (out of 4.00)", "icon": null },
            { "value": null, "label": "Certified OHS Expert & Scuba Diver", "icon": "ph-certificate" }
        ]
    },
    "experience": [
        {
            "date": "April - October 2025",
            "role": "Staff GIS (Contract)",
            "organization": "Universitas Sriwijaya - Palembang",
            "description": null,
            "details": [
                "Collected, processed, and analyzed spatial and non-spatial data using GIS software for swamp land optimization planning.",
                "Prepared, updated, and managed thematic maps for map layouts, work area boundaries, topography, and infrastructure based on project needs.",
                "Coordinated with operational teams, surveyors, and related parties in land use planning and evaluation."
            ]
        },
        {
            "date": "August - November 2022",
            "role": "Marine Conservation Intern",
            "organization": "PT. Bhimasena Power Indonesia - Batang",
            "description": null,
            "details": [
                "Prepared materials and equipment for coral reef restoration and water parameter measurement.",
                "Processed data: recorded coral size, coral species, and water parameters.",
                "Coordinated reports to ensure all teams completed daily activity reports including data and material completeness."
            ]
        },
        {
            "date": "February 2021 - February 2023",
            "role": "Treasurer (Staff Bendahara)",
            "organization": "Marine Diving Club - Universitas Diponegoro",
            "description": null,
            "details": [
                "Managed all financial aspects, daily transaction recording, receivables monitoring, and income/expense tracking.",
                "Coordinated with team members for activity funds and prepared accurate monthly and annual financial reports."
            ]
        },
        {
            "date": "August 2020 - September 2024",
            "role": "Bachelor's Degree in Oceanography (S1)",
            "organization": "Universitas Diponegoro",
            "description": "GPA: 3.72/4.00. Thesis: Study of Tidal Flood Inundation Area Based on Multi-Temporal Sentinel-1 SAR Satellite Image Analysis.",
            "details": null
        }
    ],
    "skills": [
        { "icon": "ph-map-trifold", "title": "GIS & Mapping", "description": "ArcGIS, Google Earth Engine, EsaSNAP" },
        { "icon": "ph-chart-line-up", "title": "Data Processing", "description": "Spatial & Non-spatial Data Analysis" },
        { "icon": "ph-waves", "title": "Marine Conservation", "description": "Coral Restoration, Water Parameters" },
        { "icon": "ph-money", "title": "Financial Management", "description": "Bookkeeping, Transaction Recording" },
        { "icon": "ph-shield-check", "title": "K3 (OHS) General", "description": "Certified from Kemnaker (Dec 2024)" },
        { "icon": "ph-fish", "title": "Scuba Diving", "description": "One Star Scuba Diver (POSSI)" },
        { "icon": "ph-microsoft-excel-logo", "title": "Microsoft Office", "description": "Excel, Word, PowerPoint" },
        { "icon": "ph-paint-brush", "title": "Canva & CapCut", "description": "Graphic Design, Video Editing" }
    ],
    "contact": {
        "intro": "I'm open to opportunities in GIS, Environmental Research, Marine Conservation, or Administration roles. Feel free to reach out!",
        "links": [
            { "type": "email", "icon": "ph-envelope-simple", "label": "nrl.ans26@gmail.com", "href": "mailto:nrl.ans26@gmail.com" },
            { "type": "linkedin", "icon": "ph-linkedin-logo", "label": "LinkedIn Profile", "href": "https://www.linkedin.com/in/nurulannisa26" },
            { "type": "whatsapp", "icon": "ph-whatsapp-logo", "label": "+62 821-8134-2731", "href": "https://wa.me/6282181342731" },
            { "type": "location", "icon": "ph-map-pin", "label": "Palembang, Sumatera Selatan", "href": "#" }
        ]
    },
    "footer": {
        "copyright": "© 2024 Nurul Annisa. All rights reserved.",
        "socials": [
            { "icon": "ph-instagram-logo", "href": "#" },
            { "icon": "ph-linkedin-logo", "href": "https://www.linkedin.com/in/nurulannisa26" }
        ]
    }
};

// =============================================
// 3. DATA LOADING & RENDERING
// =============================================
async function loadSiteData() {
    try {
        const response = await fetch('data.json');
        if (!response.ok) throw new Error('Failed to load data.json');
        const data = await response.json();
        renderContent(data);
    } catch (error) {
        console.warn('Fetch failed (likely CORS), using embedded data:', error.message);
        renderContent(siteData);
    }
}

function renderContent(data) {
    // --- Hero Section ---
    const heroSubtitle = document.querySelector('.hero__subtitle');
    const heroTitle = document.querySelector('.hero__title');
    const heroDesc = document.querySelector('.hero__description');
    const heroImage = document.querySelector('.hero__image');
    const cvDownloadBtn = document.querySelector('.btn--outline[download]');

    if (heroSubtitle) heroSubtitle.textContent = data.profile.subtitle;
    if (heroTitle) heroTitle.textContent = data.profile.name;
    if (heroDesc) heroDesc.innerHTML = data.profile.description;
    if (heroImage) heroImage.src = data.profile.image;
    if (cvDownloadBtn) cvDownloadBtn.href = data.profile.cv;

    // --- About Section ---
    const aboutText = document.querySelector('.about__text');
    if (aboutText && data.about.paragraphs) {
        aboutText.innerHTML = data.about.paragraphs.map(p => `<p>${p}</p>`).join('');
    }

    const aboutStats = document.querySelector('.about__stats');
    if (aboutStats && data.about.stats) {
        aboutStats.innerHTML = data.about.stats.map(stat => `
            <div class="stat-card">
                <span class="stat-card__number">
                    ${stat.icon ? `<i class="ph ${stat.icon}"></i>` : stat.value}
                </span>
                <span class="stat-card__label">${stat.label}</span>
            </div>
        `).join('');
    }

    // --- Experience / Journey Section ---
    const timeline = document.querySelector('.timeline');
    if (timeline && data.experience) {
        timeline.innerHTML = data.experience.map(exp => `
            <div class="timeline__item">
                <div class="timeline__marker"></div>
                <div class="timeline__content">
                    <span class="timeline__date">${exp.date}</span>
                    <h3 class="timeline__role">${exp.role}</h3>
                    <h4 class="timeline__org">${exp.organization}</h4>
                    ${exp.description ? `<p>${exp.description}</p>` : ''}
                    ${exp.details ? `
                        <ul class="timeline__details">
                            ${exp.details.map(d => `<li>${d}</li>`).join('')}
                        </ul>
                    ` : ''}
                </div>
            </div>
        `).join('');
    }

    // --- Skills Section ---
    const skillsGrid = document.querySelector('.skills__grid');
    if (skillsGrid && data.skills) {
        skillsGrid.innerHTML = data.skills.map(skill => `
            <div class="skill-card">
                <i class="ph ${skill.icon}"></i>
                <h3>${skill.title}</h3>
                <p>${skill.description}</p>
            </div>
        `).join('');
    }

    // --- Contact Section ---
    const contactIntro = document.querySelector('.contact__info p');
    const contactLinks = document.querySelector('.contact__links');
    if (contactIntro) contactIntro.textContent = data.contact.intro;
    if (contactLinks && data.contact.links) {
        contactLinks.innerHTML = data.contact.links.map(link => `
            <li>
                <a href="${link.href}" class="contact__link">
                    <i class="ph ${link.icon}"></i>
                    <span>${link.label}</span>
                </a>
            </li>
        `).join('');
    }

    // --- Footer ---
    const footerCopyright = document.querySelector('.footer__container p');
    const footerSocials = document.querySelector('.footer__socials');
    if (footerCopyright) footerCopyright.textContent = data.footer.copyright;
    if (footerSocials && data.footer.socials) {
        footerSocials.innerHTML = data.footer.socials.map(social => `
            <a href="${social.href}"><i class="ph ${social.icon}"></i></a>
        `).join('');
    }

    // After rendering, initialize animations
    initScrollAnimations();
}

// =============================================
// 3. MOBILE MENU & THEME TOGGLE
// =============================================
if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
        nav.classList.toggle('active');
        const icon = mobileToggle.querySelector('i');
        if (nav.classList.contains('active')) {
            icon.classList.replace('ph-list', 'ph-x');
        } else {
            icon.classList.replace('ph-x', 'ph-list');
        }
    });
}

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('active');
        if (mobileToggle) {
            mobileToggle.querySelector('i').classList.replace('ph-x', 'ph-list');
        }
    });
});

if (themeToggle) {
    if (localStorage.getItem('theme') === 'dark') {
        document.body.classList.add('dark-mode');
        themeToggle.querySelector('i').classList.replace('ph-moon', 'ph-sun');
    }

    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        const icon = themeToggle.querySelector('i');
        if (isDark) {
            icon.classList.replace('ph-moon', 'ph-sun');
            localStorage.setItem('theme', 'dark');
        } else {
            icon.classList.replace('ph-sun', 'ph-moon');
            localStorage.setItem('theme', 'light');
        }
    });
}

// =============================================
// 4. SCROLL ANIMATIONS (Intersection Observer)
// =============================================
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll(
        '.hero__content, .hero__image-wrapper, .stat-card, .timeline__item, .skill-card, .contact__info, .contact__form'
    );

    animatedElements.forEach(el => el.classList.add('animate-on-scroll'));

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    animatedElements.forEach(el => observer.observe(el));
}

// =============================================
// 5. ACTIVE NAV HIGHLIGHTING ON SCROLL
// =============================================
function highlightNavOnScroll() {
    const scrollPos = window.scrollY + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', highlightNavOnScroll);

// =============================================
// 6. FORM VALIDATION
// =============================================
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const nameInput = contactForm.querySelector('#name');
        const emailInput = contactForm.querySelector('#email');
        const messageInput = contactForm.querySelector('#message');

        let isValid = true;
        clearErrors();

        // Name Validation
        if (!nameInput.value.trim()) {
            showError(nameInput, 'Please enter your name.');
            isValid = false;
        }

        // Email Validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailInput.value.trim()) {
            showError(emailInput, 'Please enter your email.');
            isValid = false;
        } else if (!emailRegex.test(emailInput.value)) {
            showError(emailInput, 'Please enter a valid email address.');
            isValid = false;
        }

        // Message Validation
        if (!messageInput.value.trim()) {
            showError(messageInput, 'Please enter a message.');
            isValid = false;
        }

        if (isValid) {
            // Here you would typically send the data to a backend or service like Formspree
            console.log('Form submitted:', {
                name: nameInput.value,
                email: emailInput.value,
                message: messageInput.value
            });

            // Show success feedback
            showSuccessMessage();
            contactForm.reset();
        }
    });
}

function showError(inputElement, message) {
    const formGroup = inputElement.closest('.form-group');
    const errorSpan = document.createElement('span');
    errorSpan.className = 'form-error';
    errorSpan.textContent = message;
    formGroup.appendChild(errorSpan);
    inputElement.classList.add('input-error');
}

function clearErrors() {
    document.querySelectorAll('.form-error').forEach(el => el.remove());
    document.querySelectorAll('.input-error').forEach(el => el.classList.remove('input-error'));
}

function showSuccessMessage() {
    const successMsg = document.createElement('div');
    successMsg.className = 'form-success';
    successMsg.innerHTML = '<i class="ph ph-check-circle"></i> Message sent successfully!';
    contactForm.appendChild(successMsg);

    setTimeout(() => {
        successMsg.remove();
    }, 5000);
}

// =============================================
// 7. INITIALIZATION
// =============================================
document.addEventListener('DOMContentLoaded', () => {
    loadSiteData();
});
