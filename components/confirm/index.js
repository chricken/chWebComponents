'use strict';

import { Modal } from '../modal/index.js';

class Confirm extends Modal {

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
        okText = 'OK',
        cancelText = 'Abbrechen',
        backgroundOpacity = 0.5,
        width = '400px'
    } = {}){
        super.init({
            title: '',
            content: `<div class="ch-confirm-body">${content}</div>
                      <div class="ch-confirm-footer">
                          <button type="button" class="ch-confirm-cancel">${cancelText}</button>
                          <button type="button" class="ch-confirm-ok">${okText}</button>
                      </div>`,
            backgroundOpacity,
            width,
            height: 'auto'
        });
        this.elements.okBtn = this.root.querySelector('.ch-confirm-ok');
        this.elements.cancelBtn = this.root.querySelector('.ch-confirm-cancel');
        this.elements.okBtn.addEventListener('click', () => this.handleOk());
        this.elements.cancelBtn.addEventListener('click', () => this.handleCancel());
    }

    handleOk(){
        super.close();
        this.dispatchEvent(new CustomEvent('ch-confirm-ok', {
            bubbles: true,
            composed: true
        }));
    }

    handleCancel(){
        super.close();
        this.dispatchEvent(new CustomEvent('ch-confirm-cancel', {
            bubbles: true,
            composed: true
        }));
    }

    update({
        content = null,
        okText = null,
        cancelText = null
    } = {}){
        if (content !== null) {
            const body = this.root.querySelector('.ch-confirm-body');
            if (body) body.innerHTML = content;
        }
        if (okText !== null) {
            const btn = this.root.querySelector('.ch-confirm-ok');
            if (btn) btn.textContent = okText;
        }
        if (cancelText !== null) {
            const btn = this.root.querySelector('.ch-confirm-cancel');
            if (btn) btn.textContent = cancelText;
        }
    }
}

customElements.define('ch-confirm', Confirm);
