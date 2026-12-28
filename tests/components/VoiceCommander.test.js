import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import VoiceCommander from '@/components/VoiceCommander.vue'
import { FakeRecognition } from '../helpers/FakeRecognition'

function mountComponent(options = {}) {
  const vuetify = createVuetify({ components, directives, theme: { defaultTheme: 'light' } })
  const wrapper = mount(VoiceCommander, {
    attachTo: options.attachTo,
    global: { plugins: [vuetify] }
  })
  return { wrapper, vuetify }
}

describe('VoiceCommander', () => {
  beforeEach(() => {
    vi.stubGlobal('webkitSpeechRecognition', FakeRecognition)
    vi.spyOn(console, 'log').mockImplementation(() => {})
    vi.spyOn(console, 'error').mockImplementation(() => {})
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
    document.body.innerHTML = ''
  })

  it('mostra l’estat inicial', () => {
    const { wrapper } = mountComponent()
    expect(wrapper.get('[data-testid="status"]').text()).toBe('En espera')
    expect(wrapper.get('[data-testid="ui-message"]').text()).toBe('Prem el botó per començar...')
    wrapper.unmount()
  })

  it('en prémer Escolta comença a escoltar i desactiva el botó', async () => {
    const { wrapper } = mountComponent()
    await wrapper.get('[data-testid="listen-btn"]').trigger('click')
    expect(FakeRecognition.last.started).toBe(true)
    expect(wrapper.get('[data-testid="status"]').text()).toBe('Escoltant...')
    expect(wrapper.get('[data-testid="listen-btn"]').attributes('disabled')).toBeDefined()
    wrapper.unmount()
  })

  it('mostra el text intermig mentre parlem', async () => {
    const { wrapper } = mountComponent()
    await wrapper.get('[data-testid="listen-btn"]').trigger('click')
    FakeRecognition.last.speak('salu', { isFinal: false })
    await wrapper.vm.$nextTick()
    expect(wrapper.get('[data-testid="interim"]').text()).toBe('Detectant: salu')
    wrapper.unmount()
  })

  it('respon a la comanda saluda', async () => {
    const { wrapper } = mountComponent()
    await wrapper.get('[data-testid="listen-btn"]').trigger('click')
    FakeRecognition.last.speak('Saluda')
    await wrapper.vm.$nextTick()
    expect(wrapper.get('[data-testid="ui-message"]').text()).toContain('Hola!')
    expect(wrapper.get('[data-testid="card"]').classes()).toContain('text-success')
    wrapper.unmount()
  })

  it('mostra l’error si el micròfon no detecta veu', async () => {
    const { wrapper } = mountComponent()
    await wrapper.get('[data-testid="listen-btn"]').trigger('click')
    FakeRecognition.last.fail('no-speech')
    await wrapper.vm.$nextTick()
    expect(wrapper.get('[data-testid="error"]').text()).toContain('no-speech')
    wrapper.unmount()
  })

  it('esborra el missatge i restaura el color inicial', async () => {
    const { wrapper } = mountComponent()
    await wrapper.get('[data-testid="listen-btn"]').trigger('click')
    FakeRecognition.last.speak('saluda')
    await wrapper.vm.$nextTick()
    await wrapper.get('[data-testid="listen-btn"]').trigger('click')
    FakeRecognition.last.speak('esborra')
    await wrapper.vm.$nextTick()
    expect(wrapper.get('[data-testid="ui-message"]').text()).toBe('Prem el botó per començar...')
    expect(wrapper.get('[data-testid="card"]').classes()).toContain('text-primary')
    wrapper.unmount()
  })

  it('canvia el tema fosc i clar amb comandes de veu', async () => {
    const { wrapper, vuetify } = mountComponent()
    await wrapper.get('[data-testid="listen-btn"]').trigger('click')
    FakeRecognition.last.speak('Mode fosc.')
    await wrapper.vm.$nextTick()
    expect(vuetify.theme.global.name.value).toBe('dark')
    await wrapper.get('[data-testid="listen-btn"]').trigger('click')
    FakeRecognition.last.speak('Mode clar.')
    await wrapper.vm.$nextTick()
    expect(vuetify.theme.global.name.value).toBe('light')
    wrapper.unmount()
  })

  it('mostra la snackbar vermella amb la comanda no reconeguda', async () => {
    const { wrapper } = mountComponent({ attachTo: document.body })
    await wrapper.get('[data-testid="listen-btn"]').trigger('click')
    FakeRecognition.last.speak('obre la finestra')
    await vi.waitFor(() => {
      const snackbar = document.body.querySelector('[data-testid="error-snackbar"]')
      expect(snackbar).not.toBeNull()
      expect(snackbar.textContent).toContain('obre la finestra')
      expect(snackbar.querySelector('.v-snackbar__wrapper').className).toContain('bg-error')
    })
    wrapper.unmount()
  })
})
