# Control per Veu amb Vue 3, Vuetify i Testing

> **Activitat 4:** Documentació Professional d'un Projecte  
> **Projecte documentat:** AEA 3 — Control per Veu amb Vue 3, Vuetify i Testing  
> **Cicle:** Desenvolupament d'Aplicacions Multiplataforma (DAM 2)  
> **Mòdul:** Desenvolupament d'Interfícies  
> **Autor:** Erik Calvo Baeza (`erikcalbae`)

---

## 1. Descripció del Projecte

Aquest projecte és una aplicació web desenvolupada amb **Vue 3** i **Vuetify** que permet controlar elements de la interfície mitjançant ordres de veu utilitzant la **Web Speech API** del navegador.

L'aplicació escolta una frase en català (`ca-ES`), la processa a través d'una funció d'anàlisi de comandes i actualitza la interfície de manera reactiva: canvia el missatge principal, modifica el color de la targeta, alterna entre mode clar i mode fosc o mostra avisos si la comanda no es reconeix.

A més del funcionament real amb micròfon, el projecte incorpora una bateria de **proves automàtiques** (unitàries, de components i End-to-End) que simulen el reconeixement de veu mitjançant un doble de test, cosa que permet verificar tot el flux de l'aplicació sense necessitat de parlar ni activar el micròfon físic.

---

## 2. Tecnologies Utilitzades

- **Vue 3** (`^3.5.47`): Framework progressiu de JavaScript amb Composition API (`<script setup>`) i composables personalitzats (`useSpeechRecognition`).
- **Vuetify** (`^4.4.0`): Llibreria de components d'interfície basada en Material Design (`v-card`, `v-btn`, `v-icon`, `v-alert`, `v-snackbar` i gestió de temes amb `useTheme`).
- **Material Design Icons (@mdi/font)** (`^7.4.47`): Conjunt d'icones utilitzades per indicar l'estat del micròfon.
- **Vite** (`^8.4.3`): Eina de desenvolupament i compilació per a aplicacions web modernes.
- **Web Speech API**: API nativa del navegador (`SpeechRecognition` / `webkitSpeechRecognition`) per al reconeixement de veu en temps real.
- **Vitest** (`^5.1.2`), **@vue/test-utils** (`^2.6.0`) i **happy-dom** (`^21.0.4`): Entorn per a proves unitàries i de components.
- **Playwright** (`^1.66.0`): Eina per a proves d'acceptació End-to-End (E2E) en navegador Chromium.

---

## 3. Instruccions d'Instal·lació i Execució en Local

### Requisits Previs

Abans de posar en marxa el projecte, assegura't de tenir instal·lat:

- **Node.js** (versió 20 o superior) i **npm**. Pots comprovar-ho amb:
  ```bash
  node -v
  npm -v
  ```
- **Git** per clonar el repositori.
- **Google Chrome** o **Microsoft Edge** (necessaris per utilitzar la Web Speech API real amb micròfon) i connexió a Internet.

### Pas 1: Clonar el repositori

```bash
git clone https://github.com/erikcalbae/aea-4-documentacio-professional.git
cd aea-4-documentacio-professional
```

### Pas 2: Instal·lar les dependències

```bash
npm install
```

### Pas 3: Executar el servidor de desenvolupament

```bash
npm run dev
```

Un cop arrencat el servidor, Vite mostrarà l'adreça local al terminal (habitualment `http://localhost:5173`). Obre aquesta adreça a Chrome o Edge i concedeix el permís del micròfon quan el navegador ho sol·liciti.

### Pas 4: Compilar per a producció (opcional)

```bash
npm run build
```

Els fitxers generats es guardaran a la carpeta `dist/`. També pots previsualitzar la versió compilada amb `npm run preview`.

---

## 4. Descripció de l'Ús Bàsic de l'Aplicació

La interfície es compon d'una targeta central titulada **Control per Veu** amb una icona de micròfon, un indicador d'estat, el missatge de resposta i el botó **Escolta**.

1. **Iniciar l'escolta:** Prem el botó **Escolta**. Si és la primera vegada, el navegador demanarà permís per accedir al micròfon.
2. **Parlar:** Mentre el sistema escolta, la icona del micròfon es posa en vermell amb una animació, l'estat canvia a *Escoltant...* i es mostra en temps real el text provisional (*Detectant: ...*).
3. **Execució de la comanda:** En acabar la frase, l'aplicació interpreta el text i aplica l'acció corresponent.

