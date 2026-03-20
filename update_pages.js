const fs = require('fs');
const path = require('path');

const indexHtml = fs.readFileSync('index.html', 'utf8');

// Extract the style and script from index.html (v14)
const styleMatch = indexHtml.match(/<style id="bradesco-v14-fix">[\s\S]*?<\/style>/);
const scriptMatch = indexHtml.match(/<!-- v14 SCRIPT START -->[\s\S]*?<!-- v14 SCRIPT END -->/);

if (!styleMatch || !scriptMatch) {
    console.error('Markers (v14) not found in index.html.');
    process.exit(1);
}

const cleanStyle = styleMatch[0];
const cleanScript = scriptMatch[0];

function updateFile(filePath) {
    if (filePath === 'index.html' || !filePath.endsWith('.html')) return;
    
    let content = fs.readFileSync(filePath, 'utf8');
    
    // 1. NUCLEAR CLEANUP (All previous versions)
    content = content.replace(/<!-- Injection Script for Bradesco Efetivo Plus v[0-9]+ .*? -->[\s\S]*?<\/script>/g, '');
    content = content.replace(/<!-- v[0-9]+ SCRIPT START -->[\s\S]*?<!-- v[0-9]+ SCRIPT END -->/g, '');
    content = content.replace(/<script id="bradesco-final-script-v13">[\s\S]*?<\/script>/g, '');
    content = content.replace(/<script id="bradesco-defensive-v12">[\s\S]*?<\/script>/g, '');
    
    // Cleanup Styles
    content = content.replace(/<style id="bradesco-v[0-9]+-fix">[\s\S]*?<\/style>/g, '');
    content = content.replace(/<style id="bradesco-final-v13">[\s\S]*?<\/style>/g, '');
    content = content.replace(/<style id="bradesco-hardened-styles">[\s\S]*?<\/style>/g, '');

    // 2. Inject clean style in <head>
    if (content.includes('</head>')) {
        content = content.split('</head>')[0] + cleanStyle + '\n</head>' + content.split('</head>')[1];
    }

    // 3. Inject clean script before </body>
    if (content.includes('</body>')) {
        content = content.split('</body>')[0] + cleanScript + '\n</body>' + content.split('</body>')[1];
    }
    
    fs.writeFileSync(filePath, content);
    console.log(`v14 Updated: ${filePath}`);
}

function walkDir(dir) {
    const files = fs.readdirSync(dir);
    files.forEach(file => {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            if (file !== 'node_modules' && file !== '.git') walkDir(fullPath);
        } else if (file.endsWith('.html')) updateFile(fullPath);
    });
}

console.log('Starting v14 Stabilization...');
walkDir('.');
console.log('v14 Stabilization Completed.');
