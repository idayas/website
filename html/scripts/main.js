import {registerCodeblockComponent } from "./Components/codeblock.js"
import {registerBrowserComponent } from "./Components/browser.js"

const app = () => {
  registerCodeblockComponent()
  registerBrowserComponent()
}

document.addEventListener("DOMContentLoaded", app)
