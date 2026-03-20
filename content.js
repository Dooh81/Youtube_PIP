// YouTube PiP Button Logic - Final Polish Version
console.log('[YouTube PiP] Script running.');

function addPiPButtonToPlayer() {
    // 1. Find the right controls area (where settings, fullscreen etc. are)
    const controls = document.querySelector('.ytp-right-controls');
    
    if (!controls) return;
    if (document.getElementById('youtube-pip-button')) return;

    // 2. Create the button
    const pipButton = document.createElement('button');
    pipButton.id = 'youtube-pip-button';
    pipButton.className = 'ytp-button';
    pipButton.title = 'Picture in Picture';
    pipButton.setAttribute('aria-label', 'Picture in Picture');
    
    // PiP Icon (SVG) - Standard YouTube style
    pipButton.innerHTML = `
        <svg height="100%" version="1.1" viewBox="0 0 36 36" width="100%">
            <path d="M25,17 L17,17 L17,23 L25,23 L25,17 Z M29,25 L29,11 C29,9.9 28.1,9 27,9 L9,9 C7.9,9 7,9.9 7,11 L7,25 C7,26.1 7.9,27 9,27 L27,27 C28.1,27 29,26.1 29,25 Z M27,25 L9,25 L9,11 L27,11 L27,25 Z" fill="#fff"></path>
        </svg>
    `;

    // 3. Click handler
    pipButton.onclick = async (e) => {
        e.preventDefault();
        e.stopPropagation();
        const video = document.querySelector('video.html5-main-video') || document.querySelector('video');
        if (!video) return;
        try {
            if (document.pictureInPictureElement) await document.exitPictureInPicture();
            else await video.requestPictureInPicture();
        } catch (error) {
            console.error('[YouTube PiP] Error:', error);
        }
    };

    // 4. Place it at the very beginning of the bottom-right controls group
    controls.prepend(pipButton);
    console.log('[YouTube PiP] Button prepended to bottom-right menu.');
}

// Watch for player being loaded (MutationObserver)
const observer = new MutationObserver(addPiPButtonToPlayer);
observer.observe(document.body, { childList: true, subtree: true });

// Check periodically in case observation misses dynamic player load
setInterval(addPiPButtonToPlayer, 2000);

// Initial check
addPiPButtonToPlayer();
