import type { WidgetStrings } from '../i18n';

export const it: WidgetStrings = {
  // Trigger button & pull tab
  triggerLabel: 'Feedback',
  triggerAriaLabel: 'Segnala un errore o invia feedback',
  dismissButtonAriaLabel: 'Nascondi il pulsante di feedback',
  pullTabAriaLabel: 'Mostra il pulsante di feedback',
  dragHandleTitle: 'Trascina il pulsante di feedback',
  // Install prompt
  installRequiredTitle: 'Installazione necessaria',
  connectionErrorTitle: 'Errore di connessione',
  installRequiredMessage:
    'Per creare segnalazioni, BugDrop richiede l’installazione dell’app GitHub.',
  apiUnreachableMessage:
    'Impossibile contattare le API di BugDrop. Controlla la connessione o l’URL del tag script.',
  installApp: 'Installa l’app',
  // Welcome screen
  welcomeTitle: 'Condividi il tuo feedback',
  welcomeHeadline: 'Aiutaci a migliorare condividendo la tua opinione',
  welcomeBodyLine1: 'Segnala errori, proponi funzionalità o lascia un commento.',
  welcomeBodyLine2: 'Puoi anche includere screenshot con annotazioni.',
  getStarted: 'Inizia',
  // Feedback form
  feedbackFormTitle: 'Invia feedback',
  categoryLabel: 'Categoria',
  categoryBug: 'Errore',
  categoryFeature: 'Funzionalità',
  categoryQuestion: 'Domanda',
  nameLabel: 'Nome',
  namePlaceholder: 'Il tuo nome',
  emailLabel: 'Email',
  emailPlaceholder: 'nome@esempio.it',
  prefilledEmailDisclosure:
    'Questa email sarà inclusa nella segnalazione GitHub se la lasci qui. Puoi modificarla o cancellarla.',
  titleLabel: 'Titolo',
  titlePlaceholder: 'Breve descrizione del problema o del suggerimento',
  descriptionLabel: 'Descrizione',
  descriptionPlaceholder:
    'Aggiungi dettagli, passaggi per riprodurre il problema o altre informazioni...',
  screenshotAutoNote:
    'Questo sito allegherà uno screenshot dell’intera pagina all’invio, senza mostrare un’anteprima. Controlla che la pagina non contenga informazioni sensibili prima di inviare.',
  screenshotAutoRedactionNote:
    'Alcuni campi contrassegnati come privati dal sito potrebbero essere oscurati nelle pagine supportate, ma le informazioni sensibili non contrassegnate potrebbero comunque essere incluse.',
  screenshotRequiredNote: '📸 È necessario uno screenshot prima dell’invio.',
  includeScreenshotLabel: '📸 Includi uno screenshot',
  sendConsoleLogsLabel: 'Invia i log della console',
  // Uploads
  uploadsAriaLabel: 'Allegati',
  uploadFilesAriaLabel: 'Carica file',
  uploadButton: 'Carica',
  uploadTooMany: (max: number) =>
    `Puoi caricare fino a ${max} file. Rimuovi un file prima di aggiungerne un altro.`,
  uploadUnsupportedType:
    'Tipo di file non supportato. Carica un’immagine, un PDF o un breve video.',
  uploadTooLarge: (maxSize: string) => `Il file è troppo grande. Carica file fino a ${maxSize}.`,
  uploadReadError: 'Impossibile leggere il file. Provane un altro.',
  removeAttachmentAriaLabel: (name: string) => `Rimuovi ${name}`,
  // Common buttons
  closeDialog: 'Chiudi',
  cancel: 'Annulla',
  continueButton: 'Continua',
  submit: 'Invia',
  // Submission
  submittingTitle: 'Invio in corso...',
  creatingIssue: 'Creazione della segnalazione...',
  rateLimited: (minutes: number) =>
    `Troppi invii. Riprova tra ${minutes} ${minutes === 1 ? 'minuto' : 'minuti'}.`,
  submitFailedFallback: 'Impossibile inviare il feedback',
  networkError: 'Errore di rete. Controlla la connessione.',
  submissionFailedTitle: 'Invio non riuscito',
  submissionErrors: {
    INVALID_JSON: 'Richiesta non valida. Riprova.',
    INVALID_SUBMITTER: 'Controlla il nome o l’indirizzo email e riprova.',
    MISSING_REQUIRED_FIELDS: 'Sono necessari un repository e un titolo.',
    INVALID_APP_VERSION: 'Versione dell’app non valida. Contatta il gestore del sito.',
    INVALID_SCREENSHOT: 'Screenshot non valido. Acquisiscilo di nuovo.',
    SCREENSHOT_TOO_LARGE: 'Screenshot troppo grande. Acquisisci un’area più piccola.',
    INVALID_ATTACHMENT: 'Un allegato non è valido. Rimuovilo e riprova.',
    TOO_MANY_ATTACHMENTS: 'Troppi allegati. Rimuovi alcuni file.',
    UNSUPPORTED_ATTACHMENT_TYPE: 'Il tipo di un allegato non è supportato. Rimuovilo.',
    ATTACHMENT_TOO_LARGE: 'Un allegato è troppo grande. Rimuovilo.',
    INVALID_REPOSITORY: 'Repository non valido. Contatta il gestore del sito.',
    REPOSITORY_NOT_ALLOWED:
      'Questo repository non può ricevere feedback. Contatta il gestore del sito.',
    AUTH_REQUIRED:
      'Autorizzazione non riuscita. Ricarica la pagina o contatta il gestore del sito.',
    APP_NOT_INSTALLED: 'L’app GitHub non è installata per questo repository.',
    ISSUE_CREATION_FAILED: 'Impossibile creare la segnalazione. Riprova più tardi.',
  },
  tryAgain: 'Riprova',
  // Success modal
  successTitle: 'Feedback inviato!',
  issueCreated: (issueNumberHtml: string) => `La segnalazione ${issueNumberHtml} è stata creata.`,
  feedbackSubmittedMessage: 'Il tuo feedback è stato inviato correttamente.',
  viewOnGitHub: 'Visualizza su GitHub',
  done: 'Fine',
  // Screenshot options
  captureScreenshotTitle: 'Acquisisci uno screenshot',
  chooseWhatToCapture: 'Scegli cosa acquisire:',
  viewportRedactionWarning:
    'L’acquisizione dell’area visibile del browser non può oscurare automaticamente i campi privati. Usa Seleziona elemento per mantenere l’oscuramento automatico, oppure controlla e copri le aree sensibili prima di inviare.',
  redactionReviewNote:
    'Questo sito ha contrassegnato alcuni campi da oscurare. Controlla lo screenshot prima di inviare.',
  pageTooComplexViewportNote:
    'Questa pagina è troppo complessa per acquisire l’intera pagina o un’area. Acquisisci l’area visibile o seleziona un elemento specifico.',
  pageTooComplexElementNote:
    'Questa pagina è troppo complessa per acquisire l’intera pagina o un’area. Seleziona un elemento specifico.',
  fullPage: 'Pagina intera',
  viewportCaptureAlternative: 'Problemi con lo screenshot? Acquisisci l’area visibile',
  captureViewport: 'Acquisisci area visibile',
  selectArea: 'Seleziona area',
  selectElement: 'Seleziona elemento',
  skipScreenshot: 'Salta lo screenshot',
  // Element & area pickers
  areaPickerInstruction: 'Traccia una selezione intorno all’area da acquisire',
  areaPickerRedactionInstruction:
    'Traccia una selezione intorno all’area da acquisire. I campi privati contrassegnati potrebbero essere oscurati se inclusi.',
  elementPickerInstruction: 'Fai clic su un elemento per acquisirlo',
  elementPickerTouchInstruction: 'Tocca un elemento per acquisirlo',
  escToCancel: 'ESC per annullare',
  // Capture loading & failures
  capturingTitle: 'Acquisizione in corso...',
  capturingScreenshot: 'Acquisizione dello screenshot...',
  captureFailedTitle: 'Acquisizione non riuscita',
  captureFailedMessage:
    'Impossibile acquisire lo screenshot. La pagina potrebbe essere troppo complessa o il browser potrebbe applicare delle restrizioni.',
  chooseAnotherMethod: 'Scegli un altro metodo',
  maskFailureTitle: 'Oscuramento dei dati privati non riuscito',
  maskFailureMessage:
    'Impossibile oscurare automaticamente i campi privati. Per proteggere i tuoi dati, questo screenshot è stato scartato. Puoi comunque inviare il feedback senza screenshot.',
  continueWithoutScreenshot: 'Continua senza screenshot',
  // Annotation step
  reviewScreenshotTitle: 'Controlla lo screenshot',
  editScreenshotTitle: 'Modifica lo screenshot',
  reviewButton: 'Controlla',
  backToEdit: 'Modifica',
  reviewInstruction:
    'Controlla lo screenshot prima di inviare. Puoi tornare indietro per modificarlo.',
  retakeConfirmTitle: 'Acquisire di nuovo lo screenshot?',
  retakeConfirmMessage: 'Le modifiche apportate a questo screenshot andranno perse.',
  keepEditing: 'Continua a modificare',
  discardAndRetake: 'Scarta e acquisisci di nuovo',
  viewportRedactionUnavailableNote:
    'Non è stato possibile oscurare automaticamente i campi privati nell’acquisizione dell’area visibile del browser. Controlla e copri le aree sensibili prima di inviare.',
  redactionCountNote: (count: number) =>
    `${count} ${count === 1 ? 'elemento privato contrassegnato' : 'elementi privati contrassegnati'} da oscurare in questo screenshot. Controlla prima di inviare.`,
  redactionLimitationsNote:
    'BugDrop ha coperto solo i riquadri contrassegnati e misurati. Non esamina i pixel all’interno di contenuti incorporati o renderizzati come iframe, canvas, immagini, SVG, video, sfondi CSS o controlli personalizzati. Verifica che il riquadro nero copra completamente l’area sensibile prima di inviare, oppure ripeti l’acquisizione dopo aver contrassegnato un contenitore più grande.',
  annotationInstruction:
    'Verifica che non siano visibili informazioni sensibili prima di inviare. Copri le aree sensibili: l’oscuramento viene applicato in modo permanente all’immagine caricata.',
  selectedElementNote: (linkHtml: string) =>
    `Vuoi includere più contesto intorno all’elemento? Modifica ${linkHtml} nel tag script di BugDrop.`,
  toolDraw: 'Disegna',
  toolArrow: 'Freccia',
  toolRectangle: 'Rettangolo',
  toolRedact: 'Oscura',
  toolPan: 'Sposta',
  fitWidth: 'Adatta alla larghezza',
  viewControls: 'Controlli dello zoom',
  zoomIn: 'Ingrandisci',
  zoomOut: 'Riduci',
  resetView: 'Reimposta la vista',
  undo: 'Annulla modifica',
  retake: 'Acquisisci di nuovo',
  submitFeedback: 'Invia feedback',
  // Capture timeout
  captureTimeout: 'Tempo di acquisizione scaduto: la pagina potrebbe essere troppo complessa',
};
