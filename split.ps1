$dir = "c:\Users\admin\.gemini\antigravity-ide\scratch\christian-louis-portfolio"
$content = [System.IO.File]::ReadAllText("$dir\index.html")

# 1. Extract style
$styleRegex = [regex]'(?s)<style>(.*?)</style>'
$styleMatch = $styleRegex.Match($content)
if ($styleMatch.Success) {
    [System.IO.File]::WriteAllText("$dir\style.css", $styleMatch.Groups[1].Value.Trim())
    $content = $content.Replace($styleMatch.Value, '<link rel="stylesheet" href="style.css">')
}

# 2. Extract Javascript
$jsSplit = $content -split '<!-- JavaScript for Tab Switching and Mobile Menu -->'
$headMain = $jsSplit[0]
$tail = $jsSplit[1]
$tailContent = $tail.Substring(0, $tail.IndexOf('</body>'))

$appJs = @"
// Mobile Menu Toggle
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
"@

$renderRegex = [regex]'(?s)// Data and Render Logic for Sections(.*?)</script>'
$renderMatch = $renderRegex.Match($tailContent)
if ($renderMatch.Success) {
    $renderCode = $renderMatch.Groups[1].Value
    $appJs += "`nwindow.addEventListener('DOMContentLoaded', () => {`n"

    $appJs += $renderCode
    $appJs += "`n});`n"
}

[System.IO.File]::WriteAllText("$dir\app.js", $appJs)

# 3. Clean up HTML
$headMain = $headMain.Replace('onclick="switchTab(''dashboard'')" id="nav-dashboard"', 'href="index.html" id="nav-dashboard"')
$headMain = $headMain.Replace('onclick="switchTab(''profil'')" id="nav-profil"', 'href="profil.html" id="nav-profil"')
$headMain = $headMain.Replace('onclick="switchTab(''informatika'')" id="nav-informatika"', 'href="informatika.html" id="nav-informatika"')
$headMain = $headMain.Replace('onclick="switchTab(''bahasa-indonesia'')" id="nav-bahasa-indonesia"', 'href="bahasa.html" id="nav-bahasa-indonesia"')
$headMain = $headMain.Replace('<button href=', '<a href=')
$headMain = $headMain -replace 'Dashboard</button>', 'Dashboard</a>'
$headMain = $headMain -replace 'Profil</button>', 'Profil</a>'
$headMain = $headMain -replace 'Informatika</button>', 'Informatika</a>'
$headMain = $headMain -replace 'Indonesia</button>', 'Indonesia</a>'

$headMain = $headMain.Replace('onclick="switchTab(''dashboard''); closeMobileMenu()" id="mob-nav-dashboard"', 'href="index.html" id="mob-nav-dashboard"')
$headMain = $headMain.Replace('onclick="switchTab(''profil''); closeMobileMenu()" id="mob-nav-profil"', 'href="profil.html" id="mob-nav-profil"')
$headMain = $headMain.Replace('onclick="switchTab(''informatika''); closeMobileMenu()" id="mob-nav-informatika"', 'href="informatika.html" id="mob-nav-informatika"')
$headMain = $headMain.Replace('onclick="switchTab(''bahasa-indonesia''); closeMobileMenu()" id="mob-nav-bahasa-indonesia"', 'href="bahasa.html" id="mob-nav-bahasa-indonesia"')
$headMain = $headMain.Replace('</button>`r`n            </div>`r`n        </div>`r`n    </nav>', '</a>`r`n            </div>`r`n        </div>`r`n    </nav>')
$headMain = $headMain.Replace('</button>`n            </div>`n        </div>`n    </nav>', '</a>`n            </div>`n        </div>`n    </nav>')

$headMain = $headMain.Replace('onclick="switchTab(''dashboard'')" class="flex-shrink-0', 'href="index.html" class="flex-shrink-0')
$headMain = $headMain.Replace('<div href="index.html" class="flex-shrink-0 flex items-center cursor-pointer">', '<a href="index.html" class="flex-shrink-0 flex items-center cursor-pointer">')
$headMain = $headMain.Replace('</span>`r`n                </div>', '</span>`r`n                </a>')
$headMain = $headMain.Replace('</span>`n                </div>', '</span>`n                </a>')

$headMain = $headMain.Replace('class="tab-content fade-in"', '')
$headMain = $headMain.Replace('class="tab-content hidden fade-in"', '')
$headMain = $headMain.Replace('<main class="flex-grow max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">', '<main class="flex-grow max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full fade-in">')

$headMain = $headMain.Replace('onclick="switchTab(''profil'')"','href="profil.html"')
$headMain = $headMain.Replace('<button href="profil.html"', '<a href="profil.html"')
$headMain = $headMain.Replace('Lebih Lanjut`r`n                        </button>', 'Lebih Lanjut`r`n                        </a>')
$headMain = $headMain.Replace('Lebih Lanjut`n                        </button>', 'Lebih Lanjut`n                        </a>')

