/**
 * Planit launch site
 */
const PLANIT_SITE = {
  formspreeEndpoint: 'https://formspree.io/f/xvgwrynw',
  contactEmail: 'hello@getplanit.app',
  supportEmail: 'hello@getplanit.app',
};

const COOKIE_CONSENT_KEY = 'planit-cookie-consent';

const translations = {
  es: {
    'nav-features': 'Funciones',
    'nav-process': 'Cómo funciona',
    'nav-compare': 'Por qué',
    'nav-faq': 'FAQ',
    'nav-guides': 'Guías',
    'notify-me': 'Avísame',
    'hero-title': 'Organiza planes y viajes con amigos sin el caos del grupo',
    'hero-coming': 'Próximamente en iOS y Android',
    'notify-me-cta': 'Avísame cuando esté disponible',
    'mock-vote-opt': '15–20 jul',
    'mock-vote-opt-count': '7 votos',
    'mock-vote-base': '22–28 jul',
    'mock-vote-base-count': '4 votos',
    'mock-vote-pes': 'Agosto',
    'mock-vote-pes-count': '1 voto',
    'compare-chat-1': 'Ana: ¿cuándo vamos?',
    'compare-chat-2': 'Luis: no sé, mirad arriba',
    'compare-chat-3': 'María: ???',
    'compare-chat-4': 'Yo: ¿alguien tiene Planit?',
    'compare-chat-lost': '… 47 mensajes después …',
    'compare-chat-warn': 'Todo mezclado · fechas perdidas · gastos sin repartir',
    'compare-tag-dates': 'Fecha ganadora · 15–20 jul',
    'process-title': 'De la idea al plan, en tres pasos',
    'step-1-title': 'Crea el plan',
    'step-1-desc': 'Crea el plan y añade actividades con fechas, lugares y detalles.',
    'step-2-title': 'Invita al grupo',
    'step-2-desc': 'Comparte un código, un enlace o un QR. Propón opciones y reparte gastos.',
    'step-3-title': 'Decide y organiza',
    'step-3-desc': 'Vota en encuestas, chatea en el plan, reparte gastos y recibe recordatorios.',
    'features-title': 'Todo lo que necesitas para planear con amigos',
    'features-subtitle': 'Encuestas, gastos, invitaciones, chat y MIA. Sin hojas de cálculo ni hilos perdidos.',
    'f1-title': 'Planes y actividades',
    'f1-desc': 'Crea el plan y organiza actividades: fechas, lugares, notas y responsables.',
    'f2-title': 'Dividir gastos',
    'f2-desc': 'Registra gastos, saldos y quién debe a quién. Cuentas claras para todo el grupo.',
    'f3-title': 'Encuestas',
    'f3-desc': 'El grupo decide fechas y lugares votando opciones hasta cerrar la decisión.',
    'f4-title': 'Notificaciones',
    'f4-desc': 'Recordatorios y avisos para que nadie se pierda un plazo ni una actualización.',
    'f6-title': 'Participantes',
    'f6-desc': 'Todo el grupo ve el mismo plan. Roles, invitaciones y estado compartido.',
    'compare-title': 'Deja el caos del grupo atrás',
    'compare-subtitle': 'El mismo viaje, primero en un chat y después en Planit.',
    'compare-left': 'Chat grupal',
    'compare-right': 'Planit',
    'faq-title': 'Lo que suele preguntarse',
    'faq-q1': '¿Planit es gratis?',
    'faq-a1': 'Sí. Planit será gratuito en su lanzamiento. Apúntate a la lista y te avisaremos cuando esté disponible.',
    'faq-q2': '¿Para qué sirve Planit?',
    'faq-a2': 'Para organizar planes con amigos: viajes, cenas, fiestas y eventos. Incluye encuestas de fecha y lugar, actividades, gastos compartidos, invitaciones con código o QR, chat por plan, el asistente MIA y recordatorios.',
    'faq-q3': '¿Cuándo estará disponible?',
    'faq-a3': 'Estamos preparando el lanzamiento en la App Store y Google Play. Apúntate a la lista y te avisaremos cuando Planit esté listo.',
    'faq-q4': '¿Qué datos recoge esta web?',
    'faq-a4': 'Solo tu email si te apuntas a la lista de espera. No vendemos tus datos. Consulta nuestra Política de Privacidad.',
    'faq-q5': '¿Planit sustituye a WhatsApp?',
    'faq-a5': 'No. WhatsApp sigue para hablar; Planit es donde vive el plan: votaciones, actividades y gastos.',
    'faq-q6': '¿Sirve para dividir gastos de un viaje?',
    'faq-a6': 'Sí. Registráis gastos, veis quién debe a quién y saldáis cuentas.',
    'faq-q7': '¿Puedo hacer encuestas de fechas como en Doodle?',
    'faq-a7': 'Sí, con cierre de decisión dentro del mismo plan.',
    'faq-q8': '¿Es para planes públicos o conocer gente?',
    'faq-a8': 'No. Planit es para grupos privados de amigos, no un marketplace ni discovery local.',
    'cta-title': '¿Quieres ser de los primeros?',
    'cta-subtitle': 'Lista de espera para el lanzamiento en iOS y Android.',
    'cta-placeholder': 'tu@email.com',
    'cta-button': 'Avísame',
    'terms-text': 'Confirmo que tengo al menos 16 años y que he leído y acepto los <a href="./terminos/">Términos y Condiciones</a>, la <a href="./privacidad/">Política de Privacidad</a> y el <a href="./aviso-legal/">Aviso Legal</a>.',
    'marketing-text': 'Acepto recibir correos promocionales y novedades sobre Planit (opcional). Puedo darme de baja en cualquier momento.',
    'privacy-policy': 'Tu correo se usa solo para gestionar la lista de espera. Los envíos se procesan mediante <a href="https://formspree.io" target="_blank" rel="noopener noreferrer">Formspree</a>, nuestro proveedor de formularios. No vendemos tus datos. Consulta nuestra <a href="./privacidad/">Política de Privacidad</a>.',
    'disclaimer-short': 'Planit está en desarrollo. Apuntarse a la lista no garantiza acceso, fecha de lanzamiento ni disponibilidad en tu región.',
    'footer-explore-aria': 'Explorar',
    'footer-legal-aria': 'Legal',
    'footer-explore-plans': 'Organizar planes',
    'footer-explore-trip': 'Viaje',
    'footer-explore-farewell': 'Despedida',
    'footer-explore-meetup': 'Quedada',
    'footer-explore-weekend': 'Finde',
    'footer-explore-expenses': 'Gastos',
    'footer-explore-polls': 'Encuestas',
    'footer-explore-mia': 'MIA',
    'footer-explore-whatsapp': 'WhatsApp',
    'footer-explore-guides': 'Guías',
    'footer-explore-support': 'Soporte',
    'footer-explore-about': 'Qué es Planit',
    'footer-terms': 'Términos',
    'footer-privacy': 'Privacidad',
    'footer-legal': 'Aviso Legal',
    'footer-cookies': 'Cookies',
    'footer-contact': 'Contacto',
    'footer-disclaimer': 'Planit es un proyecto en desarrollo de Buildit Labs. Los contenidos de esta web son informativos y no constituyen contrato ni oferta.',
    'footer-rights': 'Todos los derechos reservados.',
    'cookie-text': 'Usamos almacenamiento esencial (idioma) y servicios de terceros (Formspree). Consulta nuestra <a href="./cookies/">Política de Cookies</a>.',
    'cookie-reject': 'Rechazar no esenciales',
    'cookie-accept': 'Aceptar',
    'form-success': '¡Gracias! Te avisaremos cuando Planit esté disponible.',
    'form-error': 'No se pudo enviar. Escríbenos a hello@getplanit.app',
    'form-config': 'Configura Formspree en site.js (formspreeEndpoint).',
    'hero-lede': 'Votad la fecha, repartid los gastos y tened el plan siempre a mano.',
    'occ-title': 'Un plan para cada ocasión',
    'f7-title': 'MIA, tu asistente',
    'f7-desc': 'Dile qué os apetece y te propone un plan con actividades. Tú decides qué se guarda.',
    'f8-title': 'Chat del plan',
    'f8-desc': 'Lo que habláis se queda junto al plan, sin perderse entre otros grupos.',
    'occ-viaje': 'Viajes',
    'occ-cena': 'Cenas',
    'occ-cumple': 'Cumpleaños',
    'occ-playa': 'Días de playa',
    'occ-camping': 'Campings',
    'occ-cine': 'Noches de cine',
    'occ-boda': 'Bodas',
    'occ-partido': 'Partidos',
  },
  en: {
    'nav-features': 'Features',
    'nav-process': 'How it works',
    'nav-compare': 'Why',
    'nav-faq': 'FAQ',
    'nav-guides': 'Guides',
    'notify-me': 'Notify me',
    'hero-title': 'Organize plans and trips with friends without group chat chaos',
    'hero-coming': 'Coming soon on iOS & Android',
    'notify-me-cta': 'Notify me when it launches',
    'mock-vote-opt': 'Jul 15–20',
    'mock-vote-opt-count': '7 votes',
    'mock-vote-base': 'Jul 22–28',
    'mock-vote-base-count': '4 votes',
    'mock-vote-pes': 'August',
    'mock-vote-pes-count': '1 vote',
    'compare-chat-1': 'Ana: when are we going?',
    'compare-chat-2': 'Luis: idk, scroll up',
    'compare-chat-3': 'María: ???',
    'compare-chat-4': 'Me: does anyone have Planit?',
    'compare-chat-lost': '… 47 messages later …',
    'compare-chat-warn': 'All mixed up · lost dates · costs not split',
    'compare-tag-dates': 'Winning date · Jul 15–20',
    'process-title': 'From idea to plan in three steps',
    'step-1-title': 'Create the plan',
    'step-1-desc': 'Create the plan and add activities with dates, places and details.',
    'step-2-title': 'Invite the group',
    'step-2-desc': 'Share a code, link or QR. Suggest options and split expenses.',
    'step-3-title': 'Decide and organize',
    'step-3-desc': 'Vote in polls, chat in the plan, split expenses and get reminders.',
    'features-title': 'Everything you need to plan with friends',
    'features-subtitle': 'Polls, expenses, invites, chat and MIA. No spreadsheets or lost threads.',
    'f1-title': 'Plans & activities',
    'f1-desc': 'Create the plan and organize activities: dates, places, notes and assignees.',
    'f2-title': 'Split costs',
    'f2-desc': 'Track expenses, balances and who owes whom. Clear shared accounts for the group.',
    'f3-title': 'Polls',
    'f3-desc': 'The group decides dates and places by voting until a decision is locked in.',
    'f4-title': 'Notifications',
    'f4-desc': 'Reminders and alerts so no one misses a deadline or update.',
    'f6-title': 'Participants',
    'f6-desc': 'Everyone sees the same plan. Roles, invites and shared status.',
    'compare-title': 'Leave group chat chaos behind',
    'compare-subtitle': 'The same trip, first in a group chat and then in Planit.',
    'compare-left': 'Group chat',
    'compare-right': 'Planit',
    'faq-title': 'Common questions',
    'faq-q1': 'Is Planit free?',
    'faq-a1': 'Yes. Planit will be free at launch. Join the waitlist and we will notify you when it is available.',
    'faq-q2': 'What is Planit for?',
    'faq-a2': 'To organize plans with friends: trips, dinners, parties and events. It includes date/place polls, activities, shared expenses, code or QR invites, plan chat, the MIA assistant and reminders.',
    'faq-q3': 'When will it be available?',
    'faq-a3': 'We are preparing the App Store and Google Play launch. Join the waitlist and we will notify you when Planit is ready.',
    'faq-q4': 'What data does this site collect?',
    'faq-a4': 'Only your email if you join the waitlist. We do not sell your data. See our Privacy Policy.',
    'faq-q5': 'Does Planit replace WhatsApp?',
    'faq-a5': 'No. WhatsApp stays for chatting; Planit is where the plan lives: votes, activities and expenses.',
    'faq-q6': 'Can I split trip expenses?',
    'faq-a6': 'Yes. Log shared costs, see who owes whom, and settle up.',
    'faq-q7': 'Can I poll dates like Doodle?',
    'faq-a7': 'Yes — with a final decision inside the same plan.',
    'faq-q8': 'Is it for public plans or meeting strangers?',
    'faq-a8': 'No. Planit is for private friend groups, not a marketplace or local discovery feed.',
    'cta-title': 'Want to be among the first?',
    'cta-subtitle': 'Join the waitlist for the iOS and Android launch.',
    'cta-placeholder': 'you@email.com',
    'cta-button': 'Notify me',
    'terms-text': 'I confirm I am at least 16 years old and I have read and accept the <a href="./terminos/">Terms & Conditions</a>, the <a href="./privacidad/">Privacy Policy</a> and the <a href="./aviso-legal/">Legal Notice</a>.',
    'marketing-text': 'I agree to receive promotional emails and Planit updates (optional). I can unsubscribe at any time.',
    'privacy-policy': 'Your email is used only to manage the waitlist. Submissions are processed by <a href="https://formspree.io" target="_blank" rel="noopener noreferrer">Formspree</a>, our form provider. We do not sell your data. See our <a href="./privacidad/">Privacy Policy</a>.',
    'disclaimer-short': 'Planit is in development. Joining the waitlist does not guarantee access, launch date, or availability in your region.',
    'footer-explore-aria': 'Explore',
    'footer-legal-aria': 'Legal',
    'footer-explore-plans': 'Organize plans',
    'footer-explore-trip': 'Trip',
    'footer-explore-farewell': 'Farewell',
    'footer-explore-meetup': 'Hangout',
    'footer-explore-weekend': 'Weekend',
    'footer-explore-expenses': 'Expenses',
    'footer-explore-polls': 'Polls',
    'footer-explore-mia': 'MIA',
    'footer-explore-whatsapp': 'WhatsApp',
    'footer-explore-guides': 'Guides',
    'footer-explore-support': 'Support',
    'footer-explore-about': 'What is Planit',
    'footer-terms': 'Terms',
    'footer-privacy': 'Privacy',
    'footer-legal': 'Legal Notice',
    'footer-cookies': 'Cookies',
    'footer-contact': 'Contact',
    'footer-disclaimer': 'Planit is a project in development by Buildit Labs. Site content is for information only and is not a contract or offer.',
    'footer-rights': 'All rights reserved.',
    'cookie-text': 'We use essential storage (language preference) and third-party services (Formspree). See our <a href="./cookies/">Cookie Policy</a>.',
    'cookie-reject': 'Reject non-essential',
    'cookie-accept': 'Accept',
    'form-success': 'Thanks! We will notify you when Planit is available.',
    'form-error': 'Could not submit. Email us at hello@getplanit.app',
    'form-config': 'Configure Formspree in site.js (formspreeEndpoint).',
    'hero-lede': 'Vote on the date, split the costs and keep the plan close at hand.',
    'occ-title': 'A plan for every occasion',
    'f7-title': 'MIA, your assistant',
    'f7-desc': 'Tell it what you feel like doing and it suggests a plan with activities. You decide what gets saved.',
    'f8-title': 'Plan chat',
    'f8-desc': 'What you talk about stays with the plan instead of getting lost in other groups.',
    'occ-viaje': 'Trips',
    'occ-cena': 'Dinners',
    'occ-cumple': 'Birthdays',
    'occ-playa': 'Beach days',
    'occ-camping': 'Camping',
    'occ-cine': 'Movie nights',
    'occ-boda': 'Weddings',
    'occ-partido': 'Match days',
  },
  fr: {
    'nav-features': 'Fonctionnalités',
    'nav-process': 'Comment ça marche',
    'nav-compare': 'Pourquoi',
    'nav-faq': 'FAQ',
    'nav-guides': 'Guides',
    'notify-me': 'Prévenez-moi',
    'hero-title': 'Organisez voyages et plans entre amis sans le chaos du groupe',
    'hero-coming': 'Bientôt sur iOS et Android',
    'notify-me-cta': 'Prévenez-moi au lancement',
    'mock-vote-opt': '15–20 juil.',
    'mock-vote-opt-count': '7 votes',
    'mock-vote-base': '22–28 juil.',
    'mock-vote-base-count': '4 votes',
    'mock-vote-pes': 'Août',
    'mock-vote-pes-count': '1 vote',
    'compare-chat-1': 'Ana : on part quand ?',
    'compare-chat-2': 'Luis : aucune idée, remontez',
    'compare-chat-3': 'María : ???',
    'compare-chat-4': 'Moi : quelqu’un a Planit ?',
    'compare-chat-lost': '… 47 messages plus tard …',
    'compare-chat-warn': 'Tout mélangé · dates perdues · frais non partagés',
    'compare-tag-dates': 'Date gagnante · 15–20 juil.',
    'process-title': 'De l’idée au plan en trois étapes',
    'step-1-title': 'Créez le plan',
    'step-1-desc': 'Créez le plan et ajoutez des activités avec dates, lieux et détails.',
    'step-2-title': 'Invitez le groupe',
    'step-2-desc': 'Partagez un code, un lien ou un QR. Proposez des options et partagez les frais.',
    'step-3-title': 'Décidez et organisez',
    'step-3-desc': 'Votez dans les sondages, discutez dans le plan, partagez les frais et recevez des rappels.',
    'features-title': 'Tout pour planifier entre amis',
    'features-subtitle': 'Sondages, dépenses, invitations, chat et MIA. Sans tableurs ni fils perdus.',
    'f1-title': 'Plans et activités',
    'f1-desc': 'Créez le plan et organisez les activités : dates, lieux, notes et responsables.',
    'f2-title': 'Partage des frais',
    'f2-desc': 'Enregistrez dépenses, soldes et qui doit quoi. Comptes clairs pour tout le groupe.',
    'f3-title': 'Sondages',
    'f3-desc': 'Le groupe décide des dates et lieux en votant jusqu’à la décision finale.',
    'f4-title': 'Notifications',
    'f4-desc': 'Rappels et alertes pour que personne ne rate une échéance ou une mise à jour.',
    'f6-title': 'Participants',
    'f6-desc': 'Tout le groupe voit le même plan. Rôles, invitations et statut partagé.',
    'compare-title': 'Laissez le chaos du groupe derrière vous',
    'compare-subtitle': 'Le même voyage, d’abord dans un chat, puis dans Planit.',
    'compare-left': 'Chat de groupe',
    'compare-right': 'Planit',
    'faq-title': 'Questions fréquentes',
    'faq-q1': 'Planit est-il gratuit ?',
    'faq-a1': 'Oui. Planit sera gratuit au lancement. Rejoignez la liste et nous vous préviendrons quand il sera disponible.',
    'faq-q2': 'À quoi sert Planit ?',
    'faq-a2': 'Pour organiser des plans entre amis : voyages, dîners, fêtes et événements. Inclut sondages date/lieu, activités, dépenses partagées, invitations code ou QR, chat du plan, l’assistant MIA et rappels.',
    'faq-q3': 'Quand sera-t-il disponible ?',
    'faq-a3': 'Nous préparons le lancement sur l’App Store et Google Play. Rejoignez la liste et nous vous préviendrons.',
    'faq-q4': 'Quelles données ce site collecte-t-il ?',
    'faq-a4': 'Uniquement votre e-mail si vous rejoignez la liste d’attente. Nous ne vendons pas vos données. Voir la Politique de confidentialité.',
    'faq-q5': 'Planit remplace-t-il WhatsApp ?',
    'faq-a5': 'Non. WhatsApp reste pour discuter ; Planit est là où vit le plan : votes, activités et dépenses.',
    'faq-q6': 'Ça sert à partager les dépenses d’un voyage ?',
    'faq-a6': 'Oui. Vous enregistrez les dépenses, voyez qui doit quoi et réglez les comptes.',
    'faq-q7': 'Puis-je faire des sondages de dates comme Doodle ?',
    'faq-a7': 'Oui, avec une décision finale dans le même plan.',
    'faq-q8': 'C’est pour des plans publics ou rencontrer des inconnus ?',
    'faq-a8': 'Non. Planit est pour des groupes d’amis privés, pas un marketplace ni un fil de découverte locale.',
    'cta-title': 'Envie d’être parmi les premiers ?',
    'cta-subtitle': 'Liste d’attente pour le lancement iOS et Android.',
    'cta-placeholder': 'vous@email.com',
    'cta-button': 'Prévenez-moi',
    'terms-text': 'Je confirme avoir au moins 16 ans et avoir lu et accepté les <a href="./terminos/">Conditions générales</a>, la <a href="./privacidad/">Politique de confidentialité</a> et les <a href="./aviso-legal/">Mentions légales</a>.',
    'marketing-text': 'J’accepte de recevoir des e-mails promotionnels et des actus Planit (optionnel). Je peux me désinscrire à tout moment.',
    'privacy-policy': 'Votre e-mail sert uniquement à gérer la liste d’attente. Les envois passent par <a href="https://formspree.io" target="_blank" rel="noopener noreferrer">Formspree</a>, notre prestataire de formulaires. Nous ne vendons pas vos données. Voir notre <a href="./privacidad/">Politique de confidentialité</a>.',
    'disclaimer-short': 'Planit est en développement. S’inscrire à la liste ne garantit ni accès, ni date de lancement, ni disponibilité dans votre région.',
    'footer-explore-aria': 'Explorer',
    'footer-legal-aria': 'Mentions légales',
    'footer-explore-plans': 'Organiser des plans',
    'footer-explore-trip': 'Voyage',
    'footer-explore-farewell': 'Enterrement de vie',
    'footer-explore-meetup': 'Sortie',
    'footer-explore-weekend': 'Week-end',
    'footer-explore-expenses': 'Dépenses',
    'footer-explore-polls': 'Sondages',
    'footer-explore-mia': 'MIA',
    'footer-explore-whatsapp': 'WhatsApp',
    'footer-explore-guides': 'Guides',
    'footer-explore-support': 'Support',
    'footer-explore-about': 'Qu’est-ce que Planit',
    'footer-terms': 'Conditions',
    'footer-privacy': 'Confidentialité',
    'footer-legal': 'Mentions légales',
    'footer-cookies': 'Cookies',
    'footer-contact': 'Contact',
    'footer-disclaimer': 'Planit est un projet en développement de Buildit Labs. Le contenu de ce site est informatif et ne constitue ni contrat ni offre.',
    'footer-rights': 'Tous droits réservés.',
    'cookie-text': 'Nous utilisons un stockage essentiel (langue) et des services tiers (Formspree). Voir notre <a href="./cookies/">Politique de cookies</a>.',
    'cookie-reject': 'Refuser le non essentiel',
    'cookie-accept': 'Accepter',
    'form-success': 'Merci ! Nous vous préviendrons quand Planit sera disponible.',
    'form-error': 'Envoi impossible. Écrivez-nous à hello@getplanit.app',
    'form-config': 'Configurez Formspree dans site.js (formspreeEndpoint).',
    'hero-lede': 'Votez la date, partagez les dépenses et gardez le plan à portée de main.',
    'occ-title': 'Un plan pour chaque occasion',
    'f7-title': 'MIA, votre assistante',
    'f7-desc': 'Dites-lui ce qui vous tente : elle propose un plan avec des activités. Vous décidez de ce qui est enregistré.',
    'f8-title': 'Chat du plan',
    'f8-desc': 'Vos échanges restent avec le plan, sans se perdre dans d’autres groupes.',
    'occ-viaje': 'Voyages',
    'occ-cena': 'Dîners',
    'occ-cumple': 'Anniversaires',
    'occ-playa': 'Journées à la plage',
    'occ-camping': 'Camping',
    'occ-cine': 'Soirées ciné',
    'occ-boda': 'Mariages',
    'occ-partido': 'Soirs de match',
  },
  de: {
    'nav-features': 'Funktionen',
    'nav-process': 'So funktioniert’s',
    'nav-compare': 'Warum',
    'nav-faq': 'FAQ',
    'nav-guides': 'Leitfäden',
    'notify-me': 'Benachrichtigen',
    'hero-title': 'Organisiere Reisen und Pläne mit Freunden ohne Gruppenchat-Chaos',
    'hero-coming': 'Bald für iOS und Android',
    'notify-me-cta': 'Benachrichtigen, wenn’s startet',
    'mock-vote-opt': '15.–20. Jul',
    'mock-vote-opt-count': '7 Stimmen',
    'mock-vote-base': '22.–28. Jul',
    'mock-vote-base-count': '4 Stimmen',
    'mock-vote-pes': 'August',
    'mock-vote-pes-count': '1 Stimme',
    'compare-chat-1': 'Ana: wann fahren wir?',
    'compare-chat-2': 'Luis: keine Ahnung, scrollt hoch',
    'compare-chat-3': 'María: ???',
    'compare-chat-4': 'Ich: hat jemand Planit?',
    'compare-chat-lost': '… 47 Nachrichten später …',
    'compare-chat-warn': 'Alles durcheinander · Daten verloren · Kosten nicht geteilt',
    'compare-tag-dates': 'Gewinnerdatum · 15.–20. Jul',
    'process-title': 'Von der Idee zum Plan in drei Schritten',
    'step-1-title': 'Plan erstellen',
    'step-1-desc': 'Erstelle den Plan und füge Aktivitäten mit Daten, Orten und Details hinzu.',
    'step-2-title': 'Gruppe einladen',
    'step-2-desc': 'Teile Code, Link oder QR. Schlage Optionen vor und teile Ausgaben.',
    'step-3-title': 'Entscheiden und organisieren',
    'step-3-desc': 'Stimme in Umfragen ab, chatte im Plan, teile Ausgaben und erhalte Erinnerungen.',
    'features-title': 'Alles, was du zum Planen mit Freunden brauchst',
    'features-subtitle': 'Umfragen, Ausgaben, Einladungen, Chat und MIA. Keine Tabellen, keine verlorenen Threads.',
    'f1-title': 'Pläne & Aktivitäten',
    'f1-desc': 'Erstelle den Plan und organisiere Aktivitäten: Daten, Orte, Notizen und Zuständige.',
    'f2-title': 'Kosten teilen',
    'f2-desc': 'Erfasse Ausgaben, Salden und wer wem schuldet. Klare Gruppenkonten.',
    'f3-title': 'Umfragen',
    'f3-desc': 'Die Gruppe entscheidet Daten und Orte per Abstimmung bis zur finalen Entscheidung.',
    'f4-title': 'Benachrichtigungen',
    'f4-desc': 'Erinnerungen und Hinweise, damit niemand eine Frist oder ein Update verpasst.',
    'f6-title': 'Teilnehmende',
    'f6-desc': 'Alle sehen denselben Plan. Rollen, Einladungen und gemeinsamer Status.',
    'compare-title': 'Lass Gruppenchat-Chaos hinter dir',
    'compare-subtitle': 'Dieselbe Reise, erst im Gruppenchat, dann in Planit.',
    'compare-left': 'Gruppenchat',
    'compare-right': 'Planit',
    'faq-title': 'Häufige Fragen',
    'faq-q1': 'Ist Planit kostenlos?',
    'faq-a1': 'Ja. Planit ist zum Launch kostenlos. Trag dich in die Warteliste ein und wir benachrichtigen dich.',
    'faq-q2': 'Wofür ist Planit?',
    'faq-a2': 'Zum Organisieren von Plänen mit Freunden: Reisen, Dinner, Partys und Events. Mit Umfragen zu Datum/Ort, Aktivitäten, gemeinsamen Ausgaben, Code- oder QR-Einladungen, Plan-Chat, dem Assistenten MIA und Erinnerungen.',
    'faq-q3': 'Wann ist es verfügbar?',
    'faq-a3': 'Wir bereiten den Launch in App Store und Google Play vor. Trag dich ein und wir sagen Bescheid.',
    'faq-q4': 'Welche Daten erfasst diese Website?',
    'faq-a4': 'Nur deine E-Mail, wenn du der Warteliste beitrittst. Wir verkaufen deine Daten nicht. Siehe Datenschutzrichtlinie.',
    'faq-q5': 'Ersetzt Planit WhatsApp?',
    'faq-a5': 'Nein. WhatsApp bleibt zum Chatten; Planit ist der Ort, an dem der Plan lebt: Abstimmungen, Aktivitäten und Ausgaben.',
    'faq-q6': 'Kann man Reisekosten teilen?',
    'faq-a6': 'Ja. Ihr erfasst Ausgaben, seht wer wem schuldet und gleicht ab.',
    'faq-q7': 'Kann ich Datumsumfragen wie bei Doodle machen?',
    'faq-a7': 'Ja — mit finaler Entscheidung im selben Plan.',
    'faq-q8': 'Ist es für öffentliche Pläne oder Fremde?',
    'faq-a8': 'Nein. Planit ist für private Freundesgruppen, kein Marketplace und kein lokales Discovery.',
    'cta-title': 'Willst du unter den Ersten sein?',
    'cta-subtitle': 'Warteliste für den iOS- und Android-Launch.',
    'cta-placeholder': 'du@email.com',
    'cta-button': 'Benachrichtigen',
    'terms-text': 'Ich bestätige, dass ich mindestens 16 Jahre alt bin und die <a href="./terminos/">AGB</a>, die <a href="./privacidad/">Datenschutzrichtlinie</a> und den <a href="./aviso-legal/">Rechtshinweis</a> gelesen und akzeptiert habe.',
    'marketing-text': 'Ich stimme zu, Werbe-E-Mails und Planit-Updates zu erhalten (optional). Abmeldung jederzeit möglich.',
    'privacy-policy': 'Deine E-Mail wird nur für die Warteliste genutzt. Übermittlungen laufen über <a href="https://formspree.io" target="_blank" rel="noopener noreferrer">Formspree</a>. Wir verkaufen deine Daten nicht. Siehe unsere <a href="./privacidad/">Datenschutzrichtlinie</a>.',
    'disclaimer-short': 'Planit ist in Entwicklung. Die Warteliste garantiert keinen Zugang, kein Launch-Datum und keine Verfügbarkeit in deiner Region.',
    'footer-explore-aria': 'Entdecken',
    'footer-legal-aria': 'Rechtliches',
    'footer-explore-plans': 'Pläne organisieren',
    'footer-explore-trip': 'Reise',
    'footer-explore-farewell': 'Abschied',
    'footer-explore-meetup': 'Treffen',
    'footer-explore-weekend': 'Wochenende',
    'footer-explore-expenses': 'Ausgaben',
    'footer-explore-polls': 'Umfragen',
    'footer-explore-mia': 'MIA',
    'footer-explore-whatsapp': 'WhatsApp',
    'footer-explore-guides': 'Leitfäden',
    'footer-explore-support': 'Support',
    'footer-explore-about': 'Was ist Planit',
    'footer-terms': 'AGB',
    'footer-privacy': 'Datenschutz',
    'footer-legal': 'Rechtliches',
    'footer-cookies': 'Cookies',
    'footer-contact': 'Kontakt',
    'footer-disclaimer': 'Planit ist ein Projekt von Buildit Labs in Entwicklung. Inhalte dieser Website sind informativ und kein Vertrag oder Angebot.',
    'footer-rights': 'Alle Rechte vorbehalten.',
    'cookie-text': 'Wir nutzen essenziellen Speicher (Sprache) und Drittanbieter (Formspree). Siehe unsere <a href="./cookies/">Cookie-Richtlinie</a>.',
    'cookie-reject': 'Nicht essenziell ablehnen',
    'cookie-accept': 'Akzeptieren',
    'form-success': 'Danke! Wir benachrichtigen dich, wenn Planit verfügbar ist.',
    'form-error': 'Senden fehlgeschlagen. Schreib an hello@getplanit.app',
    'form-config': 'Formspree in site.js konfigurieren (formspreeEndpoint).',
    'hero-lede': 'Stimmt über das Datum ab, teilt die Kosten und habt den Plan immer zur Hand.',
    'occ-title': 'Ein Plan für jeden Anlass',
    'f7-title': 'MIA, deine Assistentin',
    'f7-desc': 'Sag ihr, worauf ihr Lust habt, und sie schlägt einen Plan mit Aktivitäten vor. Du entscheidest, was gespeichert wird.',
    'f8-title': 'Plan-Chat',
    'f8-desc': 'Was ihr besprecht, bleibt beim Plan und geht nicht in anderen Gruppen unter.',
    'occ-viaje': 'Reisen',
    'occ-cena': 'Abendessen',
    'occ-cumple': 'Geburtstage',
    'occ-playa': 'Strandtage',
    'occ-camping': 'Camping',
    'occ-cine': 'Filmabende',
    'occ-boda': 'Hochzeiten',
    'occ-partido': 'Spieltage',
  },
  pt: {
    'nav-features': 'Funções',
    'nav-process': 'Como funciona',
    'nav-compare': 'Porquê',
    'nav-faq': 'FAQ',
    'nav-guides': 'Guias',
    'notify-me': 'Avisem-me',
    'hero-title': 'Organiza viagens e planos com amigos sem o caos do grupo',
    'hero-coming': 'Em breve no iOS e Android',
    'notify-me-cta': 'Avisem-me quando estiver disponível',
    'mock-vote-opt': '15–20 jul',
    'mock-vote-opt-count': '7 votos',
    'mock-vote-base': '22–28 jul',
    'mock-vote-base-count': '4 votos',
    'mock-vote-pes': 'Agosto',
    'mock-vote-pes-count': '1 voto',
    'compare-chat-1': 'Ana: quando vamos?',
    'compare-chat-2': 'Luis: não sei, vejam acima',
    'compare-chat-3': 'María: ???',
    'compare-chat-4': 'Eu: alguém tem Planit?',
    'compare-chat-lost': '… 47 mensagens depois …',
    'compare-chat-warn': 'Tudo misturado · datas perdidas · despesas por dividir',
    'compare-tag-dates': 'Data vencedora · 15–20 jul',
    'process-title': 'Da ideia ao plano em três passos',
    'step-1-title': 'Cria o plano',
    'step-1-desc': 'Cria o plano e adiciona atividades com datas, locais e detalhes.',
    'step-2-title': 'Convida o grupo',
    'step-2-desc': 'Partilha um código, link ou QR. Propõe opções e divide despesas.',
    'step-3-title': 'Decide e organiza',
    'step-3-desc': 'Vota em enquetes, conversa no plano, divide despesas e recebe lembretes.',
    'features-title': 'Tudo o que precisas para planear com amigos',
    'features-subtitle': 'Enquetes, despesas, convites, chat e MIA. Sem folhas de cálculo nem fios perdidos.',
    'f1-title': 'Planos e atividades',
    'f1-desc': 'Cria o plano e organiza atividades: datas, locais, notas e responsáveis.',
    'f2-title': 'Dividir despesas',
    'f2-desc': 'Regista despesas, saldos e quem deve a quem. Contas claras para o grupo.',
    'f3-title': 'Enquetes',
    'f3-desc': 'O grupo decide datas e locais votando até fechar a decisão.',
    'f4-title': 'Notificações',
    'f4-desc': 'Lembretes e avisos para ninguém perder um prazo ou atualização.',
    'f6-title': 'Participantes',
    'f6-desc': 'Todo o grupo vê o mesmo plano. Funções, convites e estado partilhado.',
    'compare-title': 'Deixa o caos do grupo para trás',
    'compare-subtitle': 'A mesma viagem, primeiro num chat e depois no Planit.',
    'compare-left': 'Chat de grupo',
    'compare-right': 'Planit',
    'faq-title': 'Perguntas frequentes',
    'faq-q1': 'O Planit é grátis?',
    'faq-a1': 'Sim. O Planit será gratuito no lançamento. Junta-te à lista e avisamos-te quando estiver disponível.',
    'faq-q2': 'Para que serve o Planit?',
    'faq-a2': 'Para organizar planos com amigos: viagens, jantares, festas e eventos. Inclui enquetes de data/local, atividades, despesas partilhadas, convites com código ou QR, chat do plano, a assistente MIA e lembretes.',
    'faq-q3': 'Quando estará disponível?',
    'faq-a3': 'Estamos a preparar o lançamento na App Store e Google Play. Junta-te à lista e avisamos-te.',
    'faq-q4': 'Que dados recolhe este site?',
    'faq-a4': 'Apenas o teu email se te juntares à lista de espera. Não vendemos os teus dados. Consulta a Política de Privacidade.',
    'faq-q5': 'O Planit substitui o WhatsApp?',
    'faq-a5': 'Não. O WhatsApp continua para falar; o Planit é onde vive o plano: votações, atividades e despesas.',
    'faq-q6': 'Serve para dividir despesas de uma viagem?',
    'faq-a6': 'Sim. Registam despesas, veem quem deve a quem e acertam contas.',
    'faq-q7': 'Posso fazer enquetes de datas como no Doodle?',
    'faq-a7': 'Sim, com decisão final dentro do mesmo plano.',
    'faq-q8': 'É para planos públicos ou conhecer pessoas?',
    'faq-a8': 'Não. O Planit é para grupos privados de amigos, não um marketplace nem discovery local.',
    'cta-title': 'Queres ser dos primeiros?',
    'cta-subtitle': 'Lista de espera para o lançamento em iOS e Android.',
    'cta-placeholder': 'tu@email.com',
    'cta-button': 'Avisem-me',
    'terms-text': 'Confirmo que tenho pelo menos 16 anos e que li e aceito os <a href="./terminos/">Termos e Condições</a>, a <a href="./privacidad/">Política de Privacidade</a> e o <a href="./aviso-legal/">Aviso Legal</a>.',
    'marketing-text': 'Aceito receber emails promocionais e novidades do Planit (opcional). Posso cancelar a qualquer momento.',
    'privacy-policy': 'O teu email é usado só para gerir a lista de espera. Os envios são processados pela <a href="https://formspree.io" target="_blank" rel="noopener noreferrer">Formspree</a>. Não vendemos os teus dados. Consulta a nossa <a href="./privacidad/">Política de Privacidade</a>.',
    'disclaimer-short': 'O Planit está em desenvolvimento. Entrar na lista não garante acesso, data de lançamento nem disponibilidade na tua região.',
    'footer-explore-aria': 'Explorar',
    'footer-legal-aria': 'Legal',
    'footer-explore-plans': 'Organizar planos',
    'footer-explore-trip': 'Viagem',
    'footer-explore-farewell': 'Despedida',
    'footer-explore-meetup': 'Encontro',
    'footer-explore-weekend': 'Fim de semana',
    'footer-explore-expenses': 'Despesas',
    'footer-explore-polls': 'Enquetes',
    'footer-explore-mia': 'MIA',
    'footer-explore-whatsapp': 'WhatsApp',
    'footer-explore-guides': 'Guias',
    'footer-explore-support': 'Suporte',
    'footer-explore-about': 'O que é o Planit',
    'footer-terms': 'Termos',
    'footer-privacy': 'Privacidade',
    'footer-legal': 'Aviso Legal',
    'footer-cookies': 'Cookies',
    'footer-contact': 'Contacto',
    'footer-disclaimer': 'O Planit é um projeto em desenvolvimento da Buildit Labs. O conteúdo deste site é informativo e não constitui contrato nem oferta.',
    'footer-rights': 'Todos os direitos reservados.',
    'cookie-text': 'Usamos armazenamento essencial (idioma) e serviços de terceiros (Formspree). Consulta a nossa <a href="./cookies/">Política de Cookies</a>.',
    'cookie-reject': 'Recusar não essenciais',
    'cookie-accept': 'Aceitar',
    'form-success': 'Obrigado! Avisamos-te quando o Planit estiver disponível.',
    'form-error': 'Não foi possível enviar. Escreve para hello@getplanit.app',
    'form-config': 'Configura o Formspree em site.js (formspreeEndpoint).',
    'hero-lede': 'Votem a data, dividam as despesas e tenham o plano sempre à mão.',
    'occ-title': 'Um plano para cada ocasião',
    'f7-title': 'MIA, a tua assistente',
    'f7-desc': 'Diz-lhe o que vos apetece e ela propõe um plano com atividades. Tu decides o que fica guardado.',
    'f8-title': 'Chat do plano',
    'f8-desc': 'O que conversam fica junto do plano, sem se perder noutros grupos.',
    'occ-viaje': 'Viagens',
    'occ-cena': 'Jantares',
    'occ-cumple': 'Aniversários',
    'occ-playa': 'Dias de praia',
    'occ-camping': 'Campismo',
    'occ-cine': 'Noites de cinema',
    'occ-boda': 'Casamentos',
    'occ-partido': 'Dias de jogo',
  },
  it: {
    'nav-features': 'Funzioni',
    'nav-process': 'Come funziona',
    'nav-compare': 'Perché',
    'nav-faq': 'FAQ',
    'nav-guides': 'Guide',
    'notify-me': 'Avvisami',
    'hero-title': 'Organizza viaggi e piani con gli amici senza il caos del gruppo',
    'hero-coming': 'Presto su iOS e Android',
    'notify-me-cta': 'Avvisami al lancio',
    'mock-vote-opt': '15–20 lug',
    'mock-vote-opt-count': '7 voti',
    'mock-vote-base': '22–28 lug',
    'mock-vote-base-count': '4 voti',
    'mock-vote-pes': 'Agosto',
    'mock-vote-pes-count': '1 voto',
    'compare-chat-1': 'Ana: quando partiamo?',
    'compare-chat-2': 'Luis: non so, guardate sopra',
    'compare-chat-3': 'María: ???',
    'compare-chat-4': 'Io: qualcuno ha Planit?',
    'compare-chat-lost': '… 47 messaggi dopo …',
    'compare-chat-warn': 'Tutto mescolato · date perse · spese non divise',
    'compare-tag-dates': 'Data vincente · 15–20 lug',
    'process-title': 'Dall’idea al piano in tre passi',
    'step-1-title': 'Crea il piano',
    'step-1-desc': 'Crea il piano e aggiungi attività con date, luoghi e dettagli.',
    'step-2-title': 'Invita il gruppo',
    'step-2-desc': 'Condividi un codice, un link o un QR. Proponi opzioni e dividi le spese.',
    'step-3-title': 'Decidi e organizza',
    'step-3-desc': 'Vota nei sondaggi, chatta nel piano, dividi le spese e ricevi promemoria.',
    'features-title': 'Tutto ciò che ti serve per pianificare con gli amici',
    'features-subtitle': 'Sondaggi, spese, inviti, chat e MIA. Niente fogli di calcolo né thread persi.',
    'f1-title': 'Piani e attività',
    'f1-desc': 'Crea il piano e organizza le attività: date, luoghi, note e responsabili.',
    'f2-title': 'Dividere le spese',
    'f2-desc': 'Registra spese, saldi e chi deve a chi. Conti chiari per tutto il gruppo.',
    'f3-title': 'Sondaggi',
    'f3-desc': 'Il gruppo decide date e luoghi votando fino alla decisione finale.',
    'f4-title': 'Notifiche',
    'f4-desc': 'Promemoria e avvisi così nessuno perde una scadenza o un aggiornamento.',
    'f6-title': 'Partecipanti',
    'f6-desc': 'Tutto il gruppo vede lo stesso piano. Ruoli, inviti e stato condiviso.',
    'compare-title': 'Lascia dietro il caos del gruppo',
    'compare-subtitle': 'Lo stesso viaggio, prima in una chat e poi su Planit.',
    'compare-left': 'Chat di gruppo',
    'compare-right': 'Planit',
    'faq-title': 'Domande frequenti',
    'faq-q1': 'Planit è gratis?',
    'faq-a1': 'Sì. Planit sarà gratuito al lancio. Unisciti alla lista e ti avviseremo quando sarà disponibile.',
    'faq-q2': 'A cosa serve Planit?',
    'faq-a2': 'Per organizzare piani con gli amici: viaggi, cene, feste ed eventi. Include sondaggi data/luogo, attività, spese condivise, inviti con codice o QR, chat del piano, l’assistente MIA e promemoria.',
    'faq-q3': 'Quando sarà disponibile?',
    'faq-a3': 'Stiamo preparando il lancio su App Store e Google Play. Unisciti alla lista e ti avviseremo.',
    'faq-q4': 'Quali dati raccoglie questo sito?',
    'faq-a4': 'Solo la tua email se ti unisci alla lista d’attesa. Non vendiamo i tuoi dati. Consulta l’Informativa sulla privacy.',
    'faq-q5': 'Planit sostituisce WhatsApp?',
    'faq-a5': 'No. WhatsApp resta per chattare; Planit è dove vive il piano: votazioni, attività e spese.',
    'faq-q6': 'Serve a dividere le spese di un viaggio?',
    'faq-a6': 'Sì. Registrate le spese, vedete chi deve a chi e saldate i conti.',
    'faq-q7': 'Posso fare sondaggi di date come su Doodle?',
    'faq-a7': 'Sì, con decisione finale nello stesso piano.',
    'faq-q8': 'È per piani pubblici o conoscere gente?',
    'faq-a8': 'No. Planit è per gruppi privati di amici, non un marketplace né discovery locale.',
    'cta-title': 'Vuoi essere tra i primi?',
    'cta-subtitle': 'Lista d’attesa per il lancio su iOS e Android.',
    'cta-placeholder': 'tu@email.com',
    'cta-button': 'Avvisami',
    'terms-text': 'Confermo di avere almeno 16 anni e di aver letto e accettato i <a href="./terminos/">Termini e Condizioni</a>, l’<a href="./privacidad/">Informativa sulla privacy</a> e l’<a href="./aviso-legal/">Avviso legale</a>.',
    'marketing-text': 'Accetto di ricevere email promozionali e novità su Planit (opzionale). Posso cancellarmi in qualsiasi momento.',
    'privacy-policy': 'La tua email è usata solo per gestire la lista d’attesa. Gli invii passano da <a href="https://formspree.io" target="_blank" rel="noopener noreferrer">Formspree</a>. Non vendiamo i tuoi dati. Consulta la nostra <a href="./privacidad/">Informativa sulla privacy</a>.',
    'disclaimer-short': 'Planit è in sviluppo. Iscriversi alla lista non garantisce accesso, data di lancio né disponibilità nella tua regione.',
    'footer-explore-aria': 'Esplora',
    'footer-legal-aria': 'Legale',
    'footer-explore-plans': 'Organizzare piani',
    'footer-explore-trip': 'Viaggio',
    'footer-explore-farewell': 'Addio al celibato',
    'footer-explore-meetup': 'Uscita',
    'footer-explore-weekend': 'Weekend',
    'footer-explore-expenses': 'Spese',
    'footer-explore-polls': 'Sondaggi',
    'footer-explore-mia': 'MIA',
    'footer-explore-whatsapp': 'WhatsApp',
    'footer-explore-guides': 'Guide',
    'footer-explore-support': 'Supporto',
    'footer-explore-about': 'Cos’è Planit',
    'footer-terms': 'Termini',
    'footer-privacy': 'Privacy',
    'footer-legal': 'Avviso legale',
    'footer-cookies': 'Cookie',
    'footer-contact': 'Contatto',
    'footer-disclaimer': 'Planit è un progetto in sviluppo di Buildit Labs. I contenuti di questo sito sono informativi e non costituiscono contratto né offerta.',
    'footer-rights': 'Tutti i diritti riservati.',
    'cookie-text': 'Usiamo archiviazione essenziale (lingua) e servizi di terzi (Formspree). Consulta la nostra <a href="./cookies/">Cookie Policy</a>.',
    'cookie-reject': 'Rifiuta non essenziali',
    'cookie-accept': 'Accetta',
    'form-success': 'Grazie! Ti avviseremo quando Planit sarà disponibile.',
    'form-error': 'Invio non riuscito. Scrivici a hello@getplanit.app',
    'form-config': 'Configura Formspree in site.js (formspreeEndpoint).',
    'hero-lede': 'Votate la data, dividete le spese e tenete il piano sempre a portata di mano.',
    'occ-title': 'Un piano per ogni occasione',
    'f7-title': 'MIA, la tua assistente',
    'f7-desc': 'Dille cosa vi va di fare e ti propone un piano con attività. Decidi tu cosa salvare.',
    'f8-title': 'Chat del piano',
    'f8-desc': 'Quello che vi dite resta insieme al piano, senza perdersi in altri gruppi.',
    'occ-viaje': 'Viaggi',
    'occ-cena': 'Cene',
    'occ-cumple': 'Compleanni',
    'occ-playa': 'Giornate al mare',
    'occ-camping': 'Campeggio',
    'occ-cine': 'Serate cinema',
    'occ-boda': 'Matrimoni',
    'occ-partido': 'Partite',
  },
};

