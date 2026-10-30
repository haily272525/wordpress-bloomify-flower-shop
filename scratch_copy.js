const fs = require('fs');
const path = require('path');

const srcDirs = [
    'C:/năm 4/kì 1/st4-mã nguồn mở/images',
    'C:/năm 4/kì 1/st4-mã nguồn mở/images new'
];

const destDirs = [
    path.join(__dirname, '..', 'assets', 'images'),
    path.join(__dirname, '..', 'wp-content', 'themes', 'bloomify-theme', 'assets', 'images'),
    path.join(__dirname, '..', 'wp-content', 'themes', 'hiuly-theme', 'assets', 'images'),
    path.join(__dirname, '..', 'wp-content', 'plugins', 'bloomify-flower-store', 'assets', 'images')
];

destDirs.forEach(d => {
    if (!fs.existsSync(d)) {
        fs.mkdirSync(d, { recursive: true });
    }
});

let totalCopied = 0;
let totalSkipped = 0;

srcDirs.forEach(srcDir => {
    if (!fs.existsSync(srcDir)) {
        console.warn(`Source dir not found: ${srcDir}`);
        return;
    }
    const files = fs.readdirSync(srcDir);
    console.log(`Processing ${files.length} files from ${srcDir}...`);

    files.forEach(file => {
        const srcFile = path.join(srcDir, file);
        try {
            const stat = fs.statSync(srcFile);
            if (!stat.isFile()) return;

            destDirs.forEach(destDir => {
                const destFile = path.join(destDir, file);
                // Copy if not exists or different size
                let shouldCopy = true;
                if (fs.existsSync(destFile)) {
                    const destStat = fs.statSync(destFile);
                    if (destStat.size === stat.size) {
                        shouldCopy = false;
                    }
                }
                if (shouldCopy) {
                    fs.copyFileSync(srcFile, destFile);
                    totalCopied++;
                } else {
                    totalSkipped++;
                }
            });
        } catch (err) {
            console.error(`Error with ${file}:`, err.message);
        }
    });
});

console.log(`Done! Copied: ${totalCopied}, Skipped existing: ${totalSkipped}`);
destDirs.forEach(d => {
    console.log(`${d} now contains ${fs.readdirSync(d).length} files.`);
});
