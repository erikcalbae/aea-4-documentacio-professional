import { ref, getCurrentScope, onScopeDispose } from 'vue'

export function useSpeechRecognition(options = {}) {
  const {
    lang = 'ca-ES',
    onFinalResult = () => {},
    Recognition = globalThis.SpeechRecognition || globalThis.webkitSpeechRecognition
  } = options

  // 1. Estat reactiu propi de cada crida al composable.
  const isListening = ref(false)
  const transcript = ref('')
  const interimTranscript = ref('')
  const error = ref(null)
  const isSupported = Boolean(Recognition)

  if (!isSupported) {
    error.value = 'not-supported'
    return { isSupported, isListening, transcript, interimTranscript, error, start: () => {}, stop: () => {} }
  }

  // 2. Recurs extern: el reconeixement de veu del navegador.
  const recognition = new Recognition()
  recognition.lang = lang
  recognition.continuous = false
  recognition.interimResults = true

  // 3. Els esdeveniments del navegador actualitzen l'estat reactiu.
  recognition.onstart = () => {
    isListening.value = true
    error.value = null
    interimTranscript.value = ''
    console.log('Micròfon obert. Comença a parlar...')
  }

  recognition.onaudiostart = () => console.log('Àudio detectat (hardware actiu)')
  recognition.onsoundstart = () => console.log('So detectat (soroll ambient o veu)')

  recognition.onend = () => {
    isListening.value = false
    interimTranscript.value = ''
    console.log('Escolta finalitzada.')
  }

  recognition.onerror = (event) => {
    isListening.value = false
    error.value = event.error
    console.error('Error Speech API:', event.error)
  }

  recognition.onresult = (event) => {
    let finalChunk = ''
    let interimChunk = ''

    for (let i = event.resultIndex; i < event.results.length; i++) {
      const result = event.results[i]
      if (result.isFinal) finalChunk += result[0].transcript
      else interimChunk += result[0].transcript
    }

    interimTranscript.value = interimChunk
    if (finalChunk) {
      transcript.value = finalChunk
      // El callback s'executa també si es repeteix la mateixa frase.
      onFinalResult(finalChunk)
    }
  }

  // 4. En acabar l'scope del component, alliberem el micròfon.
  if (getCurrentScope()) {
    onScopeDispose(() => recognition.abort())
  }

  // 5. API pública del composable.
  const start = () => recognition.start()
  const stop = () => recognition.stop()

  return { isSupported, isListening, transcript, interimTranscript, error, start, stop }
}