const SUPPORTED_LANGS = ['en', 'es', 'fr', 'de', 'pt', 'it'];

/** Prefer browser language (es→Spanish, en-GB→English, …). Default English. No GPS needed. */
function detectBrowserLanguage() {
  const candidates = [...(navigator.languages || []), navigator.language || ''];
  for (const raw of candidates) {
    const tag = String(raw || '').toLowerCase();
    if (!tag) continue;
    const primary = tag.split('-')[0];
    if (SUPPORTED_LANGS.includes(primary)) return primary;
  }
  return 'en';
}

function resolveInitialLanguage() {
  const saved = localStorage.getItem('planit-lang');
  if (saved && SUPPORTED_LANGS.includes(saved)) return saved;
  return detectBrowserLanguage();
}

let currentLang = resolveInitialLanguage();

function setLanguage(lang) {
  currentLang = SUPPORTED_LANGS.includes(lang) ? lang : 'en';
  localStorage.setItem('planit-lang', currentLang);
  document.documentElement.lang = currentLang;
  const strings = translations[currentLang];

  document.querySelectorAll('[data-lang]').forEach((el) => {
    const text = strings[el.getAttribute('data-lang')];
    if (text) el.innerHTML = text;
  });
  document.querySelectorAll('[data-lang-aria]').forEach((el) => {
    const text = strings[el.getAttribute('data-lang-aria')];
    if (text) el.setAttribute('aria-label', text);
  });
  document.querySelectorAll('[data-lang-placeholder]').forEach((el) => {
    const text = strings[el.getAttribute('data-lang-placeholder')];
    if (text) el.placeholder = text;
  });

  const sw = document.getElementById('language-switcher');
  if (sw) sw.value = currentLang;
  const consentLang = document.getElementById('consent-language-field');
  if (consentLang) consentLang.value = currentLang;
}

