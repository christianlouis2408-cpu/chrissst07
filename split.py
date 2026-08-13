import os
import re

dir_path = r"c:\Users\admin\.gemini\antigravity-ide\scratch\christian-louis-portfolio"
index_path = os.path.join(dir_path, "index.html")

with open(index_path, "r", encoding="utf-8") as f:
    html = f.read()

# 1. Extract and replace <style>
style_match = re.search(r'<style>([\s\S]*?)</style>', html)
if style_match:
    style_content = style_match.group(1).strip()
    with open(os.path.join(dir_path, "style.css"), "w", encoding="utf-8") as f:
        f.write(style_content)
    html = html.replace(style_match.group(0), '<link rel="stylesheet" href="style.css">')

# 2. Rewrite navigation
# Replace desktop nav
desktop_nav_pattern = r'<!-- Desktop Menu -->[\s\S]*?</div>'
desktop_nav_replacement = """<!-- Desktop Menu -->
                <div class="hidden md:flex space-x-8">
                    <a href="index.html" class="nav-link {index_active} font-sans text-sm tracking-widest uppercase text-om-navy dark:text-gray-100 transition-colors hover:text-om-gold">Dashboard</a>
                    <a href="profil.html" class="nav-link {profil_active} font-sans text-sm tracking-widest uppercase text-om-navy dark:text-gray-100 transition-colors hover:text-om-gold">Profil</a>
                    <a href="informatika.html" class="nav-link {informatika_active} font-sans text-sm tracking-widest uppercase text-om-navy dark:text-gray-100 transition-colors hover:text-om-gold">Informatika</a>
                    <a href="bahasa.html" class="nav-link {bahasa_active} font-sans text-sm tracking-widest uppercase text-om-navy dark:text-gray-100 transition-colors hover:text-om-gold">B. Indonesia</a>
                </div>"""
html = re.sub(desktop_nav_pattern, desktop_nav_replacement, html)

# Replace mobile nav
mobile_nav_pattern = r'<!-- Mobile Menu -->\s*<div id="mobile-menu"[\s\S]*?</div>\s*</div>'
mobile_nav_replacement = """<!-- Mobile Menu -->
        <div id="mobile-menu"
            class="hidden md:hidden bg-om-cream dark:bg-[#1a1a1a] transition-colors dark:bg-om-dark border-t border-om-gold/20 dark:border-om-gold/10 shadow-lg absolute w-full z-40 transition-colors duration-300">
            <div
                class="px-4 pt-2 pb-4 space-y-2 flex flex-col bg-om-cream/95 dark:bg-om-dark/95 backdrop-blur-sm transition-colors duration-300">
                <a href="index.html" class="block px-3 py-3 text-sm font-medium {index_mob} uppercase tracking-widest text-left border-b border-gray-200 dark:border-gray-800">Dashboard</a>
                <a href="profil.html" class="block px-3 py-3 text-sm font-medium {profil_mob} hover:text-om-gold uppercase tracking-widest text-left border-b border-gray-200 dark:border-gray-800">Profil</a>
                <a href="informatika.html" class="block px-3 py-3 text-sm font-medium {informatika_mob} hover:text-om-gold uppercase tracking-widest text-left border-b border-gray-200 dark:border-gray-800">Informatika</a>
                <a href="bahasa.html" class="block px-3 py-3 text-sm font-medium {bahasa_mob} hover:text-om-gold uppercase tracking-widest text-left">B. Indonesia</a>
            </div>
        </div>"""
html = re.sub(mobile_nav_pattern, mobile_nav_replacement, html)

# Replace CL logo link
html = html.replace('onclick="switchTab(\'dashboard\')"', 'href="index.html"')
html = html.replace('<div class="flex-shrink-0 flex items-center cursor-pointer" href="index.html">', '<a href="index.html" class="flex-shrink-0 flex items-center cursor-pointer">')
html = html.replace('</span>\n                </div>', '</span>\n                </a>')

