import '../scss/main.scss';

// Bootstrap's collapse plugin powers the mobile navigation (data-bs-toggle="collapse").
// Importing it registers the data API; nothing else from Bootstrap's JS is needed.
import 'bootstrap/js/dist/collapse';

import {initShare} from './share.js';
import {initResponsiveEmbeds} from './embeds.js';

const ready = (fn) => {
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', fn, {once: true});
    } else {
        fn();
    }
};

ready(() => {
    initShare();
    initResponsiveEmbeds();
});
