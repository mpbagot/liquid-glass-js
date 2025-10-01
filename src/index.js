import { Button } from "./button.js"
import { Container, refreshCanvas } from "./container.js"
import { updateAllGlassInstances, initializeControls } from './controls.js'

window.customElements.define('glass-container', Container, { extends: 'div' })
window.customElements.define('glass-button', Button, { extends: 'div' })

export {
  Button,
  Container,
  initializeControls,
  refreshCanvas,
  updateAllGlassInstances
}