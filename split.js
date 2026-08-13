const fs = require('fs');
const path = require('path');

const dirPath = __dirname;
const indexPath = path.join(dirPath, 'index.html');

let html = fs.readFileSync(indexPath, 'utf-8');

// 1. Extract and replace <style>
const styleMatch = html.match(/<style>([\s\S]*?)<\/style>/);
if (styleMatch) {
    const styleContent = styleMatch[1].trim();
    fs.writeFileSync(path.join(dirPath, 'style.css'), styleContent, 'utf-8');
    html = html.replace(styleMatch[0], '<link rel="stylesheet" href="style.css">');
}

// 2. Rewrite navigation
const desktopNavPattern = /<!-- Desktop Menu -->[\s\S]*?<\/div>/;
const getDesktopNav = (activeKey) => `<!-- Desktop Menu -->
                <div class="hidden md:flex space-x-8">
                    <a href="index.html" class="nav-link ${activeKey === 'index' ? 'active' : ''} font-sans text-sm tracking-widest uppercase text-om-navy dark:text-gray-100 transition-colors hover:text-om-gold">Dashboard</a>
                    <a href="profil.html" class="nav-link ${activeKey === 'profil' ? 'active' : ''} font-sans text-sm tracking-widest uppercase text-om-navy dark:text-gray-100 transition-colors hover:text-om-gold">Profil</a>
                    <a href="informatika.html" class="nav-link ${activeKey === 'informatika' ? 'active' : ''} font-sans text-sm tracking-widest uppercase text-om-navy dark:text-gray-100 transition-colors hover:text-om-gold">Informatika</a>
                    <a href="bahasa.html" class="nav-link ${activeKey === 'bahasa' ? 'active' : ''} font-sans text-sm tracking-widest uppercase text-om-navy dark:text-gray-100 transition-colors hover:text-om-gold">B. Indonesia</a>
                </div>`;

const mobileNavPattern = /<!-- Mobile Menu -->\s*<div id="mobile-menu"[\s\S]*?<\/div>\s*<\/div>/;
const getMobileNav = (activeKey) => `<!-- Mobile Menu -->
        <div id="mobile-menu"
            class="hidden md:hidden bg-om-cream dark:bg-[#1a1a1a] transition-colors dark:bg-om-dark border-t border-om-gold/20 dark:border-om-gold/10 shadow-lg absolute w-full z-40 transition-colors duration-300">
            <div
                class="px-4 pt-2 pb-4 space-y-2 flex flex-col bg-om-cream/95 dark:bg-om-dark/95 backdrop-blur-sm transition-colors duration-300">
                <a href="index.html" class="block px-3 py-3 text-sm font-medium ${activeKey === 'index' ? 'text-om-gold' : 'text-om-navy dark:text-gray-100'} uppercase tracking-widest text-left border-b border-gray-200 dark:border-gray-800">Dashboard</a>
                <a href="profil.html" class="block px-3 py-3 text-sm font-medium ${activeKey === 'profil' ? 'text-om-gold' : 'text-om-navy dark:text-gray-100'} hover:text-om-gold uppercase tracking-widest text-left border-b border-gray-200 dark:border-gray-800">Profil</a>
                <a href="informatika.html" class="block px-3 py-3 text-sm font-medium ${activeKey === 'informatika' ? 'text-om-gold' : 'text-om-navy dark:text-gray-100'} hover:text-om-gold uppercase tracking-widest text-left border-b border-gray-200 dark:border-gray-800">Informatika</a>
                <a href="bahasa.html" class="block px-3 py-3 text-sm font-medium ${activeKey === 'bahasa' ? 'text-om-gold' : 'text-om-navy dark:text-gray-100'} hover:text-om-gold uppercase tracking-widest text-left">B. Indonesia</a>
            </div>
        </div>`;

html = html.replace(/onclick="switchTab\('dashboard'\)"/g, 'href="index.html"');
html = html.replace(/<div class="flex-shrink-0 flex items-center cursor-pointer" href="index.html">/g, '<a href="index.html" class="flex-shrink-0 flex items-center cursor-pointer">');
html = html.replace(/<\/span>\s*<\/div>/, '</span>\n                </a>');

