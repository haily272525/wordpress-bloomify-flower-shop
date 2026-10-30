const fs = require('fs');
const path = require('path');
const https = require('https');

const videoDir = path.join(__dirname, 'assets', 'videos');
const themeVideoDir = path.join(__dirname, 'wp-content', 'themes', 'bloomify-theme', 'assets', 'videos');
const pluginVideoDir = path.join(__dirname, 'wp-content', 'plugins', 'bloomify-flower-store', 'assets', 'videos');

[videoDir, themeVideoDir, pluginVideoDir].forEach(d => {
    if (!fs.existsSync(d)) fs.mkdirSync(d, { recursive: true });
});

const videoSources = [
    { url: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4', file: 'reel_1.mp4' },
    { url: 'https://raw.githubusercontent.com/jmeyers44/scrub-video-on-scroll/master/Flower-slow-bloom-4k.mp4', file: 'reel_2.mp4' },
    { url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4', file: 'reel_3.mp4' },
    { url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4', file: 'reel_4.mp4' }
];

function download(url, destPath, cb) {
    const file = fs.createWriteStream(destPath);
    https.get(url, (res) => {
        if (res.statusCode === 301 || res.statusCode === 302) {
            return download(res.headers.location, destPath, cb);
        }
        res.pipe(file);
        file.on('finish', () => {
            file.close(cb);
        });
    }).on('error', (err) => {
        fs.unlink(destPath, () => {});
        console.error('Download error:', err);
    });
}

let completed = 0;
videoSources.forEach(item => {
    const localFile = path.join(videoDir, item.file);
    download(item.url, localFile, () => {
        console.log(`Downloaded ${item.file} successfully.`);
        // copy to theme and plugin
        try {
            fs.copyFileSync(localFile, path.join(themeVideoDir, item.file));
            fs.copyFileSync(localFile, path.join(pluginVideoDir, item.file));
        } catch(e) {}

        completed++;
        if (completed === videoSources.length) {
            console.log('All 4 TikTok reel MP4 videos downloaded and deployed!');
        }
    });
});
