import dom from '../helpers/dom.js';

const template = () => {

    const elTemplate = dom.create({
        cssClassName: 'ch-modal-wrapper'
    });

    // Hintergrund
    dom.create({
        cssClassName: 'ch-modal-backdrop',
        parent: elTemplate
    });

    // Modal-Container
    const elModal = dom.create({
        cssClassName: 'ch-modal',
        parent: elTemplate
    });

    // Header mit Titel und Schließen-Button
    const elHeader = dom.create({
        cssClassName: 'ch-modal-header',
        parent: elModal
    });

    dom.create({
        tagName: 'h2',
        cssClassName: 'ch-modal-title',
        parent: elHeader
    });

    dom.create({
        tagName: 'button',
        cssClassName: 'ch-modal-close',
        content: '&times;',
        type: 'button',
        parent: elHeader
    });

    // Content-Bereich
    dom.create({
        cssClassName: 'ch-modal-content',
        parent: elModal
    });

    // Styles laden
    let localURL = new URL(import.meta.url).pathname;
    let indexLastSlash = localURL.lastIndexOf('/');
    localURL = localURL.substring(0, indexLastSlash + 1);
    localURL += 'styles.css';
    dom.create({
        tagName: 'link',
        parent: elTemplate,
        attr: {
            rel: 'stylesheet',
            href: localURL
        }
    });

    return elTemplate;
}

export default template;
