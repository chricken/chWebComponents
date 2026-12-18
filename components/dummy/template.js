import dom from '../helpers/dom.js';

const template = () => {
    const elTemplate = dom.create({
        cssClassName: "template"
    });

    dom.create({
        tagName: 'h2',
        content: 'Dummy',
        parent: elTemplate
    })

    // Aktuelle Adresse der JSDatei auslesen
    let localURL =  new URL(import.meta.url).pathname;

    // Dateiname der JS-Datei durch den Namen der CSS-Da tei ersetzen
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
    })

    // Zweimal, weil hoer noch eine Ebene höhe gegangen werden soll
    let allURL = localURL.substring(0, indexLastSlash);
    allURL = localURL.substring(0, indexLastSlash + 1);
    allURL += 'styles.css';
    dom.create({
        tagName: 'link',
        parent: elTemplate,
        attr: {
            rel: 'stylesheet',
            href: allURL
        }
    })

    return elTemplate;
}

export default template;