# Sections
$dashboardSec = [regex]::Match($headMain, '(?s)<section id="dashboard" >(.*?)</section>').Value
$profilSec = [regex]::Match($headMain, '(?s)<section id="profil" >(.*?)</section>').Value
$informatikaSec = [regex]::Match($headMain, '(?s)<section id="informatika" >(.*?)</section>').Value
$bahasaSec = [regex]::Match($headMain, '(?s)<section id="bahasa-indonesia" >(.*?)</section>').Value

$baseTemplate = $headMain -replace '(?s)<main[\s\S]*?</main>', "<main class=`"flex-grow max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full fade-in`">`nREPLACE_ME_SEC`n</main>"
$baseTemplate += "<!-- App Logic -->`n<script src=`"app.js`"></script>`n</body>`n</html>"

function Generate-Page {
    param ($filename, $sectionHtml, $activeKey)
    $pageHtml = $baseTemplate.Replace("REPLACE_ME_SEC", $sectionHtml)
    
    # Reset all active states
    $pageHtml = $pageHtml.Replace('nav-link active', 'nav-link')
    
    # Reset all mob active states
    $pageHtml = $pageHtml.Replace('id="mob-nav-dashboard"`r`n                    class="block px-3 py-3 text-sm font-medium text-om-gold', 'id="mob-nav-dashboard"`r`n                    class="block px-3 py-3 text-sm font-medium text-om-navy dark:text-gray-100')
    $pageHtml = $pageHtml.Replace('id="mob-nav-dashboard"`n                    class="block px-3 py-3 text-sm font-medium text-om-gold', 'id="mob-nav-dashboard"`n                    class="block px-3 py-3 text-sm font-medium text-om-navy dark:text-gray-100')

    # Set active for this page
    $pageHtml = $pageHtml.Replace("id=`"nav-$activeKey`"`r`n                        class=`"nav-link", "id=`"nav-$activeKey`"`r`n                        class=`"nav-link active")
    $pageHtml = $pageHtml.Replace("id=`"nav-$activeKey`"`n                        class=`"nav-link", "id=`"nav-$activeKey`"`n                        class=`"nav-link active")

    $pageHtml = $pageHtml.Replace("id=`"mob-nav-$activeKey`"`r`n                    class=`"block px-3 py-3 text-sm font-medium text-om-navy dark:text-gray-100", "id=`"mob-nav-$activeKey`"`r`n                    class=`"block px-3 py-3 text-sm font-medium text-om-gold")
    $pageHtml = $pageHtml.Replace("id=`"mob-nav-$activeKey`"`n                    class=`"block px-3 py-3 text-sm font-medium text-om-navy dark:text-gray-100", "id=`"mob-nav-$activeKey`"`n                    class=`"block px-3 py-3 text-sm font-medium text-om-gold")

    # Fix bahasa id mismatch
    if ($activeKey -eq "bahasa") {
        $pageHtml = $pageHtml.Replace("id=`"nav-bahasa-indonesia`"`r`n                        class=`"nav-link", "id=`"nav-bahasa-indonesia`"`r`n                        class=`"nav-link active")
        $pageHtml = $pageHtml.Replace("id=`"mob-nav-bahasa-indonesia`"`r`n                    class=`"block px-3 py-3 text-sm font-medium text-om-navy dark:text-gray-100", "id=`"mob-nav-bahasa-indonesia`"`r`n                    class=`"block px-3 py-3 text-sm font-medium text-om-gold")
        
        $pageHtml = $pageHtml.Replace("id=`"nav-bahasa-indonesia`"`n                        class=`"nav-link", "id=`"nav-bahasa-indonesia`"`n                        class=`"nav-link active")
        $pageHtml = $pageHtml.Replace("id=`"mob-nav-bahasa-indonesia`"`n                    class=`"block px-3 py-3 text-sm font-medium text-om-navy dark:text-gray-100", "id=`"mob-nav-bahasa-indonesia`"`n                    class=`"block px-3 py-3 text-sm font-medium text-om-gold")
    }

    [System.IO.File]::WriteAllText("$dir\$filename", $pageHtml)
}

Generate-Page -filename "index.html" -sectionHtml $dashboardSec -activeKey "dashboard"
Generate-Page -filename "profil.html" -sectionHtml $profilSec -activeKey "profil"
Generate-Page -filename "informatika.html" -sectionHtml $informatikaSec -activeKey "informatika"
Generate-Page -filename "bahasa.html" -sectionHtml $bahasaSec -activeKey "bahasa"

Write-Host "Done generating!"
