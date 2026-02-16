class CodeblockComponent extends HTMLElement {
  escapeHtml(text) {
    return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
  }

  formatText(text) {
    let spacesToRemove = 0;
    let finalText = text.split("\n").filter(line => line.trim().length > 0).map(line => {
      if (spacesToRemove == 0) {
        spacesToRemove = line.search(/\S|$/)
      }
      return this.escapeHtml(line.slice(spacesToRemove, line.length))
    })

    return finalText.join("\n")
  }

  connectedCallback() {
    const filename = this.getAttribute('filename')
    const text = this.formatText(this.innerHTML)
    this.innerHTML = ``

    const title = document.createElement('p')

    title.classList.add('title')
    title.innerText = filename

    const pre = document.createElement('pre')
    const code = document.createElement('code')

    code.innerHTML = text;
    pre.append(code)

    this.append(title)
    this.append(pre)
    

  }
}

export const registerCodeblockComponent = () => customElements.define('idayas-codeblock', CodeblockComponent)
