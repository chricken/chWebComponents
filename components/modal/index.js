'use strict';

import template from './template.js';

export class Modal extends HTMLElement {

    constructor(){
        super();
        this.root = this.attachShadow({ mode: 'closed' });
        this.root.append(template());

        this.elements = {};
        this.isOpen = false;
    }

    connectedCallback() {
        this.mapping();
        this.appendEventListeners();
    }

    mapping(){
        this.elements.backdrop = this.root.querySelector('.ch-modal-backdrop');
        this.elements.modal = this.root.querySelector('.ch-modal');
        this.elements.title = this.root.querySelector('.ch-modal-title');
        this.elements.content = this.root.querySelector('.ch-modal-content');
        this.elements.closeBtn = this.root.querySelector('.ch-modal-close');
        this.elements.wrapper = this.root.querySelector('.ch-modal-wrapper');
    }

    appendEventListeners(){
        this.elements.closeBtn.addEventListener('click', () => this.close());
        this.elements.backdrop.addEventListener('click', () => this.close());
    }

    init({
        title = '',
        content = '',
        backgroundOpacity = 0.5,
        width = '500px',
        height = 'auto'
    } = {}){
        this.elements.title.innerHTML = title;
        this.elements.content.innerHTML = content;
        this.elements.backdrop.style.backgroundColor = `rgba(0, 0, 0, ${backgroundOpacity})`;
        this.elements.modal.style.width = width;
        this.elements.modal.style.height = height;
        this.open();
    }

    open(){
        this.isOpen = true;
        this.elements.wrapper.style.display = 'flex';
    }

    close(){
        this.isOpen = false;
        this.elements.wrapper.style.display = 'none';
        this.dispatchEvent(new CustomEvent('ch-modal-close', {
            bubbles: true,
            composed: true
        }));
    }

    update({
        title = null,
        content = null,
        backgroundOpacity = null,
        width = null,
        height = null
    } = {}){
        if (title !== null) this.elements.title.innerHTML = title;
        if (content !== null) this.elements.content.innerHTML = content;
        if (backgroundOpacity !== null) this.elements.backdrop.style.backgroundColor = `rgba(0, 0, 0, ${backgroundOpacity})`;
        if (width !== null) this.elements.modal.style.width = width;
        if (height !== null) this.elements.modal.style.height = height;
    }
}

customElements.define('ch-modal', Modal);
