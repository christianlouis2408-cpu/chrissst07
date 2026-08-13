import re
import os

path = r'C:\Users\admin\.gemini\antigravity-ide\scratch\christian-louis-portfolio\WEBSITE PORTOFOLIO CHRISTIAN LOUIS EFFENDI 11.3.html'
with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

def deduplicate(m):
    classes = m.group(1).split()
    seen = set()
    res = []
    for c in classes:
        # Ignore redundant or conflicting classes that appear multiple times or just keep the best ones
        # For simplicity, we just remove exact duplicates here while preserving order.
        if c not in seen:
            # Let's clean up some known obvious conflict duplicates in this specific file:
            if c == 'dark:text-om-cream' and 'dark:text-gray-100' in res:
                continue # Keep the first one, drop the second
            if c == 'dark:bg-[#1a1a1a]' and 'dark:bg-om-dark' in res:
                continue
            if c == 'dark:bg-om-dark' and 'dark:bg-[#1a1a1a]' in res:
                continue

            seen.add(c)
            res.append(c)
            
    return 'class="' + ' '.join(res) + '"'

new_content = re.sub(r'class="([^"]*)"', deduplicate, content)

# Remove extra blank lines (more than 2 to 1)
new_content = re.sub(r'\n\s*\n\s*\n', '\n\n', new_content)

with open(path, 'w', encoding='utf-8') as f:
    f.write(new_content)
print(f'Original length: {len(content)}, New length: {len(new_content)}')
