const fs = require('fs');

const path = 'C:\\Users\\admin\\.gemini\\antigravity-ide\\scratch\\christian-louis-portfolio\\WEBSITE PORTOFOLIO CHRISTIAN LOUIS EFFENDI 11.3.html';
const content = fs.readFileSync(path, 'utf8');

let newContent = content.replace(/class="([^"]*)"/g, (match, classStr) => {
    const classes = classStr.split(/\s+/).filter(Boolean);
    const seen = new Set();
    const res = [];
    
    for (const c of classes) {
        if (!seen.has(c)) {
            // resolve specific obvious duplicates
            if (c === 'dark:text-om-cream' && res.includes('dark:text-gray-100')) continue;
            if (c === 'dark:bg-[#1a1a1a]' && res.includes('dark:bg-om-dark')) continue;
            if (c === 'dark:bg-om-dark' && res.includes('dark:bg-[#1a1a1a]')) continue;
            
            seen.add(c);
            res.push(c);
        }
    }
    
    return `class="${res.join(' ')}"`;
});

// Remove more than 2 consecutive blank lines
newContent = newContent.replace(/\n\s*\n\s*\n/g, '\n\n');

fs.writeFileSync(path, newContent, 'utf8');
console.log(`Original length: ${content.length}, New length: ${newContent.length}`);
