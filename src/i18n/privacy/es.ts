import type { PrivacyPolicy } from './types';

export const privacyEs: PrivacyPolicy = {
  title: 'Política de Privacidad — Damas Evolution',
  updatedLabel: 'Última actualización:',
  updatedDate: '5 de diciembre de 2026',
  intro: [
    'Esta Política de Privacidad describe cómo la aplicación **Damas Evolution** ("app", "nosotros"), desarrollada por **Leankar.dev** ("Desarrollador"), trata la información de los usuarios. Se aplica a la app en Android y Windows y al sitio web de Damas Evolution. Al usar la app o el sitio web, aceptas esta política.',
  ],
  sections: [
    {
      title: '1. Resumen',
      blocks: [
        {
          type: 'paragraph',
          text: 'Damas Evolution funciona sin registro y se puede jugar sin conexión. El Desarrollador **no mantiene servidores y no recopila ni recibe tus datos personales**. Todo lo que el propio juego registra (historial de partidas y preferencias) permanece exclusivamente en tu dispositivo.',
        },
        {
          type: 'paragraph',
          text: 'La versión para **Android** muestra anuncios (banner e intersticial) proporcionados por **Unity LevelPlay** y por redes publicitarias asociadas, **solo si aceptas** en la pantalla de consentimiento. Cuando hay anuncios, estos proveedores pueden recopilar y tratar datos de tu dispositivo según sus propias políticas de privacidad (sección 4). Si rechazas, el juego funciona con normalidad, solo que sin anuncios.',
        },
        {
          type: 'paragraph',
          text: 'El sitio web de Damas Evolution tampoco recopila datos personales (véase la sección 7).',
        },
      ],
    },
    {
      title: '2. Datos que el Desarrollador NO recopila',
      blocks: [
        {
          type: 'list',
          items: [
            'No exigimos registro, inicio de sesión ni cuenta de usuario.',
            'No recopilamos nombre, correo electrónico, teléfono, ubicación, contactos, fotos, archivos ni ningún otro dato personal.',
            'No utilizamos servicios propios de análisis (analytics) ni de informes de fallos.',
            'El Desarrollador no recibe ni almacena identificadores de publicidad ni identificadores del dispositivo. Los proveedores de anuncios descritos en la sección 4 pueden acceder a ellos, solo si consientes.',
            'No vendemos, alquilamos ni compartimos información personal con terceros.',
          ],
        },
      ],
    },
    {
      title: '3. Datos almacenados localmente en el dispositivo',
      blocks: [
        {
          type: 'paragraph',
          text: 'Para el funcionamiento del juego, la app guarda únicamente en el almacenamiento local de tu dispositivo:',
        },
        {
          type: 'list',
          items: [
            '**Historial de partidas:** modo de juego (contra la IA o multijugador local), ganador, número total de jugadas, nivel de dificultad de la IA y fecha/hora de la partida. Estos datos alimentan la pantalla de estadísticas.',
            '**Preferencias:** nivel de dificultad de la IA, sonido activado/desactivado, uso del tablero 3D e idioma.',
            '**Elección sobre anuncios (Android):** si aceptaste o rechazaste los anuncios y la versión del texto de consentimiento mostrado.',
          ],
        },
        {
          type: 'paragraph',
          text: 'Estos datos **nunca salen de tu dispositivo** por iniciativa del Desarrollador y no son accesibles para él. En Android, el sistema puede incluir estos datos en la copia de seguridad automática del dispositivo en tu cuenta de Google, según tus ajustes de copia de seguridad; esa copia la gestiona Google y el Desarrollador no tiene acceso a ella.',
        },
      ],
    },
    {
      title: '4. Anuncios y servicios de terceros (Android)',
      blocks: [
        {
          type: 'list',
          items: [
            'Los anuncios están intermediados por **Unity LevelPlay** (Unity Technologies) y los muestran redes publicitarias asociadas, entre ellas **Unity Ads**. El Desarrollador no controla la recopilación que hacen estos terceros.',
            'Cuando los anuncios están activos, la app se conecta a internet y estos proveedores pueden recopilar y tratar datos como el identificador de publicidad de Android y otros identificadores del dispositivo y de la app (por ejemplo, el ID del conjunto de apps), la dirección IP y la ubicación aproximada estimada a partir de ella, información del dispositivo y del sistema (incluidas las tiendas de aplicaciones instaladas), datos de diagnóstico técnico del servicio de anuncios y datos sobre la visualización y la interacción con los anuncios (impresiones y clics). Usan estos datos para entregar y medir los anuncios, con fines de análisis, para protegerlos contra el fraude y garantizar la seguridad y, si consentiste, para personalizarlos.',
            'El tratamiento que hacen estos proveedores sigue sus propias políticas. Política de privacidad de Unity (LevelPlay): https://unity.com/legal/privacy-policy',
            'Los anuncios pueden abrir páginas de anunciantes o tiendas de aplicaciones fuera de la app.',
          ],
        },
      ],
    },
    {
      title: '5. Consentimiento y tus opciones',
      blocks: [
        {
          type: 'list',
          items: [
            'La primera vez que abres la app en Android, mostramos una pantalla que solicita tu consentimiento para los anuncios y para el uso de datos de publicidad. Se lo preguntamos a todos los usuarios.',
            '**Si rechazas**, los anuncios no se cargan, el servicio de anuncios ni siquiera se inicia y el juego funciona con normalidad.',
            '**Si aceptas**, los anuncios comienzan a mostrarse.',
            'Puedes cambiar esta elección en cualquier momento en **Configuración > Anuncios**. Al desactivarlo, los anuncios dejan de mostrarse de inmediato y el servicio de anuncios no se inicia en las siguientes aperturas; el servicio ya iniciado en la sesión en curso recibe la indicación de que el consentimiento fue retirado y deja de usarse para mostrar anuncios. Retirar el consentimiento no afecta al tratamiento realizado antes de hacerlo.',
            'Si el texto de consentimiento cambia de forma relevante, volveremos a preguntar.',
            'En Android también puedes restablecer o eliminar el identificador de publicidad y limitar la personalización de anuncios en los ajustes del dispositivo (normalmente en Ajustes > Privacidad > Anuncios, o Google > Anuncios; la ruta varía según el fabricante).',
          ],
        },
      ],
    },
    {
      title: '6. Permisos e internet',
      blocks: [
        {
          type: 'paragraph',
          text: 'La app no solicita ningún permiso sensible de Android (como cámara, micrófono, ubicación, contactos o almacenamiento externo). En Android declara solo permisos comunes, la mayoría añadidos por el SDK de anuncios: acceso a internet y al estado de la red (INTERNET y ACCESS_NETWORK_STATE), para mostrar anuncios; el permiso de identificador de publicidad (AD_ID), que permite a los proveedores de anuncios acceder a ese identificador si has consentido; los permisos de servicios de anuncios de Android (ACCESS_ADSERVICES_ATTRIBUTION y ACCESS_ADSERVICES_TOPICS), que permiten a esos proveedores usar las API de atribución y de temas de Privacy Sandbox cuando el sistema las ofrece; y los permisos de ejecución en segundo plano (WAKE_LOCK, FOREGROUND_SERVICE y RECEIVE_BOOT_COMPLETED), usados por componentes de programación de tareas de las bibliotecas incluidas en la app. El juego **no requiere internet** para jugar; internet se usa únicamente para los anuncios.',
        },
      ],
    },
    {
      title: '7. Sitio web',
      blocks: [
        {
          type: 'paragraph',
          text: 'El sitio web de Damas Evolution es estático. No usa cookies, analytics, publicidad ni scripts de terceros, no tiene formularios ni cuentas y no te pide datos. Si eliges un tema claro u oscuro, esa preferencia se guarda solo en el almacenamiento local de tu navegador y nunca se nos envía. Si nos escribes por correo electrónico, usamos tu dirección únicamente para responder.',
        },
        {
          type: 'paragraph',
          text: 'El sitio web se sirve desde un proveedor de alojamiento de terceros, que puede registrar datos técnicos de acceso (como dirección IP, fecha y hora y página solicitada) en sus registros de servidor, por seguridad y operación. No usamos esos registros para identificar a los visitantes; consulta la política del proveedor para más información.',
        },
      ],
    },
    {
      title: '8. Enlaces externos',
      blocks: [
        {
          type: 'paragraph',
          text: 'La app y el sitio web pueden ofrecer enlaces a sitios de terceros, como el sitio web del Desarrollador ({developerUrl}) y las páginas de la app en las tiendas de aplicaciones, que se abren en el navegador de tu dispositivo. Al acceder a ellos, quedas sujeto a las políticas de privacidad de esos sitios, sobre las cuales no tenemos control.',
        },
      ],
    },
    {
      title: '9. Menores',
      blocks: [
        {
          type: 'paragraph',
          text: 'La app está dirigida a personas de **13 años o más** y no está dirigida a menores de 13 años. El Desarrollador no recopila a sabiendas datos de menores de 13 años y el propio juego no recopila datos personales de ningún usuario. En algunos países la edad mínima para consentir es superior a 13 años: si aún no tienes la edad para consentir en tu país, pide permiso a un responsable o rechaza los anuncios. Si eres responsable de un menor de 13 años que usó la app, contáctanos (sección 13) o borra los datos de la app.',
        },
      ],
    },
    {
      title: '10. Seguridad',
      blocks: [
        {
          type: 'paragraph',
          text: 'Como los datos del juego permanecen en el dispositivo, su seguridad depende de las protecciones del propio equipo (bloqueo de pantalla, cifrado del sistema, etc.). La app no registra contraseñas, tokens ni información sensible en los registros (logs).',
        },
      ],
    },
    {
      title: '11. Tus derechos y eliminación de datos',
      blocks: [
        {
          type: 'paragraph',
          text: 'Puedes borrar todos los datos de la app en cualquier momento. Como el Desarrollador no mantiene datos en servidores, no hay nada que eliminar de su lado.',
        },
        {
          type: 'list',
          items: [
            '**Android:** borra el almacenamiento de la app (Ajustes > Aplicaciones > Damas Evolution > Almacenamiento > Borrar datos) o desinstala la aplicación. Si la copia de seguridad de Google está activada, la copia de los datos de la app puede gestionarse o eliminarse en los ajustes de copia de seguridad de tu cuenta de Google.',
            '**Anuncios:** retira tu consentimiento en Configuración > Anuncios. Los datos recopilados por los proveedores de anuncios (sección 4) no los conserva el Desarrollador; por eso, para solicitar **acceso, supresión u oposición** respecto de esos datos, utiliza los canales de privacidad de Unity descritos en https://unity.com/legal/privacy-policy (y, para residentes en EE. UU., también en https://unity.com/legal/do-not-sell-my-personal-information). Si necesitas ayuda para encontrar el canal adecuado, escribe a **{email}**. También puedes restablecer o eliminar el identificador de publicidad de tu dispositivo (sección 5).',
          ],
        },
      ],
    },
    {
      title: '12. Cambios en esta política',
      blocks: [
        {
          type: 'paragraph',
          text: 'Podemos actualizar esta política periódicamente. La fecha de la última actualización aparecerá siempre al inicio de este documento. Los cambios relevantes se publicarán en esta misma página.',
        },
      ],
    },
    {
      title: '13. Contacto',
      blocks: [
        {
          type: 'paragraph',
          text: 'Dudas sobre esta política: **{email}** · {developerUrl}',
        },
      ],
    },
  ],
};