# Remove "tab-content hidden" classes from sections, and make main fade-in
html = html.replace('<main class="flex-grow max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">', '<main class="flex-grow max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full fade-in">')
html = html.replace('class="tab-content fade-in"', '')
html = html.replace('class="tab-content hidden fade-in"', '')

# Update "Lebih Lanjut" button
html = html.replace('onclick="switchTab(\'profil\')"', 'href="profil.html"')
html = html.replace('<button href="profil.html"', '<a href="profil.html"')
html = html.replace('Lebih Lanjut\n                        </button>', 'Lebih Lanjut\n                        </a>')

# Extract sections
dashboard_sec = re.search(r'<section id="dashboard" >([\s\S]*?)</section>', html).group(0)
profil_sec = re.search(r'<section id="profil" >([\s\S]*?)</section>', html).group(0)
informatika_sec = re.search(r'<section id="informatika" >([\s\S]*?)</section>', html).group(0)
bahasa_sec = re.search(r'<section id="bahasa-indonesia" >([\s\S]*?)</section>', html).group(0)

# 3. Extract bottom JS
script_split = html.split('<!-- JavaScript for Tab Switching and Mobile Menu -->')
head_and_main = script_split[0]
tail = script_split[1]
body_close_idx = tail.find('</body>')
js_content_raw = tail[:body_close_idx]

# Create app.js
app_js_content = """// Mobile Menu Toggle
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
"""

# Append Data and Render Logic for Sections from the original file (but make sure it handles null containers)
# The original file has this at `<script>\n        // Data and Render Logic for Sections`
render_logic = re.search(r'// Data and Render Logic for Sections[\s\S]*?</script>', js_content_raw)
if render_logic:
    render_code = render_logic.group(0).replace('</script>', '')
    # Wrap in DOMContentLoaded
    app_js_content += "\nwindow.addEventListener('DOMContentLoaded', () => {\n"

    app_js_content += render_code
    app_js_content += "\n});\n"
else:
    print("WARNING: Render logic not found")

with open(os.path.join(dir_path, "app.js"), "w", encoding="utf-8") as f:
    f.write(app_js_content)


# 4. Generate HTML pages
def generate_page(filename, section_html, active_key):
    # Base layout is head_and_main but we need to inject the section into <main>
    # and we need to replace the {vars} in nav
    
    # replace all main content with just the section
    page_html = re.sub(r'<main[\s\S]*?</main>', f'<main class="flex-grow max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full fade-in">\n{section_html}\n</main>', head_and_main)
    page_html += f'<!-- App Logic -->\n<script src="app.js"></script>\n</body>\n</html>'
    
    # Format nav vars
    nav_vars = {
        'index_active': 'active' if active_key == 'index' else '',
        'profil_active': 'active' if active_key == 'profil' else '',
        'informatika_active': 'active' if active_key == 'informatika' else '',
        'bahasa_active': 'active' if active_key == 'bahasa' else '',
        'index_mob': 'text-om-gold' if active_key == 'index' else 'text-om-navy dark:text-gray-100',
        'profil_mob': 'text-om-gold' if active_key == 'profil' else 'text-om-navy dark:text-gray-100',
        'informatika_mob': 'text-om-gold' if active_key == 'informatika' else 'text-om-navy dark:text-gray-100',
        'bahasa_mob': 'text-om-gold' if active_key == 'bahasa' else 'text-om-navy dark:text-gray-100',
    }
    page_html = page_html.format(**nav_vars)
    
    with open(os.path.join(dir_path, filename), "w", encoding="utf-8") as f:
        f.write(page_html)

generate_page("index.html", dashboard_sec, "index")
generate_page("profil.html", profil_sec, "profil")
generate_page("informatika.html", informatika_sec, "informatika")
generate_page("bahasa.html", bahasa_sec, "bahasa")

print("Done generating pages.")
