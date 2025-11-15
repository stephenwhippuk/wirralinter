import { Modal, Dropdown, Tooltip, Popover, Collapse, Carousel, Offcanvas } from 'bootstrap'

export default defineNuxtPlugin(() => {
  return {
    provide: {
      bootstrap: {
        Modal,
        Dropdown,
        Tooltip,
        Popover,
        Collapse,
        Carousel,
        Offcanvas
      }
    }
  }
})