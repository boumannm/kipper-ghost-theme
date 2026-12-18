// Video embeds (YouTube, Vimeo, ...) come in with fixed width/height attributes.
// Give each iframe its own aspect ratio so it scales with the content column.
export function initResponsiveEmbeds() {
    const selector = [
        '.gh-content iframe[src*="youtube.com"]',
        '.gh-content iframe[src*="youtube-nocookie.com"]',
        '.gh-content iframe[src*="player.vimeo.com"]',
        '.gh-content iframe[src*="kickstarter.com"][src*="video.html"]',
        '.gh-content iframe[src*="dailymotion.com"]'
    ].join(',');

    for (const iframe of document.querySelectorAll(selector)) {
        const width = Number(iframe.getAttribute('width'));
        const height = Number(iframe.getAttribute('height'));
        if (width > 0 && height > 0) {
            iframe.style.aspectRatio = `${width} / ${height}`;
        }
        iframe.classList.add('is-responsive-embed');
    }
}
