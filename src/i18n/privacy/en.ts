import type { PrivacyPolicy } from './types';

export const privacyEn: PrivacyPolicy = {
  title: 'Privacy Policy — Damas Evolution',
  updatedLabel: 'Last updated:',
  updatedDate: 'December 5, 2026',
  intro: [
    'This Privacy Policy describes how the **Damas Evolution** app ("app", "we"), developed by **Leankar.dev** ("Developer"), handles user information. It applies to the app on Android and Windows and to the Damas Evolution website. By using the app or the website, you agree to this policy.',
  ],
  sections: [
    {
      title: '1. Summary',
      blocks: [
        {
          type: 'paragraph',
          text: 'Damas Evolution works without an account and can be played offline. The Developer **does not run servers and does not collect or receive your personal data**. Everything the game itself records (match history and preferences) stays exclusively on your device.',
        },
        {
          type: 'paragraph',
          text: 'The **Android** version shows ads (banner and interstitial) provided by **Unity LevelPlay** and partner ad networks, **only if you accept** in the consent screen. When ads are shown, these providers may collect and process data from your device under their own privacy policies (section 4). If you decline, the game works normally, just without ads.',
        },
        {
          type: 'paragraph',
          text: 'The Damas Evolution website does not collect personal data either (see section 7).',
        },
      ],
    },
    {
      title: '2. Data the Developer does NOT collect',
      blocks: [
        {
          type: 'list',
          items: [
            'We do not require registration, login or a user account.',
            'We do not collect name, email, phone number, location, contacts, photos, files or any other personal data.',
            'We do not use our own analytics or crash reporting services.',
            'The Developer does not receive or store advertising identifiers or device identifiers. The ad providers described in section 4 may access them, only if you consent.',
            'We do not sell, rent or share personal information with third parties.',
          ],
        },
      ],
    },
    {
      title: '3. Data stored locally on the device',
      blocks: [
        {
          type: 'paragraph',
          text: "To make the game work, the app stores only the following in your device's local storage:",
        },
        {
          type: 'list',
          items: [
            '**Match history:** game mode (against the AI or local multiplayer), winner, total number of moves, AI difficulty level and match date/time. This data powers the statistics screen.',
            '**Preferences:** AI difficulty level, sound on/off, 3D board usage and language.',
            '**Ads choice (Android):** whether you accepted or declined ads, and the version of the consent text shown.',
          ],
        },
        {
          type: 'paragraph',
          text: "This data **never leaves your device** on the Developer's initiative and is not accessible to the Developer. On Android, the system may include this data in the device's automatic backup to your Google account, depending on your backup settings; that copy is managed by Google and the Developer has no access to it.",
        },
      ],
    },
    {
      title: '4. Ads and third-party services (Android)',
      blocks: [
        {
          type: 'list',
          items: [
            'Ads are mediated by **Unity LevelPlay** (Unity Technologies) and shown by partner ad networks, including **Unity Ads**. The Developer does not control the collection carried out by these third parties.',
            'When ads are active, the app connects to the internet and these providers may collect and process data such as the Android advertising identifier and other device and app identifiers (for example, the app set ID), IP address and the approximate location estimated from it, device and system information (including which app stores are installed), technical diagnostic data about the ads service, and data about ad impressions and interactions (views and clicks). They use this data to deliver and measure ads, for analytics, to protect ads against fraud and keep them secure and, if you consented, to personalize them.',
            'Processing by these providers follows their own policies. Unity (LevelPlay) privacy policy: https://unity.com/legal/privacy-policy',
            'Ads may open advertiser pages or app stores outside the app.',
          ],
        },
      ],
    },
    {
      title: '5. Consent and your choices',
      blocks: [
        {
          type: 'list',
          items: [
            'The first time you open the app on Android, we show a screen asking for your consent to ads and to the use of advertising data. We ask all users.',
            '**If you decline**, ads are not loaded, the ads service is not even started, and the game works normally.',
            '**If you accept**, ads start being shown.',
            'You can change this choice at any time in **Settings > Ads**. When you turn it off, ads stop being shown immediately and the ads service is not started on later launches; a service already started in the current session is told that consent was withdrawn and is no longer used to show ads. Withdrawing consent does not affect processing carried out before it.',
            'If the consent text changes in a relevant way, we will ask again.',
            'On Android you can also reset or delete your advertising identifier and limit ad personalization in your device settings (usually Settings > Privacy > Ads, or Google > Ads; the path varies by manufacturer).',
          ],
        },
      ],
    },
    {
      title: '6. Permissions and internet',
      blocks: [
        {
          type: 'paragraph',
          text: 'The app does not request any sensitive Android permission (such as camera, microphone, location, contacts or external storage). On Android it declares only common permissions, most of them added by the ads SDK: internet and network-state access (INTERNET and ACCESS_NETWORK_STATE), to show ads; the advertising ID permission (AD_ID), which lets ad providers access that identifier if you have consented; the Android ad services permissions (ACCESS_ADSERVICES_ATTRIBUTION and ACCESS_ADSERVICES_TOPICS), which let those providers use the Privacy Sandbox attribution and topics APIs when the system offers them; and background execution permissions (WAKE_LOCK, FOREGROUND_SERVICE and RECEIVE_BOOT_COMPLETED), used by task-scheduling components of the libraries included in the app. The game **does not require internet** to be played; the internet is used only for ads.',
        },
      ],
    },
    {
      title: '7. Website',
      blocks: [
        {
          type: 'paragraph',
          text: "The Damas Evolution website is static. It does not use cookies, analytics, advertising or third-party scripts, has no forms or accounts, and does not ask for your data. If you choose a light or dark theme, that preference is saved only in your browser's local storage and is never sent to us. If you email us, we use your address only to reply.",
        },
        {
          type: 'paragraph',
          text: "The website is served by a third-party hosting provider, which may record technical access data (such as IP address, date and time, and requested page) in its server logs for security and operation. We do not use those records to identify visitors; see the provider's own policy for details.",
        },
      ],
    },
    {
      title: '8. External links',
      blocks: [
        {
          type: 'paragraph',
          text: "The app and the website may offer links to third-party sites, such as the Developer's website ({developerUrl}) and the app's pages in app stores, opened in your device's browser. By accessing them, you become subject to those sites' privacy policies, over which we have no control.",
        },
      ],
    },
    {
      title: '9. Children',
      blocks: [
        {
          type: 'paragraph',
          text: "The app is intended for people **aged 13 or older** and is not directed to children under 13. The Developer does not knowingly collect data from children under 13, and the game itself does not collect personal data from any user. In some countries the minimum age to consent is higher than 13: if you are not yet old enough to consent in your country, ask a parent or guardian or decline ads. If you are the guardian of a child under 13 who used the app, contact us (section 13) or clear the app's data.",
        },
      ],
    },
    {
      title: '10. Security',
      blocks: [
        {
          type: 'paragraph',
          text: "Because game data remains on the device, its security depends on the device's own protections (screen lock, system encryption, etc.). The app does not write passwords, tokens or sensitive information to logs.",
        },
      ],
    },
    {
      title: '11. Your rights and data deletion',
      blocks: [
        {
          type: 'paragraph',
          text: "You can delete all app data at any time. Since the Developer keeps no data on servers, there is nothing to delete on the Developer's side.",
        },
        {
          type: 'list',
          items: [
            "**Android:** clear the app's storage (Settings > Apps > Damas Evolution > Storage > Clear data) or uninstall the app. If Google backup is turned on, the backed-up copy of the app's data can be managed or deleted in your Google account's backup settings.",
            "**Ads:** withdraw your consent in Settings > Ads. The data collected by the ad providers (section 4) is not held by the Developer; to request **access, deletion or objection** for that data, use Unity's privacy channels described at https://unity.com/legal/privacy-policy (and, for US residents, also at https://unity.com/legal/do-not-sell-my-personal-information). If you need help finding the right channel, write to **{email}**. You can also reset or delete the advertising identifier on your device (section 5).",
          ],
        },
      ],
    },
    {
      title: '12. Changes to this policy',
      blocks: [
        {
          type: 'paragraph',
          text: 'We may update this policy from time to time. The date of the last update will always appear at the top of this document. Relevant changes will be published on this same page.',
        },
      ],
    },
    {
      title: '13. Contact',
      blocks: [
        {
          type: 'paragraph',
          text: 'Questions about this policy: **{email}** · {developerUrl}',
        },
      ],
    },
  ],
};
