// happy-dom no implementa visualViewport, que necessiten els overlays de Vuetify.
if (!globalThis.visualViewport) {
  const viewport = new EventTarget()
  Object.assign(viewport, {
    width: 1024, height: 768, scale: 1,
    offsetLeft: 0, offsetTop: 0, pageLeft: 0, pageTop: 0
  })
  globalThis.visualViewport = viewport
}
