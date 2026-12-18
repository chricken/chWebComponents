'use strict';

import { Modal } from '../modal/index.js';

class Prompt extends Modal {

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
        defaultText = '',
        backgroundOpacity = 0.5,
        width = '450px'
    } = {}){
        super.init({
            title: '',
            content: `<div class="ch-prompt-body">${content}</div>
                      <textarea class="ch-prompt-textarea">${defaultText}</textarea>
                      <div class="ch-prompt-footer">
                          <button type="button" class="ch-prompt-cancel">${cancelText}</button>
                          <button type="button" class="ch-prompt-ok">${okText}</button>
                      </div>`,
            backgroundOpacity,
            width,
            height: 'auto'
        });
        this.elements.textarea = this.root.querySelector('.ch-prompt-textarea');
        this.elements.okBtn = this.root.querySelector('.ch-prompt-ok');
        this.elements.cancelBtn = this.root.querySelector('.ch-prompt-cancel');
        this.elements.okBtn.addEventListener('click', () => this.handleOk());
        this.elements.cancelBtn.addEventListener('click', () => this.handleCancel());
    }

    handleOk(){
        const value = this.elements.textarea.value;
        super.close();
        this.dispatchEvent(new CustomEvent('ch-prompt-ok', {
            detail: { value },
            bubbles: true,
            composed: true
        }));
    }

    handleCancel(){
        super.close();
        this.dispatchEvent(new CustomEvent('ch-prompt-cancel', {
            bubbles: true,
            composed: true
        }));
    }

    update({
        content = null,
        okText = null,
        cancelText = null,
        defaultText = null
    } = {}){
        if (content !== null) {
            const body = this.root.querySelector('.ch-prompt-body');
            if (body) body.innerHTML = content;
        }
        if (okText !== null) {
            const btn = this.root.querySelector('.ch-prompt-ok');
            if (btn) btn.textContent = okText;
        }
        if (cancelText !== null) {
            const btn = this.root.querySelector('.ch-prompt-cancel');
            if (btn) btn.textContent = cancelText;
        }
        if (defaultText !== null) {
            const ta = this.root.querySelector('.ch-prompt-textarea');
            if (ta) ta.value = defaultText;
        }
    }
}

customElements.define('ch-prompt', Prompt);