/** Marca en el menú la sección que se está leyendo. */
function initActiveSection() {
  const links = [...document.querySelectorAll('.header-nav a[href^="#"], .mobile-nav a[href^="#"]')];
  const sections = [...new Set(links.map((a) => a.getAttribute('href').slice(1)))]
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  if (!sections.length || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        links
          .filter((a) => a.getAttribute('href') === `#${entry.target.id}`)
          .forEach((a) => a.classList.toggle('is-active', entry.isIntersecting));
      });
    },
    { rootMargin: '-40% 0px -55% 0px' }
  );
  sections.forEach((section) => observer.observe(section));
}

function initMobileNav() {
  const toggle = document.getElementById('mobile-nav-toggle');
  const nav = document.getElementById('mobile-nav');
  if (!toggle || !nav) return;

  const close = () => {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  };

  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', close));
  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && !toggle.contains(e.target)) close();
  });
}

function initCookieBanner() {
  const banner = document.getElementById('cookie-banner');
  const accept = document.getElementById('cookie-accept');
  const reject = document.getElementById('cookie-reject');
  if (!banner) return;

  if (!localStorage.getItem(COOKIE_CONSENT_KEY)) {
    banner.classList.remove('hidden');
  }

  const hide = () => banner.classList.add('hidden');

  accept?.addEventListener('click', () => {
    localStorage.setItem(COOKIE_CONSENT_KEY, 'accepted');
    hide();
  });
  reject?.addEventListener('click', () => {
    localStorage.setItem(COOKIE_CONSENT_KEY, 'rejected');
    hide();
  });
}

