const fs = require('fs');
const path = require('path');

const srcDir = 'C:/Users/LaptopK1/Documents/vdxongkhoinghiepsexoa';
const targetDirs = [
    path.join(__dirname, 'assets', 'videos'),
    path.join(__dirname, 'wp-content', 'plugins', 'bloomify-flower-store', 'assets', 'videos'),
    path.join(__dirname, 'wp-content', 'themes', 'bloomify-theme', 'assets', 'videos'),
    'C:/Users/LaptopK1/Desktop/wordpress-bloomify-flower-shop/assets/videos'
];

targetDirs.forEach(dir => {
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
});

const videoFiles = [
    { srcName: 'Bó hoa pastel nhẹ nhàng.mp4', destName: 'user_reel_1.mp4' },
    { srcName: 'Mix các lại hoa độc đáo.mp4', destName: 'user_reel_2.mp4' },
    { srcName: 'Các bó hoa đẹp nhất hôm nay.mp4', destName: 'user_reel_3.mp4' },
    { srcName: 'Hoa hồng đỏ kiêu sa.mp4', destName: 'user_reel_4.mp4' }
];

videoFiles.forEach(item => {
    const srcFile = path.join(srcDir, item.srcName);
    if (fs.existsSync(srcFile)) {
        targetDirs.forEach(targetDir => {
            const destFile = path.join(targetDir, item.destName);
            try {
                fs.copyFileSync(srcFile, destFile);
                console.log(`Copied ${item.srcName} -> ${destFile}`);
            } catch (err) {
                console.error(`Error copying ${item.srcName}:`, err);
            }
        });
    } else {
        console.error(`File not found: ${srcFile}`);
    }
});

console.log('Successfully synced all renamed videos!');
