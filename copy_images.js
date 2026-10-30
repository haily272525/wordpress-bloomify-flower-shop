const fs = require('fs');
const path = require('path');

const dirs = [
    path.join(__dirname, 'assets', 'images'),
    path.join(__dirname, 'wp-content', 'plugins', 'bloomify-flower-store', 'assets', 'images'),
    path.join(__dirname, 'wp-content', 'themes', 'bloomify-theme', 'assets', 'images')
];

dirs.forEach(d => {
    if (!fs.existsSync(d)) {
        fs.mkdirSync(d, { recursive: true });
    }
});

const sources = [
    { src: 'C:/Users/LaptopK1/.gemini/antigravity/brain/52e51914-913d-4ad3-a4d9-3ff19685ac0e/.user_uploaded/media_1788904505069.png', dest: 'flower_1.png' },
    { src: 'C:/Users/LaptopK1/.gemini/antigravity/brain/52e51914-913d-4ad3-a4d9-3ff19685ac0e/.user_uploaded/media_1788904505246.png', dest: 'flower_2.png' },
    { src: 'C:/Users/LaptopK1/.gemini/antigravity/brain/52e51914-913d-4ad3-a4d9-3ff19685ac0e/.user_uploaded/media_1788904505267.png', dest: 'flower_3.png' },
    { src: 'C:/Users/LaptopK1/.gemini/antigravity/brain/52e51914-913d-4ad3-a4d9-3ff19685ac0e/.user_uploaded/media_1788904505270.png', dest: 'flower_4.png' },
    { src: 'C:/Users/LaptopK1/.gemini/antigravity/brain/52e51914-913d-4ad3-a4d9-3ff19685ac0e/.user_uploaded/media_1788904505279.png', dest: 'flower_5.png' }
];

sources.forEach(item => {
    dirs.forEach(d => {
        try {
            fs.copyFileSync(item.src, path.join(d, item.dest));
        } catch (err) {
            console.error(`Error copying to ${d}:`, err);
        }
    });
});

console.log('All flower images copied to preview, plugin, and theme asset directories!');
