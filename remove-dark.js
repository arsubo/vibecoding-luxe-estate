const fs = require('fs');
const path = require('path');

function replaceInDir(dir) {
    fs.readdirSync(dir).forEach(file => {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            replaceInDir(fullPath);
        } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
            let content = fs.readFileSync(fullPath, 'utf8');
            // Remove `dark:` followed by tailwind class name characters
            // E.g. dark:bg-background-dark or dark:hover:text-white or dark:white/5
            const newContent = content.replace(/dark:[\w\-\/\[\]\.]+/g, '').replace(/ +/g, ' ');
            if (content !== newContent) {
                fs.writeFileSync(fullPath, newContent, 'utf8');
                console.log(`Updated ${fullPath}`);
            }
        }
    });
}

replaceInDir(path.join(__dirname, 'components'));
replaceInDir(path.join(__dirname, 'app'));
