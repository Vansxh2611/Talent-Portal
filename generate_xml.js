const fs = require('fs');
const path = require('path');

const projectRoot = __dirname;
const outputFile = path.join(projectRoot, 'project.xml');

// Directories and files to ignore to keep the XML clean and avoid giant binary files
const ignoreDirs = ['node_modules', '.git', 'build', 'dist', '.gemini', 'uploads'];
const ignoreFiles = ['project.xml', 'generate_xml.js', 'package-lock.json', '.DS_Store'];
const ignoreExtensions = ['.png', '.jpg', '.jpeg', '.gif', '.ico', '.pdf', '.doc', '.docx', '.webm', '.ttf'];

function processDir(dir) {
    let xml = '';
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        const relativePath = path.relative(projectRoot, fullPath);
        const stats = fs.statSync(fullPath);
        
        if (stats.isDirectory()) {
            if (ignoreDirs.includes(file)) continue;
            xml += `  <directory name="${file}">\n`;
            xml += processDir(fullPath);
            xml += `  </directory>\n`;
        } else {
            if (ignoreFiles.includes(file)) continue;
            if (ignoreExtensions.includes(path.extname(file).toLowerCase())) continue;
            
            try {
                const content = fs.readFileSync(fullPath, 'utf8');
                // Escape ]]> inside CDATA to avoid invalid XML
                const escapedContent = content.replace(/\]\]>/g, ']]]]><![CDATA[>');
                
                xml += `    <file path="${relativePath}">\n`;
                xml += `      <![CDATA[\n${escapedContent}\n      ]]>\n`;
                xml += `    </file>\n`;
            } catch (err) {
                console.warn(`Skipping unreadable file: ${relativePath}`);
            }
        }
    }
    return xml;
}

console.log('Wrapping project into XML...');
let finalXML = '<?xml version="1.0" encoding="UTF-8"?>\n';
finalXML += '<project name="TalentPortal">\n';
finalXML += processDir(projectRoot);
finalXML += '</project>\n';

fs.writeFileSync(outputFile, finalXML);
console.log('✅ Successfully created project.xml!');