### Comandes de veu disponibles

| Frase o paraula clau | Acció a la interfície |
| --- | --- |
| `saluda` | Mostra *"Hola! Benvingut a l'aplicació."* i canvia la targeta a color verd (`success`). |
| `ajuda` | Mostra *"Aquesta és una prova de concepte."* amb color informatiu (`info`). |
| `esborra` o `borrar` | Restaura el missatge inicial (*"Prem el botó per començar..."*) i el color primari. |
| `mode fosc` | Activa el tema fosc de Vuetify i mostra *"Mode fosc activat."*. |
| `mode clar` | Torna al tema clar de Vuetify i mostra *"Mode clar activat."*. |
| Qualsevol altra frase | Mostra un avís de comanda no reconeguda i una barra d'error vermella (`v-snackbar`) durant 3 segons. |

### Gestió d'errors

- Si el navegador no és compatible amb la Web Speech API (per exemple, Firefox sense suport natiu), es mostra una alerta d'error indicant que cal utilitzar Chrome o Edge i el botó **Escolta** queda deshabilitat.
- Si es produeix un error de micròfon o de permisos, el missatge d'error apareix dins la mateixa targeta.

---

## 5. Proves Automàtiques

El projecte inclou tests unitaris, de components i E2E. Totes les proves utilitzen un micròfon simulat per evitar dependències de maquinari o connexió externa.

- **Executar proves unitàries i de components (Vitest):**
  ```bash
  npx vitest run
  ```
- **Obrir la interfície visual de Vitest:**
  ```bash
  npm run test:ui
  ```
- **Executar proves End-to-End (Playwright):**
  ```bash
  npx playwright install chromium
  npm run test:e2e
  ```
- **Obrir la interfície visual de Playwright:**
  ```bash
  npm run test:e2e:ui
  ```

---

## 6. Estructura del Projecte

```text
aea-4-documentacio-professional/
├── docs/
│   └── evidencies/
│       └── mode-fosc.png               # Captura del mode fosc generada per Playwright
├── e2e/                                # Proves End-to-End amb Playwright
│   ├── fake-speech.js
│   ├── helpers.js
│   ├── repte.spec.js
│   └── voice.spec.js
├── public/                             # Recursos estàtics
├── src/
│   ├── components/
│   │   └── VoiceCommander.vue          # Component principal de la interfície
│   ├── composables/
│   │   └── useSpeechRecognition.js     # Composable per gestionar la Web Speech API
│   ├── plugins/
│   │   └── vuetify.js                  # Configuració de Vuetify i tema per defecte
│   ├── utils/
│   │   └── parseCommand.js             # Funció pura d'anàlisi de comandes
│   ├── App.vue                         # Component arrel
│   └── main.js                         # Punt d'entrada de l'aplicació
├── tests/
│   ├── components/
│   │   └── VoiceCommander.test.js      # Tests del component amb Vuetify
│   ├── helpers/
│   │   └── FakeRecognition.js          # Doble de test per simular el micròfon
│   ├── unit/
│   │   ├── parseCommand.test.js        # Tests unitaris de parseCommand
│   │   └── useSpeechRecognition.test.js # Tests unitaris del composable
│   └── setup.js
├── index.html                          # Plantilla HTML principal
├── manual_usuari.html                  # Codi font HTML del manual d'usuari
├── MANUAL_USUARI.pdf                   # Manual d'usuari final (1 pàgina)
├── package.json                        # Dependències i scripts del projecte
├── playwright.config.js                # Configuració de Playwright
├── vite.config.js                      # Configuració de Vite i Vitest
└── README.md                           # Documentació tècnica del projecte
```

---

## 7. Manual d'Usuari

Per a usuaris finals no tècnics, s'ha preparat una guia senzilla en format PDF d'una sola pàgina:

- [Consultar o descarregar MANUAL_USUARI.pdf](./MANUAL_USUARI.pdf)

---

## 8. Autor i Dades Acadèmiques

- **Alumne:** Erik Calvo Baeza
- **GitHub:** [@erikcalbae](https://github.com/erikcalbae)
- **Cicle Formatiu:** Desenvolupament d'Aplicacions Multiplataforma (DAM) — 2n Curs
- **Mòdul:** Desenvolupament d'Interfícies
- **Activitat:** Activitat 4 — Documentació Professional d'un Projecte
- **Curs Acadèmic:** 2026 - 2027
