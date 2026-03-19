const translations = {
    fr: {
        dashboard: "Tableau de bord",
        books: "Livres",
        authors: "Auteurs",
        members: "Adhérents",
        loans: "Emprunts",
        categories: "Catégories",
        logout: "Déconnexion",
        total_books: "Total des livres",
        borrowed_books: "Livres empruntés",
        active_members: "Membres actifs",
        delays: "Retards",
        trend_up: "par rapport au mois dernier",
        trend_down: "par rapport au mois dernier",
        loan_trends: "Tendances d'emprunt",
        books_by_category: "Livres par catégorie",
        loans_label: "Emprunts",
        returns_label: "Retours",
        total_label: "Total",
        available_label: "Disponibles",
        lib_title: "Bibliothèque",
        lib_system: "Système de gestion",
        username_label: "Nom d'utilisateur",
        password_label: "Mot de passe",
        login_btn: "Connexion",
        test_creds: "Identifiants de test"
    },
    en: {
        dashboard: "Dashboard",
        books: "Books",
        authors: "Authors",
        members: "Members",
        loans: "Loans",
        categories: "Categories",
        logout: "Logout",
        total_books: "Total Books",
        borrowed_books: "Borrowed Books",
        active_members: "Active Members",
        delays: "Delays",
        trend_up: "compared to last month",
        trend_down: "compared to last month",
        loan_trends: "Loan Trends",
        books_by_category: "Books by Category",
        loans_label: "Loans",
        returns_label: "Returns",
        total_label: "Total",
        available_label: "Available",
        lib_title: "Library",
        lib_system: "Management System",
        username_label: "Username",
        password_label: "Password",
        login_btn: "Login",
        test_creds: "Test Credentials"
    },
    ar: {
        dashboard: "لوحة القيادة",
        books: "الكتب",
        authors: "المؤلفون",
        members: "الأعضاء",
        loans: "الإعارات",
        categories: "الفئات",
        logout: "تسجيل الخروج",
        total_books: "إجمالي الكتب",
        borrowed_books: "الكتب المستعارة",
        active_members: "الأعضاء النشطون",
        delays: "التأخيرات",
        trend_up: "مقارنة بالشهر الماضي",
        trend_down: "مقارنة بالشهر الماضي",
        loan_trends: "اتجاهات الإعارة",
        books_by_category: "الكتب حسب الفئة",
        loans_label: "الإعارات",
        returns_label: "المرجعات",
        total_label: "الإجمالي",
        available_label: "المتاحة",
        lib_title: "المكتبة",
        lib_system: "نظام الإدارة",
        username_label: "اسم المستخدم",
        password_label: "كلمة المرور",
        login_btn: "دخول",
        test_creds: "بيانات الاختبار"
    },
    ber: {
        dashboard: "Tafelwit n uselway",
        books: "Idlisen",
        authors: "Imyura",
        members: "Iεeggālen",
        loans: "Ireṭṭalen",
        categories: "Taggayin",
        logout: "Anfu",
        total_books: "Aday n yidlisen",
        borrowed_books: "Idlisen ireṭṭalen",
        active_members: "Iεeggālen n urmad",
        delays: "Imazzalen",
        trend_up: "mgal aggur yezrin",
        trend_down: "mgal aggur yezrin",
        loan_trends: "Ibrid n ureṭṭal",
        books_by_category: "Idlisen s taggayt",
        loans_label: "Ireṭṭalen",
        returns_label: "Isuqqal",
        total_label: "Aday",
        available_label: "Illa",
        lib_title: "Tamkarḍit",
        lib_system: "Anagraw n uselway",
        username_label: "Isem n useqdac",
        password_label: "Taguri n uεeddi",
        login_btn: "Asekcem",
        test_creds: "Iferdisen n ukyad"
    }
};

let lineChart, barChart;

document.addEventListener('DOMContentLoaded', () => {
    const savedLang = localStorage.getItem('lang') || 'fr';
    const langSelect = document.getElementById('langSelect');
    if (langSelect) langSelect.value = savedLang;
    
    if (document.body.classList.contains('login-page')) {
        handleLoginPage();
    } else {
        checkAuth();
        initSidebar(); // Activer les clics sur la sidebar
        navigateTo('dashboard'); // Par défaut
    }
    
    applyLanguage(savedLang);
});

function initSidebar() {
    const navItems = document.querySelectorAll('.sidebar nav ul li');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            const target = item.getAttribute('data-i18n');
            navigateTo(target);
        });
    });
}

