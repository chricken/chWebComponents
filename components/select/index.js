'use strict';

import { Modal } from '../modal/index.js';

class Select extends Modal {

    constructor(){
        super();
        this.options = [];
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
        options = [],
        cancelText = 'Abbrechen',
        backgroundOpacity = 0.5,
        width = '400px'
    } = {}){
        this.options = options;
        super.init({
            title: '',
            content: `<div class="ch-select-options"></div>
                      <div class="ch-select-footer">
                          <button type="button" class="ch-select-cancel">${cancelText}</button>
                      </div>`,
            backgroundOpacity,
            width,
            height: 'auto'
        });
        this.renderOptions();
        this.elements.cancelBtn = this.root.querySelector('.ch-select-cancel');
        this.elements.cancelBtn.addEventListener('click', () => this.handleCancel());
    }

    renderOptions(){
        const container = this.root.querySelector('.ch-select-options');
        container.innerHTML = '';
        this.options.forEach((option, index) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'ch-select-option';
            btn.textContent = option;
            btn.addEventListener('click', () => this.handleSelect(index, option));
            container.append(btn);
        });
    }

    handleSelect(index, value){
        super.close();
        this.dispatchEvent(new CustomEvent('ch-select-option', {
            detail: { index, value },
            bubbles: true,
            composed: true
        }));
    }

    handleCancel(){
        super.close();
        this.dispatchEvent(new CustomEvent('ch-select-cancel', {
            bubbles: true,
            composed: true
        }));
    }

    update({
        options = null,
        cancelText = null
    } = {}){
        if (options !== null) {
            this.options = options;
            this.renderOptions();
        }
        if (cancelText !== null) {
            const btn = this.root.querySelector('.ch-select-cancel');
            if (btn) btn.textContent = cancelText;
        }
    }
}

customElements.define('ch-select', Select);
