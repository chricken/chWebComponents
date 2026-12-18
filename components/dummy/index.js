'use strict';

import template from './template.js';

class dummy extends HTMLElement {
    constructor(){
        super();
        this.root = this.attachShadow({ mode: 'closed' });
        this.root.append(template());

        // Container für Elemente, die währende der Laufzeit benötigt werden
        this.elements = {};
    }

    connectedCallback() {
        // console.log('dummy connected');
        this.mapping();
        this.appendEventListeners();
    }

    mapping({}={}){
        // Methode, um benötigte Element (z.B. zur Zuweisung von Eventlistenern und mehr) in die this.elements zu speichern
    }

    appendEventListeners({}={}){
        // Methode, um Eventlisteners zuzuweisen
    }

    init({}={}){

    }

    update({}={}){

    }
}

customElements.define('ch-dummy', dummy);