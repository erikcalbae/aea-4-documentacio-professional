/** Doble de test de SpeechRecognition: permet simular veu i errors. */
export class FakeRecognition {
  static last = null

  constructor() {
    this.started = false
    this.aborted = false
    FakeRecognition.last = this
  }

  start() {
    this.started = true
    this.onstart?.()
  }

  stop() {
    this.started = false
    this.onend?.()
  }

  abort() {
    this.aborted = true
    this.started = false
  }

  speak(text, { isFinal = true } = {}) {
    const result = [{ transcript: text }]
    result.isFinal = isFinal
    this.onresult?.({ resultIndex: 0, results: [result] })
    if (isFinal) this.stop()
  }

  fail(errorCode) {
    this.onerror?.({ error: errorCode })
    this.onend?.()
  }
}
