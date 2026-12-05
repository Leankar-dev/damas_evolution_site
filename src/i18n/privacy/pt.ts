import type { PrivacyPolicy } from './types';

export const privacyPt: PrivacyPolicy = {
  title: 'Política de Privacidade — Damas Evolution',
  updatedLabel: 'Última atualização:',
  updatedDate: '5 de dezembro de 2026',
  intro: [
    'Esta Política de Privacidade descreve como o aplicativo **Damas Evolution** ("app", "nós"), desenvolvido por **Leankar.dev** ("Desenvolvedor"), trata as informações dos usuários. Ela vale para o app nas versões para Android e Windows e para o site do Damas Evolution. Ao usar o app ou o site, você concorda com esta política.',
  ],
  sections: [
    {
      title: '1. Resumo',
      blocks: [
        {
          type: 'paragraph',
          text: 'O Damas Evolution funciona sem cadastro e pode ser jogado offline. O Desenvolvedor **não mantém servidores, não coleta e não recebe seus dados pessoais**. Tudo o que o próprio jogo registra (histórico de partidas e preferências) permanece exclusivamente no seu dispositivo.',
        },
        {
          type: 'paragraph',
          text: 'A versão para **Android** exibe anúncios (banner e intersticial) fornecidos pelo **Unity LevelPlay** e por redes de anúncios parceiras, **somente se você aceitar** na tela de consentimento. Quando há anúncios, esses provedores podem coletar e tratar dados do seu dispositivo, conforme as políticas de privacidade deles (seção 4). Se você recusar, o jogo funciona normalmente, apenas sem anúncios.',
        },
        {
          type: 'paragraph',
          text: 'O site do Damas Evolution também não coleta dados pessoais (veja a seção 7).',
        },
      ],
    },
    {
      title: '2. Dados que o Desenvolvedor NÃO coleta',
      blocks: [
        {
          type: 'list',
          items: [
            'Não exigimos cadastro, login ou conta de usuário.',
            'Não coletamos nome, e-mail, telefone, localização, contatos, fotos, arquivos ou qualquer outro dado pessoal.',
            'Não utilizamos serviços próprios de análise (analytics) nem de relatórios de falhas.',
            'O Desenvolvedor não recebe nem armazena identificadores de publicidade ou identificadores do dispositivo. Os provedores de anúncios descritos na seção 4 podem acessá-los, apenas se você consentir.',
            'Não vendemos, alugamos nem compartilhamos informações pessoais com terceiros.',
          ],
        },
      ],
    },
    {
      title: '3. Dados armazenados localmente no dispositivo',
      blocks: [
        {
          type: 'paragraph',
          text: 'Para o funcionamento do jogo, o app guarda apenas no armazenamento local do seu aparelho:',
        },
        {
          type: 'list',
          items: [
            '**Histórico de partidas:** modo de jogo (contra a IA ou multijogador local), vencedor, número total de jogadas, nível de dificuldade da IA e data/hora da partida. Esses dados alimentam a tela de estatísticas.',
            '**Preferências:** nível de dificuldade da IA, som ligado/desligado, uso do tabuleiro 3D e idioma.',
            '**Escolha sobre anúncios (Android):** se você aceitou ou recusou os anúncios e a versão do texto de consentimento exibido.',
          ],
        },
        {
          type: 'paragraph',
          text: 'Esses dados **nunca saem do seu dispositivo** por iniciativa do Desenvolvedor e não são acessíveis a ele. No Android, o sistema pode incluir esses dados no backup automático do aparelho para a sua conta Google, conforme as suas configurações de backup; essa cópia é gerenciada pelo Google e o Desenvolvedor não tem acesso a ela.',
        },
      ],
    },
    {
      title: '4. Anúncios e serviços de terceiros (Android)',
      blocks: [
        {
          type: 'list',
          items: [
            'Os anúncios são intermediados pelo **Unity LevelPlay** (Unity Technologies) e exibidos por redes de anúncios parceiras, entre elas a **Unity Ads**. O Desenvolvedor não controla a coleta feita por esses terceiros.',
            'Quando os anúncios estão ativos, o app se conecta à internet e esses provedores podem coletar e tratar dados como o identificador de publicidade do Android e outros identificadores do dispositivo e do app (por exemplo, o ID do conjunto de apps), o endereço IP e a localização aproximada estimada a partir dele, informações do dispositivo e do sistema (incluindo quais lojas de aplicativos estão instaladas), dados de diagnóstico técnico do serviço de anúncios e dados sobre a exibição e a interação com os anúncios (impressões e cliques). Eles usam esses dados para entregar e medir os anúncios, para fins de análise, para proteger os anúncios contra fraude e garantir a segurança e, se você consentiu, para personalizá-los.',
            'O tratamento feito por esses provedores segue as políticas deles. Política de privacidade da Unity (LevelPlay): https://unity.com/legal/privacy-policy',
            'Anúncios podem abrir páginas de anunciantes ou lojas de aplicativos fora do app.',
          ],
        },
      ],
    },
    {
      title: '5. Consentimento e suas escolhas',
      blocks: [
        {
          type: 'list',
          items: [
            'Na primeira abertura do app no Android, mostramos uma tela pedindo seu consentimento para os anúncios e para o uso de dados de publicidade. Perguntamos a todos os usuários.',
            '**Se você recusar**, os anúncios não são carregados, o serviço de anúncios nem é iniciado e o jogo funciona normalmente.',
            '**Se você aceitar**, os anúncios passam a ser exibidos.',
            'Você pode mudar a escolha a qualquer momento em **Configurações > Anúncios**. Ao desativar, os anúncios deixam de ser exibidos imediatamente e o serviço de anúncios não é iniciado nas próximas aberturas; o serviço já iniciado na sessão em andamento é informado de que o consentimento foi retirado e deixa de ser usado para exibir anúncios. A retirada do consentimento não afeta o tratamento já realizado antes dela.',
            'Se o texto de consentimento mudar de forma relevante, voltaremos a perguntar.',
            'No Android, você também pode redefinir ou excluir o identificador de publicidade e limitar a personalização de anúncios nas configurações do aparelho (em geral em Configurações > Privacidade > Anúncios, ou Google > Anúncios; o caminho varia conforme o fabricante).',
          ],
        },
      ],
    },
    {
      title: '6. Permissões e internet',
      blocks: [
        {
          type: 'paragraph',
          text: 'O app não solicita nenhuma permissão sensível do Android (como câmera, microfone, localização, contatos ou armazenamento externo). No Android, ele declara apenas permissões comuns, a maioria delas incluída pelo SDK de anúncios: acesso à internet e ao estado da rede (INTERNET e ACCESS_NETWORK_STATE), para exibir anúncios; a permissão de identificador de publicidade (AD_ID), que permite aos provedores de anúncios acessar esse identificador caso você tenha consentido; as permissões de serviços de anúncios do Android (ACCESS_ADSERVICES_ATTRIBUTION e ACCESS_ADSERVICES_TOPICS), que permitem a esses provedores usar as APIs de atribuição e de tópicos do Privacy Sandbox quando o sistema as oferece; e as permissões de execução em segundo plano (WAKE_LOCK, FOREGROUND_SERVICE e RECEIVE_BOOT_COMPLETED), usadas por componentes de agendamento de tarefas das bibliotecas incluídas no app. O jogo **não exige internet** para ser jogado; a internet é usada apenas para os anúncios.',
        },
      ],
    },
    {
      title: '7. Site',
      blocks: [
        {
          type: 'paragraph',
          text: 'O site do Damas Evolution é estático. Não usa cookies, analytics, publicidade nem scripts de terceiros, não tem formulários nem contas e não pede seus dados. Se você escolher um tema claro ou escuro, essa preferência fica salva apenas no armazenamento local do seu navegador e nunca é enviada a nós. Se você nos escrever por e-mail, usamos seu endereço apenas para responder.',
        },
        {
          type: 'paragraph',
          text: 'O site é entregue por um provedor de hospedagem de terceiros, que pode registrar dados técnicos de acesso (como endereço IP, data e hora e página solicitada) em seus logs de servidor, para segurança e operação. Não usamos esses registros para identificar visitantes; consulte a política do provedor para saber mais.',
        },
      ],
    },
    {
      title: '8. Links externos',
      blocks: [
        {
          type: 'paragraph',
          text: 'O app e o site podem oferecer links para sites de terceiros, como o site do Desenvolvedor ({developerUrl}) e as páginas do app nas lojas de aplicativos, abertos no navegador do seu dispositivo. Ao acessá-los, você passa a estar sujeito às políticas de privacidade desses sites, sobre as quais não temos controle.',
        },
      ],
    },
    {
      title: '9. Crianças',
      blocks: [
        {
          type: 'paragraph',
          text: 'O app é destinado a pessoas com **13 anos ou mais** e não é direcionado a crianças menores de 13 anos. O Desenvolvedor não coleta intencionalmente dados de menores de 13 anos e o jogo em si não coleta dados pessoais de nenhum usuário. Em alguns países a idade mínima para consentir é maior que 13 anos: se você ainda não tem idade para consentir no seu país, peça autorização a um responsável ou recuse os anúncios. Se você é responsável por uma criança menor de 13 anos que usou o app, entre em contato (seção 13) ou apague os dados do app.',
        },
      ],
    },
    {
      title: '10. Segurança',
      blocks: [
        {
          type: 'paragraph',
          text: 'Como os dados do jogo permanecem no dispositivo, a segurança deles depende das proteções do próprio aparelho (bloqueio de tela, criptografia do sistema, etc.). O app não registra senhas, tokens ou informações sensíveis em logs.',
        },
      ],
    },
    {
      title: '11. Seus direitos e exclusão de dados',
      blocks: [
        {
          type: 'paragraph',
          text: 'Você pode apagar todos os dados do app a qualquer momento. Como o Desenvolvedor não mantém dados em servidores, não há nada a ser excluído do lado dele.',
        },
        {
          type: 'list',
          items: [
            '**Android:** limpe o armazenamento do app (Configurações > Apps > Damas Evolution > Armazenamento > Limpar dados) ou desinstale o aplicativo. Se o backup do Google estiver ativado, a cópia de segurança dos dados do app pode ser gerenciada ou excluída nas configurações de backup da sua conta Google.',
            '**Anúncios:** retire o consentimento em Configurações > Anúncios. Os dados coletados pelos provedores de anúncios (seção 4) não ficam com o Desenvolvedor; por isso, para pedir **acesso, exclusão ou oposição** a esses dados, use os canais de privacidade da Unity descritos em https://unity.com/legal/privacy-policy (e, para residentes nos EUA, também em https://unity.com/legal/do-not-sell-my-personal-information). Se precisar de ajuda para encontrar o canal certo, escreva para **{email}**. Você também pode redefinir ou excluir o identificador de publicidade do seu aparelho (seção 5).',
          ],
        },
      ],
    },
    {
      title: '12. Alterações nesta política',
      blocks: [
        {
          type: 'paragraph',
          text: 'Podemos atualizar esta política periodicamente. A data da última atualização estará sempre no topo deste documento. Mudanças relevantes serão publicadas nesta mesma página.',
        },
      ],
    },
    {
      title: '13. Contato',
      blocks: [
        {
          type: 'paragraph',
          text: 'Dúvidas sobre esta política: **{email}** · {developerUrl}',
        },
      ],
    },
  ],
};
