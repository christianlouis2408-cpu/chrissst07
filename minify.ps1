$path = "C:\Users\admin\.gemini\antigravity-ide\scratch\christian-louis-portfolio\WEBSITE PORTOFOLIO CHRISTIAN LOUIS EFFENDI 11.3.html"
$content = Get-Content -Raw -Encoding UTF8 -Path $path
$content = [System.Text.RegularExpressions.Regex]::Replace($content, ' transition-colors(?: transition-colors)+', ' transition-colors')
$content = [System.Text.RegularExpressions.Regex]::Replace($content, 'dark:text-gray-100 transition-colors dark:text-om-cream', 'dark:text-om-cream')
$content = [System.Text.RegularExpressions.Regex]::Replace($content, 'text-om-navy dark:text-gray-100 transition-colors dark:text-om-cream hover:text-om-gold', 'text-om-navy dark:text-gray-100 hover:text-om-gold transition-colors')
$content = [System.Text.RegularExpressions.Regex]::Replace($content, 'dark:bg-\[#1a1a1a\] transition-colors dark:bg-om-dark', 'dark:bg-om-dark transition-colors')
$content = [System.Text.RegularExpressions.Regex]::Replace($content, 'dark:text-gray-100 transition-colors dark:text-white', 'dark:text-white transition-colors')
$content = [System.Text.RegularExpressions.Regex]::Replace($content, 'dark:text-gray-100 transition-colors dark:text-gray-300', 'dark:text-gray-300 transition-colors')
Set-Content -Path $path -Value $content -Encoding UTF8
