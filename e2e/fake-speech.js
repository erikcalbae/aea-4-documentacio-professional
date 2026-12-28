// Web Speech API falsa injectada abans de carregar l’aplicació.
class FakeSpeechRecognition {
  constructor() {
    window.__recognition = this
  }
  start() { this.onstart?.() }
  stop() { this.onend?.() }
  abort() {}
}

window.SpeechRecognition = FakeSpeechRecognition
window.webkitSpeechRecognition = FakeSpeechRecognition

window.__speak = (text) => {
  const result = [{ transcript: text }]
  result.isFinal = true
  window.__recognition.onresult?.({ resultIndex: 0, results: [result] })
  window.__recognition.onend?.()
}
