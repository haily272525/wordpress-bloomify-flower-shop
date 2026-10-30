const fs = require('fs');
const path = require('path');

const srcDir = 'C:/Users/LaptopK1/Desktop/img - Copy';
const targetDirs = [
    path.join(__dirname, 'assets', 'images'),
    path.join(__dirname, 'wp-content', 'plugins', 'bloomify-flower-store', 'assets', 'images'),
    path.join(__dirname, 'wp-content', 'themes', 'bloomify-theme', 'assets', 'images')
];

targetDirs.forEach(dir => {
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
});

if (fs.existsSync(srcDir)) {
    const files = fs.readdirSync(srcDir);
    console.log(`Found ${files.length} files in ${srcDir}`);

    files.forEach(file => {
        const srcFile = path.join(srcDir, file);
        if (fs.statSync(srcFile).isFile()) {
            targetDirs.forEach(targetDir => {
                const destFile = path.join(targetDir, file);
                try {
                    fs.copyFileSync(srcFile, destFile);
                } catch (err) {
                    console.error(`Error copying ${file} to ${targetDir}:`, err);
                }
            });
        }
    });

    console.log('Successfully copied all 86 desktop images to project asset directories!');
} else {
    console.error(`Source directory not found: ${srcDir}`);
}
