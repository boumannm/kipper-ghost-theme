// Share bar below posts: a native share button (where the browser supports it)
// and a copy-link button. The social share links are plain links and need no JS.
export function initShare() {
    for (const bar of document.querySelectorAll('[data-share]')) {
        const url = bar.dataset.shareUrl || window.location.href;
        const title = bar.dataset.shareTitle || document.title;

        const nativeButton = bar.querySelector('[data-share-native]');
        if (nativeButton && typeof navigator.share === 'function') {
            nativeButton.hidden = false;
            nativeButton.addEventListener('click', async () => {
                try {
                    await navigator.share({title, url});
                } catch {
                    // The reader closed the share sheet; nothing to do.
                }
            });
        }

        const copyButton = bar.querySelector('[data-share-copy]');
        if (copyButton && navigator.clipboard) {
            const label = copyButton.querySelector('[data-share-copy-label]');
            const original = label?.textContent;
            copyButton.hidden = false;
            copyButton.addEventListener('click', async () => {
                try {
                    await navigator.clipboard.writeText(url);
                    if (label) {
                        label.textContent = copyButton.dataset.copiedText || 'Copied';
                        setTimeout(() => {
                            label.textContent = original;
                        }, 2000);
                    }
                } catch {
                    window.prompt('Copy this link', url);
                }
            });
        }
    }
}
