const template = document.createElement('template')
template.innerHTML = `
<div>
  <div class="bubbles"></div>
  <slot></slot>
</div>
`

class CustomStyles extends HTMLElement {
  constructor() {
    super()
  }
}

customElements.define('custom-styles', CustomStyles)

class BrowserComponent extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' }).append(template.content.cloneNode(true))
  }

  connectedCallback() {
    const customStyles = this.querySelector('custom-styles');
    if (customStyles) {
      const style = document.createElement('style')
      // Make tags slotted, e.x. p => ::slotted(p)
      style.textContent = customStyles.textContent
        .replace(/(.*)\s*\{/g, '::slotted($1) {');
      this.shadowRoot.appendChild(style)
      console.log(style)
      customStyles.remove()
    }
  }
}

export const registerBrowserComponent = () => customElements.define('idayas-browser', BrowserComponent)