async function navigateTo(view) {
    const mainContent = document.getElementById('mainContent');
    const lang = localStorage.getItem('lang') || 'fr';

    if (view === 'dashboard') {
        const template = document.getElementById('dashboard-template');
        mainContent.innerHTML = '';
        mainContent.appendChild(template.content.cloneNode(true));
        initDashboard();
    } else {
        const template = document.getElementById('list-template');
        mainContent.innerHTML = '';
        mainContent.appendChild(template.content.cloneNode(true));
        
        const listTitle = document.getElementById('listTitle');
        listTitle.textContent = translations[lang][view] || view;
        
        loadListData(view);
    }
    applyLanguage(lang);
}

async function loadListData(type) {
    const tableHeader = document.getElementById('tableHeader');
    const tableBody = document.getElementById('tableBody');
    const searchInput = document.querySelector('.list-container input[type="text"]');
    const lang = localStorage.getItem('lang') || 'fr';

    let endpoint = '';
    let headers = [];
    let rowRenderer = null;
    let allData = []; // Store data for local search

    switch(type) {
        case 'books':
            endpoint = '/books';
            headers = ['N°', 'Titre', 'Auteur', 'Catégorie', 'Année'];
            rowRenderer = (item, index) => `
                <tr>
                    <td>${index + 1}</td>
                    <td>${item.title}</td>
                    <td>${item.first_name} ${item.last_name}</td>
                    <td>${item.category || '-'}</td>
                    <td>${item.publication_year || '-'}</td>
                </tr>`;
            break;
        case 'authors':
            endpoint = '/authors';
            headers = ['N°', 'Nom', 'Prénom', 'Nationalité', 'Bio'];
            rowRenderer = (item, index) => `
                <tr>
                    <td>${index + 1}</td>
                    <td>${item.last_name}</td>
                    <td>${item.first_name}</td>
                    <td>${item.nationality || '-'}</td>
                    <td>${item.bio || '-'}</td>
                </tr>`;
            break;
        case 'members':
            endpoint = '/members';
            headers = ['N°', 'Nom', 'Prénom', 'Email', 'Téléphone'];
            rowRenderer = (item, index) => `
                <tr>
                    <td>${index + 1}</td>
                    <td>${item.last_name}</td>
                    <td>${item.first_name}</td>
                    <td>${item.email}</td>
                    <td>${item.phone || '-'}</td>
                </tr>`;
            break;
        case 'loans':
            endpoint = '/loans';
            headers = ['N°', 'Livre', 'Membre', 'Date Emprunt', 'Statut'];
            rowRenderer = (item, index) => `
                <tr>
                    <td>${index + 1}</td>
                    <td>${item.book_title || item.book_id}</td>
                    <td>${item.first_name} ${item.last_name}</td>
                    <td>${new Date(item.loan_date).toLocaleDateString()}</td>
                    <td><span style="padding: 4px 8px; border-radius: 4px; font-size: 0.85em; background: ${item.is_returned ? '#e6f4ea' : '#fff4e5'}; color: ${item.is_returned ? '#1e7e34' : '#b45309'};">${item.is_returned ? 'Retourné' : 'En cours'}</span></td>
                </tr>`;
            break;
        case 'categories':
            endpoint = '/categories';
            headers = ['N°', 'Nom', 'Description'];
            rowRenderer = (item, index) => `
                <tr>
                    <td>${index + 1}</td>
                    <td>${item.name}</td>
                    <td>${item.description || '-'}</td>
                </tr>`;
            break;
        default:
            tableBody.innerHTML = '<tr><td colspan="5">Bientôt disponible...</td></tr>';
            return;
    }

    // Render Headers
    tableHeader.innerHTML = headers.map(h => `<th style="text-align: left; padding: 12px; color: #666; font-weight: 600;">${h}</th>`).join('');

    try {
        const response = await fetch(endpoint);
        allData = await response.json();
        
        const renderTable = (data) => {
            if (data.length === 0) {
                tableBody.innerHTML = '<tr><td colspan="5" style="text-align: center; padding: 20px;">Aucune donnée trouvée</td></tr>';
            } else {
                tableBody.innerHTML = data.map((item, index) => rowRenderer(item, index)).join('');
                // Apply styles to rows
                Array.from(tableBody.children).forEach(tr => {
                    tr.style.borderBottom = '1px solid #eee';
                    Array.from(tr.children).forEach(td => {
                        td.style.padding = '12px';
                        td.style.color = '#444';
                    });
                });
            }
        };

        // Initial render
        renderTable(allData);

        // Dynamic Search
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                const term = e.target.value.toLowerCase();
                const filtered = allData.filter(item => {
                    return Object.values(item).some(val => 
                        String(val).toLowerCase().includes(term)
                    );
                });
                renderTable(filtered);
            });
        }

    } catch (error) {
        console.error(`Erreur chargement ${type}:`, error);
        tableBody.innerHTML = '<tr><td colspan="5" style="text-align: center; color: red;">Erreur de connexion</td></tr>';
    }
}

