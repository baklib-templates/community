import { Controller } from "@hotwired/stimulus"
import { marked } from "marked"

const renderer = new marked.Renderer()
const renderLink = renderer.link.bind(renderer)

renderer.link = function (token) {
  const href = token?.href || ""
  if (!href || href.startsWith("javascript:") || href.startsWith("data:")) {
    return token?.text || ""
  }
  const html = renderLink.call(this, token)
  return html.replace("<a ", '<a target="_blank" rel="noopener noreferrer" ')
}

marked.setOptions({
  renderer,
  gfm: true,
  breaks: true,
})

export default class extends Controller {
  static targets = ["content", "renderedContent"]

  connect() {
    const source = this.hasContentTarget ? this.contentTarget.textContent : this.element.textContent
    if ((source || "").trim()) this.renderContent()
  }

  contentTargetConnected(element) {
    element.markdownObserver = new MutationObserver(() => this.renderContent())
    element.markdownObserver.observe(element, { childList: true, subtree: true })
  }

  contentTargetDisconnected(element) {
    element.markdownObserver?.disconnect()
  }

  renderContent() {
    if (this.rendering) return
    this.rendering = true
    const source = this.hasContentTarget ? this.contentTarget.textContent : this.element.textContent
    const html = marked.parse(source || "")

    if (this.hasRenderedContentTarget) {
      this.renderedContentTarget.innerHTML = html
    } else {
      this.element.innerHTML = html
    }
    this.rendering = false
  }
}