function initWaitlistForm() {
  const form = document.getElementById('waitlist-form');
  const status = document.getElementById('form-status');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const termsChecked = document.getElementById('terms')?.checked;
    document.getElementById('privacy-accepted-field').value = termsChecked ? 'yes' : 'no';
    document.getElementById('marketing-consent-field').value = document.getElementById('marketing')?.checked
      ? 'yes'
      : 'no';
    document.getElementById('consent-language-field').value = currentLang;

    let tsField = form.querySelector('input[name="consent_timestamp"]');
    if (!tsField) {
      tsField = document.createElement('input');
      tsField.type = 'hidden';
      tsField.name = 'consent_timestamp';
      form.appendChild(tsField);
    }
    tsField.value = new Date().toISOString();

    const endpoint = PLANIT_SITE.formspreeEndpoint;
    if (!endpoint || endpoint.includes('YOUR_FORM_ID')) {
      status.textContent = translations[currentLang]['form-config'];
      status.className = 'is-error';
      return;
    }

    const fd = new FormData(form);
    fd.append('_subject', '[Planit] Waitlist');
    if (!fd.get('product')) fd.append('product', 'Planit');

    status.className = '';
    status.textContent = '…';

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        body: fd,
        headers: { Accept: 'application/json' },
      });
      if (res.ok) {
        status.textContent = translations[currentLang]['form-success'];
        status.className = 'is-ok';
        form.reset();
        document.getElementById('privacy-accepted-field').value = 'no';
        document.getElementById('marketing-consent-field').value = 'no';
      } else {
        throw new Error('bad response');
      }
    } catch {
      status.textContent = translations[currentLang]['form-error'];
      status.className = 'is-error';
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  document.getElementById('language-switcher')?.addEventListener('change', (e) => setLanguage(e.target.value));

  setLanguage(currentLang);
  initActiveSection();
  initMobileNav();
  initCookieBanner();
  initWaitlistForm();
});