function logout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('token');
    window.location.href = '/login';
}

function changeLanguage(lang) {
    localStorage.setItem('lang', lang);
    applyLanguage(lang);
    const activeItem = document.querySelector('.sidebar nav ul li.active');
    if (activeItem) {
        const view = activeItem.getAttribute('data-i18n');
        navigateTo(view);
    }
}

function applyLanguage(lang) {
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            const icon = el.querySelector('i');
            if (icon) {
                el.innerHTML = icon.outerHTML + ' ' + translations[lang][key];
            } else {
                el.textContent = translations[lang][key];
            }
        }
    });
    
    // Correction pour les inputs et titres si nécessaire
    const langData = translations[lang];
    if (langData) {
        const searchInput = document.querySelector('input[placeholder]');
        if (searchInput) searchInput.placeholder = lang === 'ar' ? 'بحث...' : (lang === 'en' ? 'Search...' : 'Rechercher...');
    }

    document.body.dir = (lang === 'ar') ? 'rtl' : 'ltr';
}

// --- AUTH LOGIC ---
function handleLoginPage() {
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;

            try {
                const response = await fetch('/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ username, password })
                });

                const result = await response.json();
                if (response.ok) {
                    localStorage.setItem('isLoggedIn', 'true');
                    localStorage.setItem('token', result.token);
                    window.location.href = '/';
                } else {
                    alert(result.message || 'Identifiants incorrects ❌');
                }
            } catch (error) {
                console.error('Erreur connexion:', error);
                alert('Erreur serveur ❌');
            }
        });
    }
}

function checkAuth() {
    if (localStorage.getItem('isLoggedIn') !== 'true') {
        window.location.href = '/login';
    }
    // Note: logout listener est maintenant géré par l'attribut onclick="logout()" dans le HTML
}

// --- DYNAMIC DASHBOARD LOGIC ---
async function initDashboard() {
    try {
        const response = await fetch('/api/stats');
        const stats = await response.json();

        // 1. Mettre à jour les compteurs
        const updateEl = (id, val) => {
            const el = document.getElementById(id);
            if (el) el.textContent = (val || 0).toLocaleString();
        };

        updateEl('totalBooks', stats.totalBooks);
        updateEl('borrowedBooks', stats.activeLoans);
        updateEl('activeMembers', stats.totalMembers);
        updateEl('overdueLoans', stats.overdueLoans);

        // 2. Initialiser les graphiques avec les vraies données
        updateCharts(stats);

    } catch (error) {
        console.error('Erreur chargement dashboard:', error);
    }
}

function updateCharts(stats) {
    const lang = localStorage.getItem('lang') || 'fr';
    const t = translations[lang] || translations['fr'];

    if (lineChart) lineChart.destroy();
    if (barChart) barChart.destroy();

    // Line Chart (Tendances)
    const ctx1 = document.getElementById('lineChart');
    if (ctx1 && stats.trends) {
        lineChart = new Chart(ctx1, {
            type: 'line',
            data: {
                labels: stats.trends.length > 0 ? stats.trends.map(d => d.month) : ['Jan', 'Feb', 'Mar'],
                datasets: [{
                    label: t.loans_label || 'Loans',
                    data: stats.trends.length > 0 ? stats.trends.map(d => d.count) : [0, 0, 0],
                    borderColor: '#0061ff',
                    tension: 0.4,
                    fill: false
                }]
            },
            options: { responsive: true, plugins: { legend: { position: 'bottom' } } }
        });
    }

    // Bar Chart (Catégories)
    const ctx2 = document.getElementById('barChart');
    if (ctx2 && stats.categories) {
        barChart = new Chart(ctx2, {
            type: 'bar',
            data: {
                labels: stats.categories.length > 0 ? stats.categories.map(c => c.label || 'N/A') : ['N/A'],
                datasets: [{
                    label: t.total_label || 'Total',
                    data: stats.categories.length > 0 ? stats.categories.map(c => c.count) : [0],
                    backgroundColor: '#0061ff',
                    borderRadius: 5
                }]
            },
            options: { responsive: true, plugins: { legend: { position: 'bottom' } } }
        });
    }
}