html = html.replace(/<main class="flex-grow max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">/, '<main class="flex-grow max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full fade-in">');
html = html.replace(/class="tab-content fade-in"/g, '');
html = html.replace(/class="tab-content hidden fade-in"/g, '');

html = html.replace(/onclick="switchTab\('profil'\)"/g, 'href="profil.html"');
html = html.replace(/<button href="profil.html"/g, '<a href="profil.html"');
html = html.replace(/Lebih Lanjut\s*<\/button>/, 'Lebih Lanjut\n                        </a>');

const dashboardMatch = html.match(/<section id="dashboard" >([\s\S]*?)<\/section>/);
const profilMatch = html.match(/<section id="profil" >([\s\S]*?)<\/section>/);
const informatikaMatch = html.match(/<section id="informatika" >([\s\S]*?)<\/section>/);
const bahasaMatch = html.match(/<section id="bahasa-indonesia" >([\s\S]*?)<\/section>/);

const scriptSplit = html.split('<!-- JavaScript for Tab Switching and Mobile Menu -->');
const headAndMain = scriptSplit[0];
const tail = scriptSplit[1];

let appJsContent = `// Mobile Menu Toggle
const btn = document.getElementById('mobile-menu-button');
const menu = document.getElementById('mobile-menu');

if (btn && menu) {
    btn.addEventListener('click', () => {
        menu.classList.toggle('hidden');
    });
}


// Dark Mode Toggle Logic
var themeToggleDarkIcon = document.getElementById('theme-toggle-dark-icon');
var themeToggleLightIcon = document.getElementById('theme-toggle-light-icon');

if (themeToggleDarkIcon && themeToggleLightIcon) {
    if (localStorage.getItem('color-theme') === 'dark' || (!('color-theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        themeToggleLightIcon.classList.remove('hidden');
    } else {
        themeToggleDarkIcon.classList.remove('hidden');
    }

    var themeToggleBtn = document.getElementById('theme-toggle');
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', function () {
            themeToggleDarkIcon.classList.toggle('hidden');
            themeToggleLightIcon.classList.toggle('hidden');

            if (localStorage.getItem('color-theme')) {
                if (localStorage.getItem('color-theme') === 'light') {
                    document.documentElement.classList.add('dark');
                    localStorage.setItem('color-theme', 'dark');
                } else {
                    document.documentElement.classList.remove('dark');
                    localStorage.setItem('color-theme', 'light');
                }
            } else {
                if (document.documentElement.classList.contains('dark')) {
                    document.documentElement.classList.remove('dark');
                    localStorage.setItem('color-theme', 'light');
                } else {
                    document.documentElement.classList.add('dark');
                    localStorage.setItem('color-theme', 'dark');
                }
            }
        });
    }
}
`;

const renderLogicMatch = tail.match(/\/\/\s*Data and Render Logic for Sections[\s\S]*?<\/script>/);
if (renderLogicMatch) {
    let renderCode = renderLogicMatch[0].replace('</script>', '');
    appJsContent += "\nwindow.addEventListener('DOMContentLoaded', () => {\n";
    appJsContent += renderCode;
    appJsContent += "\n});\n";
}

fs.writeFileSync(path.join(dirPath, 'app.js'), appJsContent, 'utf-8');

function generatePage(filename, sectionHtml, activeKey) {
    let pageHtml = headAndMain.replace(/<main[\s\S]*?<\/main>/, \`<main class="flex-grow max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full fade-in">\\n\${sectionHtml}\\n</main>\`);
    pageHtml = pageHtml.replace(desktopNavPattern, getDesktopNav(activeKey));
    pageHtml = pageHtml.replace(mobileNavPattern, getMobileNav(activeKey));
    pageHtml += '<!-- App Logic -->\\n<script src="app.js"></script>\\n</body>\\n</html>';
    
    fs.writeFileSync(path.join(dirPath, filename), pageHtml, 'utf-8');
}

generatePage('index.html', dashboardMatch ? dashboardMatch[0] : '', 'index');
generatePage('profil.html', profilMatch ? profilMatch[0] : '', 'profil');
generatePage('informatika.html', informatikaMatch ? informatikaMatch[0] : '', 'informatika');
generatePage('bahasa.html', bahasaMatch ? bahasaMatch[0] : '', 'bahasa');

console.log("Done");
