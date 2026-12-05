import type { PrivacyPolicy } from './types';

export const privacyIt: PrivacyPolicy = {
  title: 'Informativa sulla Privacy — Damas Evolution',
  updatedLabel: 'Ultimo aggiornamento:',
  updatedDate: '5 dicembre 2026',
  intro: [
    'Questa Informativa sulla Privacy descrive come l\'app **Damas Evolution** ("app", "noi"), sviluppata da **Leankar.dev** ("Sviluppatore"), tratta le informazioni degli utenti. Si applica all\'app su Android e Windows e al sito web di Damas Evolution. Utilizzando l\'app o il sito web, accetti questa informativa.',
  ],
  sections: [
    {
      title: '1. Riepilogo',
      blocks: [
        {
          type: 'paragraph',
          text: 'Damas Evolution funziona senza registrazione e si può giocare offline. Lo Sviluppatore **non gestisce server e non raccoglie né riceve i tuoi dati personali**. Tutto ciò che il gioco stesso registra (cronologia delle partite e preferenze) resta esclusivamente sul tuo dispositivo.',
        },
        {
          type: 'paragraph',
          text: 'La versione per **Android** mostra annunci (banner e interstitial) forniti da **Unity LevelPlay** e da reti pubblicitarie partner, **solo se accetti** nella schermata di consenso. Quando ci sono annunci, questi fornitori possono raccogliere e trattare dati del tuo dispositivo secondo le proprie informative sulla privacy (sezione 4). Se rifiuti, il gioco funziona normalmente, solo senza annunci.',
        },
        {
          type: 'paragraph',
          text: 'Anche il sito web di Damas Evolution non raccoglie dati personali (vedi la sezione 7).',
        },
      ],
    },
    {
      title: '2. Dati che lo Sviluppatore NON raccoglie',
      blocks: [
        {
          type: 'list',
          items: [
            'Non richiediamo registrazione, accesso o account utente.',
            'Non raccogliamo nome, e-mail, telefono, posizione, contatti, foto, file o qualsiasi altro dato personale.',
            'Non utilizziamo servizi propri di analisi (analytics) né di segnalazione di arresti anomali.',
            'Lo Sviluppatore non riceve né conserva identificatori pubblicitari o identificatori del dispositivo. I fornitori di annunci descritti nella sezione 4 possono accedervi, solo se acconsenti.',
            'Non vendiamo, affittiamo né condividiamo informazioni personali con terzi.',
          ],
        },
      ],
    },
    {
      title: '3. Dati memorizzati localmente sul dispositivo',
      blocks: [
        {
          type: 'paragraph',
          text: "Per il funzionamento del gioco, l'app memorizza solo nell'archiviazione locale del tuo dispositivo:",
        },
        {
          type: 'list',
          items: [
            "**Cronologia delle partite:** modalità di gioco (contro l'IA o multiplayer locale), vincitore, numero totale di mosse, livello di difficoltà dell'IA e data/ora della partita. Questi dati alimentano la schermata delle statistiche.",
            "**Preferenze:** livello di difficoltà dell'IA, audio attivo/disattivo, utilizzo della scacchiera 3D e lingua.",
            '**Scelta sugli annunci (Android):** se hai accettato o rifiutato gli annunci e la versione del testo di consenso mostrato.',
          ],
        },
        {
          type: 'paragraph',
          text: "Questi dati **non lasciano mai il tuo dispositivo** per iniziativa dello Sviluppatore e non sono accessibili a quest'ultimo. Su Android, il sistema può includere questi dati nel backup automatico del dispositivo sul tuo account Google, in base alle tue impostazioni di backup; tale copia è gestita da Google e lo Sviluppatore non vi ha accesso.",
        },
      ],
    },
    {
      title: '4. Annunci e servizi di terze parti (Android)',
      blocks: [
        {
          type: 'list',
          items: [
            'Gli annunci sono mediati da **Unity LevelPlay** (Unity Technologies) e mostrati da reti pubblicitarie partner, tra cui **Unity Ads**. Lo Sviluppatore non controlla la raccolta effettuata da queste terze parti.',
            "Quando gli annunci sono attivi, l'app si connette a internet e questi fornitori possono raccogliere e trattare dati come l'identificatore pubblicitario di Android e altri identificatori del dispositivo e dell'app (ad esempio, l'ID del set di app), l'indirizzo IP e la posizione approssimativa stimata a partire da esso, informazioni sul dispositivo e sul sistema (incluso quali store di app sono installati), dati di diagnostica tecnica del servizio pubblicitario e dati sulla visualizzazione e sull'interazione con gli annunci (impressioni e clic). Usano questi dati per erogare e misurare gli annunci, per finalità di analisi, per proteggerli dalle frodi e garantirne la sicurezza e, se hai acconsentito, per personalizzarli.",
            'Il trattamento svolto da questi fornitori segue le loro politiche. Informativa sulla privacy di Unity (LevelPlay): https://unity.com/legal/privacy-policy',
            "Gli annunci possono aprire pagine di inserzionisti o store di app al di fuori dell'app.",
          ],
        },
      ],
    },
    {
      title: '5. Consenso e le tue scelte',
      blocks: [
        {
          type: 'list',
          items: [
            "La prima volta che apri l'app su Android, mostriamo una schermata che chiede il tuo consenso agli annunci e all'uso dei dati pubblicitari. Lo chiediamo a tutti gli utenti.",
            '**Se rifiuti**, gli annunci non vengono caricati, il servizio pubblicitario non viene nemmeno avviato e il gioco funziona normalmente.',
            '**Se accetti**, gli annunci iniziano a essere mostrati.',
            'Puoi cambiare questa scelta in qualsiasi momento in **Impostazioni > Annunci**. Quando la disattivi, gli annunci smettono subito di essere mostrati e il servizio pubblicitario non viene avviato nelle aperture successive; il servizio già avviato nella sessione in corso viene informato che il consenso è stato revocato e non viene più usato per mostrare annunci. La revoca del consenso non pregiudica il trattamento effettuato prima di essa.',
            'Se il testo del consenso cambia in modo rilevante, lo chiederemo di nuovo.',
            "Su Android puoi anche reimpostare o eliminare l'identificatore pubblicitario e limitare la personalizzazione degli annunci nelle impostazioni del dispositivo (di solito in Impostazioni > Privacy > Annunci, oppure Google > Annunci; il percorso varia in base al produttore).",
          ],
        },
      ],
    },
    {
      title: '6. Autorizzazioni e internet',
      blocks: [
        {
          type: 'paragraph',
          text: "L'app non richiede alcuna autorizzazione sensibile di Android (come fotocamera, microfono, posizione, contatti o archiviazione esterna). Su Android dichiara solo autorizzazioni comuni, la maggior parte aggiunte dall'SDK pubblicitario: accesso a internet e allo stato della rete (INTERNET e ACCESS_NETWORK_STATE), per mostrare gli annunci; l'autorizzazione dell'identificatore pubblicitario (AD_ID), che consente ai fornitori di annunci di accedere a tale identificatore se hai acconsentito; le autorizzazioni dei servizi pubblicitari di Android (ACCESS_ADSERVICES_ATTRIBUTION e ACCESS_ADSERVICES_TOPICS), che consentono a tali fornitori di usare le API di attribuzione e di argomenti di Privacy Sandbox quando il sistema le offre; e le autorizzazioni di esecuzione in background (WAKE_LOCK, FOREGROUND_SERVICE e RECEIVE_BOOT_COMPLETED), usate da componenti di pianificazione delle attività delle librerie incluse nell'app. Il gioco **non richiede internet** per essere giocato; internet è usato solo per gli annunci.",
        },
      ],
    },
    {
      title: '7. Sito web',
      blocks: [
        {
          type: 'paragraph',
          text: "Il sito web di Damas Evolution è statico. Non usa cookie, analytics, pubblicità né script di terze parti, non ha moduli né account e non ti chiede dati. Se scegli un tema chiaro o scuro, questa preferenza viene salvata solo nell'archiviazione locale del tuo browser e non ci viene mai inviata. Se ci scrivi per e-mail, usiamo il tuo indirizzo solo per risponderti.",
        },
        {
          type: 'paragraph',
          text: "Il sito web è servito da un provider di hosting di terze parti, che può registrare dati tecnici di accesso (come indirizzo IP, data e ora e pagina richiesta) nei propri log del server, per sicurezza e funzionamento. Non usiamo questi registri per identificare i visitatori; consulta l'informativa del provider per maggiori dettagli.",
        },
      ],
    },
    {
      title: '8. Link esterni',
      blocks: [
        {
          type: 'paragraph',
          text: "L'app e il sito web possono offrire link a siti di terzi, come il sito web dello Sviluppatore ({developerUrl}) e le pagine dell'app negli store di applicazioni, che si aprono nel browser del tuo dispositivo. Accedendovi, sei soggetto alle informative sulla privacy di quei siti, sui quali non abbiamo alcun controllo.",
        },
      ],
    },
    {
      title: '9. Minori',
      blocks: [
        {
          type: 'paragraph',
          text: "L'app è destinata a persone di **13 anni o più** e non è rivolta ai minori di 13 anni. Lo Sviluppatore non raccoglie consapevolmente dati di minori di 13 anni e il gioco stesso non raccoglie dati personali di alcun utente. In alcuni paesi l'età minima per prestare il consenso è superiore a 13 anni: se non hai ancora l'età per acconsentire nel tuo paese, chiedi l'autorizzazione a un genitore o tutore oppure rifiuta gli annunci. Se sei il tutore di un minore di 13 anni che ha usato l'app, contattaci (sezione 13) o cancella i dati dell'app.",
        },
      ],
    },
    {
      title: '10. Sicurezza',
      blocks: [
        {
          type: 'paragraph',
          text: "Poiché i dati del gioco restano sul dispositivo, la loro sicurezza dipende dalle protezioni del dispositivo stesso (blocco schermo, crittografia di sistema, ecc.). L'app non scrive password, token o informazioni sensibili nei log.",
        },
      ],
    },
    {
      title: '11. I tuoi diritti e la cancellazione dei dati',
      blocks: [
        {
          type: 'paragraph',
          text: "Puoi eliminare tutti i dati dell'app in qualsiasi momento. Poiché lo Sviluppatore non conserva dati sui server, non c'è nulla da eliminare da parte sua.",
        },
        {
          type: 'list',
          items: [
            "**Android:** cancella l'archiviazione dell'app (Impostazioni > App > Damas Evolution > Archiviazione > Cancella dati) oppure disinstalla l'app. Se il backup di Google è attivo, la copia di backup dei dati dell'app può essere gestita o eliminata nelle impostazioni di backup del tuo account Google.",
            "**Annunci:** revoca il consenso in Impostazioni > Annunci. I dati raccolti dai fornitori di annunci (sezione 4) non sono conservati dallo Sviluppatore; per questo, per richiedere **accesso, cancellazione od opposizione** su tali dati, usa i canali privacy di Unity descritti su https://unity.com/legal/privacy-policy (e, per i residenti negli USA, anche su https://unity.com/legal/do-not-sell-my-personal-information). Se hai bisogno di aiuto per trovare il canale giusto, scrivi a **{email}**. Puoi anche reimpostare o eliminare l'identificatore pubblicitario sul tuo dispositivo (sezione 5).",
          ],
        },
      ],
    },
    {
      title: '12. Modifiche a questa informativa',
      blocks: [
        {
          type: 'paragraph',
          text: "Potremmo aggiornare questa informativa periodicamente. La data dell'ultimo aggiornamento comparirà sempre all'inizio di questo documento. Le modifiche rilevanti saranno pubblicate su questa stessa pagina.",
        },
      ],
    },
    {
      title: '13. Contatti',
      blocks: [
        {
          type: 'paragraph',
          text: 'Domande su questa informativa: **{email}** · {developerUrl}',
        },
      ],
    },
  ],
};
