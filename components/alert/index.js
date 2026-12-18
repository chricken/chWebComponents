'use strict';

import { Modal } from '../modal/index.js';

class Alert extends Modal {

    constructor(){
        super();
    }

    connectedCallback() {
        super.connectedCallback();
        this.appendOwnStyles();
    }

    appendOwnStyles(){
        let localURL = new URL(import.meta.url).pathname;
        let indexLastSlash = localURL.lastIndexOf('/');
        localURL = localURL.substring(0, indexLastSlash + 1) + 'styles.css';
        const link = document.createElement('link');
        link.setAttribute('rel', 'stylesheet');
        link.setAttribute('href', localURL);
        this.root.append(link);
    }

    init({
        content = '',
        buttonText = 'OK',
        backgroundOpacity = 0.5,
        width = '400px'
    } = {}){
        super.init({
            title: '',
            content: `<div class="ch-alert-body">${content}</div>
                      <div class="ch-alert-footer">
                          <button type="button" class="ch-alert-btn">${buttonText}</button>
                      </div>`,
            backgroundOpacity,
            width,
            height: 'auto'
        });
        this.elements.alertBtn = this.root.querySelector('.ch-alert-btn');
        this.elements.alertBtn.addEventListener('click', () => this.close());
    }

    close(){
        const wasOpen = this.isOpen;
        super.close();
        if (wasOpen) {
            this.dispatchEvent(new CustomEvent('ch-alert-close', {
                bubbles: true,
                composed: true
            }));
        }
    }

    update({
        content = null,
        buttonText = null
    } = {}){
        if (content !== null) {
            const body = this.root.querySelector('.ch-alert-body');
            if (body) body.innerHTML = content;
        }
        if (buttonText !== null) {
            const btn = this.root.querySelector('.ch-alert-btn');
            if (btn) btn.textContent = buttonText;
        }
    }
}

customElements.define('ch-alert', Alert);
