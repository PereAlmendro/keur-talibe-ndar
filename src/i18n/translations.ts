export type Language = 'es' | 'fr';

export const translations = {
  es: {
    nav: {
      home: 'Inicio',
      about: 'Quiénes somos',
      projects: 'Proyectos',
      stays: 'Estancias',
      contact: 'Contacto',
      donate: 'Colabora',
      openMenu: 'Abrir menú',
      closeMenu: 'Cerrar menú',
    },
    home: {
      badge: 'Saint-Louis, Senegal · Desde 2018',
      heroTitle: 'Acompañando la infancia y los derechos de los niños talibés',
      heroSubtitle:
        'Somos una asociación local sin ánimo de lucro en el barrio de Pikine, Saint-Louis. Trabajamos mano a mano con las comunidades y las daaras para garantizar educación, salud, alimentación y dignidad.',
      heroPrimaryCta: 'Colabora con nosotros',
      heroSecondaryCta: 'Conoce nuestra labor',
      stats: [
        { value: '2018', label: 'Año de fundación en Saint-Louis' },
        { value: '100%', label: 'Gestión local y comunitaria' },
        { value: '4 pilares', label: 'Educación, salud, alimentación y derechos' },
        { value: 'Pikine', label: 'Corazón de nuestra acción en Ndar' },
      ],
      contextEyebrow: 'Nuestra realidad',
      contextTitle: '¿Quiénes son los niños talibés?',
      contextP1:
        'En Senegal, miles de niños son enviados desde zonas rurales a escuelas coránicas tradicionales llamadas daaras para recibir formación religiosa y comunitaria. Debido a la pobreza estructural, muchos de ellos se ven obligados a pasar horas pidiendo en la calle para cubrir necesidades básicas.',
      contextP2:
        'En Keur Talibé Ndar creemos en soluciones construidas desde dentro: dialogamos con los maestros (marabouts), apoyamos la mejora de las condiciones de vida en las daaras y acompañamos a cada niño para proteger su infancia y su futuro.',
      contextCta: 'Leer nuestra historia',
      pillarsEyebrow: 'Líneas de acción',
      pillarsTitle: 'Cómo trabajamos sobre el terreno',
      pillarsSubtitle:
        'Cada proyecto nace de las necesidades reales detectadas por nuestro equipo local en Saint-Louis.',
      pillars: [
        {
          title: 'Educación y alfabetización',
          description:
            'Clases de apoyo escolar, lectura, escritura y actividades lúdicas que abren oportunidades reales de futuro.',
        },
        {
          title: 'Salud y seguimiento médico',
          description:
            'Atención sanitaria básica, curas diarias, higiene, prevención y derivación médica cuando un niño lo necesita.',
        },
        {
          title: 'Alimentación y dignidad',
          description:
            'Refuerzo nutricional y apoyo alimentario directo para reducir la vulnerabilidad y la mendicidad en las calles.',
        },
        {
          title: 'Defensa de derechos y daaras',
          description:
            'Trabajo respetuoso con las comunidades locales y responsables de daaras para mejorar infraestructuras y protección infantil.',
        },
      ],
      calendarBadge: 'Campaña solidaria activa',
      calendarTitle: 'Calendarios Solidarios 2027',
      calendarDescription:
        'Ya puedes reservar tu Calendario Solidario 2027 de Keur Talibé Ndar. Cada ejemplar contribuye directamente a sostener los programas diarios en Saint-Louis.',
      calendarCta: 'Reservar calendario 2027',
      calendarNote: 'Se abre el formulario oficial de reserva.',
      finalCtaTitle: 'Tu apoyo construye presente y futuro en Saint-Louis',
      finalCtaSubtitle:
        'Puedes colaborar mediante transferencia bancaria, adquiriendo el calendario solidario o compartiendo nuestra labor.',
      finalCtaButton: 'Ver cómo colaborar',
    },
    about: {
      eyebrow: 'Quiénes somos',
      title: 'Una iniciativa local nacida desde la comunidad de Saint-Louis',
      subtitle:
        'Keur Talibé Ndar («La casa del talibé en Saint-Louis») surge en 2018 de un grupo de jóvenes senegaleses comprometidos con transformar la realidad de la infancia vulnerable desde el respeto cultural.',
      storyTitle: 'Nuestro origen y enfoque',
      storyP1:
        'Ndar es el nombre histórico en wolof de Saint-Louis, una de las ciudades de Senegal con mayor presencia de niños talibés. Frente a enfoques asistencialistas puntuales, Keur Talibé Ndar nació con la convicción de que el cambio duradero solo es posible desde el liderazgo local.',
      storyP2:
        'Desde el barrio de Pikine trabajamos codo con codo con las familias, los responsables de las daaras y redes solidarias internacionales (como la asociación hermana Ñoo Far en España), tendiendo puentes de cooperación honesta y transparente.',
      valuesTitle: 'Nuestros valores',
      values: [
        {
          title: 'Liderazgo local',
          description:
            'Las decisiones y prioridades se definen directamente desde el equipo en terreno en Saint-Louis.',
        },
        {
          title: 'Respeto cultural',
          description:
            'Construimos diálogo con la comunidad y las daaras, evitando soluciones impuestas desde fuera.',
        },
        {
          title: 'Transparencia',
          description:
            'Cada aportación se destina íntegramente a las necesidades educativas, sanitarias y alimentarias de los niños.',
        },
      ],
    },
    projects: {
      eyebrow: 'Proyectos en terreno',
      title: 'Acción diaria en Pikine, Saint-Louis',
      subtitle:
        'Acompañamos de forma integral a los niños talibés combinando atención inmediata con proyectos comunitarios sostenibles.',
      items: [
        {
          tag: 'Educación',
          title: 'Espacio de aprendizaje y juego',
          description:
            'Sesiones de alfabetización en francés y wolof, refuerzo escolar, talleres artísticos y tiempo seguro para jugar y ser niños.',
          image: '/images/education-community.jpg',
        },
        {
          tag: 'Salud y Nutrición',
          title: 'Cuidados sanitarios y refuerzo alimentario',
          description:
            'Botiquín comunitario, curas dermatológicas, acceso a medicamentos básicos, higiene diaria y apoyo con comidas nutritivas.',
          image: '/images/health-care.jpg',
        },
        {
          tag: 'Comunidad',
          title: 'Mejora de daaras y sensibilización',
          description:
            'Rehabilitación de espacios de descanso, mosquiteras, esterillas y sensibilización comunitaria sobre los derechos de la infancia.',
          image: '/images/hero-saint-louis.jpg',
        },
      ],
      ctaTitle: '¿Quieres apoyar alguno de estos proyectos?',
      ctaButton: 'Cómo colaborar',
    },
    donate: {
      eyebrow: 'Colabora',
      title: 'Acompáñanos para seguir protegiendo la infancia',
      subtitle:
        'Cada aportación, grande o pequeña, llega directamente a los programas de educación, salud y alimentación de Keur Talibé Ndar en Saint-Louis.',
      bankTitle: 'Aportación por transferencia bancaria',
      bankSubtitle:
        'Puedes realizar una donación puntual o programar una transferencia periódica desde tu banco con los siguientes datos:',
      placeholderNotice:
        'Datos bancarios temporales de ejemplo: sustituye el IBAN en src/config/organization.ts antes de publicar.',
      holderLabel: 'Titular',
      bankLabel: 'Entidad',
      ibanLabel: 'IBAN / Número de cuenta',
      bicLabel: 'BIC / SWIFT',
      conceptLabel: 'Concepto sugerido',
      copyButton: 'Copiar IBAN',
      copiedButton: '¡IBAN copiado!',
      receiptNote:
        'Si deseas confirmación de tu aportación o más información sobre el destino de los fondos, escríbenos a',
      otherWaysTitle: 'Otras formas de colaborar',
      calendarCardTitle: 'Calendarios Solidarios 2027',
      calendarCardDesc:
        'Consigue el calendario anual de la asociación y ayuda a financiar las actividades del próximo año.',
      calendarCardCta: 'Pedir calendario',
      shareCardTitle: 'Difunde en redes sociales',
      shareCardDesc:
        'Síguenos en Instagram y comparte nuestras publicaciones para dar visibilidad a la realidad de los niños talibés.',
      shareCardCta: 'Ir a Instagram',
      allyCardTitle: 'Empresas, escuelas y colectivos',
      allyCardDesc:
        '¿Quieres organizar un evento solidario, una colecta o una colaboración educativa? Hablemos.',
      allyCardCta: 'Contactar con el equipo',
    },
    stays: {
      eyebrow: 'Estancias solidarias',
      title: 'Conoce Saint-Louis desde la convivencia y el respeto',
      subtitle:
        'Más que un viaje turístico o un voluntariado convencional, proponemos estancias de inmersión cultural para comprender la realidad local y apoyar el trabajo del equipo en terreno.',
      points: [
        {
          title: 'Inmersión comunitaria real',
          description:
            'Convivencia en Saint-Louis junto al equipo local, conociendo de primera mano la cultura senegalesa y la labor en las daaras.',
        },
        {
          title: 'Enfoque responsable',
          description:
            'Priorizamos siempre el bienestar de los menores, la escucha y el respeto, evitando dinámicas invasivas.',
        },
        {
          title: 'Intercambio mutuo',
          description:
            'Un puente de aprendizaje compartido entre visitantes y comunidad local que continúa al regresar a casa.',
        },
      ],
      ctaTitle: '¿Te gustaría informarte sobre próximas fechas en 2027?',
      ctaDesc:
        'Consulta nuestro dossier informativo de Estancias en Senegal 2027 o escríbenos contándonos tus intereses y disponibilidad.',
      pdfButton: 'Ver dossier Estancias 2027 (PDF)',
      ctaButton: 'Solicitar información',
    },
    contact: {
      eyebrow: 'Contacto',
      title: 'Estamos cerca, hablemos',
      subtitle:
        'Si tienes dudas sobre nuestros proyectos, colaboraciones, estancias o el Calendario 2027, escríbenos y te responderemos lo antes posible.',
      infoTitle: 'Información directa',
      emailLabel: 'Correo electrónico',
      locationLabel: 'Ubicación',
      socialLabel: 'Instagram',
      formTitle: 'Envíanos un mensaje',
      nameLabel: 'Nombre',
      namePlaceholder: 'Tu nombre',
      emailInputLabel: 'Correo electrónico',
      emailPlaceholder: 'tu@email.com',
      messageLabel: 'Mensaje',
      messagePlaceholder: 'Cuéntanos en qué podemos ayudarte o cómo te gustaría colaborar...',
      submitButton: 'Abrir correo con este mensaje',
      helperNote:
        'Por sencillez y sin costes de servidor, este formulario prepara directamente un correo hacia keurtalibendar@gmail.com.',
    },
    footer: {
      description:
        'Asociación local sin ánimo de lucro en Saint-Louis, Senegal, comprometida con los derechos, la educación y el bienestar de los niños talibés.',
      navTitle: 'Navegación',
      contactTitle: 'Contacto',
      rights: 'Todos los derechos reservados.',
    },
    previewDonorbox: {
      badge: 'Vista previa interna · No indexada',
      title: 'Previsualización de integración Donorbox',
      subtitle:
        'Esta ruta oculta (/preview-donorbox) no aparece en el menú público. Permite comprobar cómo quedarán tanto el formulario embebido (inline) como el botón modal (popup) cuando activéis vuestra cuenta de Donorbox.',
      testUrlTitle: 'Probar con una URL de campaña real (opcional)',
      testUrlDesc:
        'Si ya tenéis una campaña creada o queréis probar una URL de Donorbox, pégala aquí para cargar el iframe oficial en directo. En producción se configurará mediante la variable VITE_DONORBOX_CAMPAIGN_URL en Vercel.',
      testUrlPlaceholder: 'https://donorbox.org/tu-campana',
      applyUrl: 'Cargar campaña',
      resetDemo: 'Volver al simulador',
      inlineTitle: '1. Formulario embebido (Inline)',
      inlineDesc: 'Ideal para sustituir o complementar la página pública /colabora.',
      popupTitle: '2. Botón Popup Modal',
      popupDesc: 'Ideal para el botón «Donar» en la barra de navegación y el Hero.',
      popupButtonLabel: 'Donar ahora (Demo Popup)',
      popupDemoAlert:
        'Modo vista previa: cuando configures VITE_DONORBOX_CAMPAIGN_URL, este botón abrirá directamente el modal seguro de Donorbox sobre la web.',
      demoBanner: 'Simulador visual (sin cuenta de Donorbox conectada todavía)',
      demoOneTime: 'Puntual',
      demoMonthly: 'Mensual',
      demoCoverFees: 'Quiero cubrir las comisiones (~4,5%) para que llegue el 100% a Keur Talibé Ndar',
      demoSubmit: 'Continuar con la donación (Vista previa)',
      demoFootnote: 'Pago seguro vía Stripe / PayPal / SEPA cuando Donorbox esté activo.',
    },
  },
  fr: {
    nav: {
      home: 'Accueil',
      about: 'Qui sommes-nous',
      projects: 'Projets',
      stays: 'Séjours',
      contact: 'Contact',
      donate: 'Soutenir',
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
    },
    home: {
      badge: 'Saint-Louis, Sénégal · Depuis 2018',
      heroTitle: "Accompagner l'enfance et les droits des enfants talibés",
      heroSubtitle:
        "Nous sommes une association locale à but non lucratif basée à Pikine, Saint-Louis. Nous travaillons main dans la main avec les communautés et les daaras pour garantir éducation, santé, alimentation et dignité.",
      heroPrimaryCta: 'Nous soutenir',
      heroSecondaryCta: 'Découvrir nos actions',
      stats: [
        { value: '2018', label: 'Année de création à Saint-Louis' },
        { value: '100%', label: 'Gestion locale et communautaire' },
        { value: '4 piliers', label: 'Éducation, santé, alimentation et droits' },
        { value: 'Pikine', label: 'Cœur de notre action à Ndar' },
      ],
      contextEyebrow: 'Notre réalité',
      contextTitle: 'Qui sont les enfants talibés ?',
      contextP1:
        "Au Sénégal, des milliers d'enfants sont confiés à des écoles coraniques traditionnelles appelées daaras. En raison de la pauvreté structurelle, nombre d'entre eux sont contraints de mendier chaque jour dans la rue pour subvenir aux besoins essentiels.",
      contextP2:
        "Chez Keur Talibé Ndar, nous croyons aux solutions portées de l'intérieur : nous dialoguons avec les maîtres coraniques (marabouts), améliorons les conditions de vie dans les daaras et accompagnons chaque enfant pour protéger son enfance et son avenir.",
      contextCta: 'Lire notre histoire',
      pillarsEyebrow: "Axes d'action",
      pillarsTitle: 'Comment nous agissons sur le terrain',
      pillarsSubtitle:
        'Chaque projet répond aux besoins concrets identifiés par notre équipe locale à Saint-Louis.',
      pillars: [
        {
          title: 'Éducation et alphabétisation',
          description:
            "Cours de soutien, lecture, écriture et ateliers ludiques pour ouvrir de vraies perspectives d'avenir.",
        },
        {
          title: 'Santé et suivi médical',
          description:
            "Soins de base, hygiène quotidienne, prévention et orientation médicale dès qu'un enfant en a besoin.",
        },
        {
          title: 'Alimentation et dignité',
          description:
            'Soutien nutritionnel direct afin de réduire la vulnérabilité et la mendicité dans les rues.',
        },
        {
          title: 'Droits de l’enfant et daaras',
          description:
            'Travail respectueux avec les communautés locales et les responsables de daaras pour améliorer les conditions d’accueil.',
        },
      ],
      calendarBadge: 'Campagne solidaire en cours',
      calendarTitle: 'Calendriers Solidaires 2027',
      calendarDescription:
        'Réservez dès maintenant votre Calendrier Solidaire 2027 de Keur Talibé Ndar. Chaque exemplaire soutient directement nos programmes quotidiens à Saint-Louis.',
      calendarCta: 'Réserver le calendrier 2027',
      calendarNote: 'Ouvre le formulaire officiel de réservation.',
      finalCtaTitle: 'Votre soutien construit le présent et l’avenir à Saint-Louis',
      finalCtaSubtitle:
        'Vous pouvez nous aider par virement bancaire, en commandant le calendrier solidaire ou en partageant nos actions.',
      finalCtaButton: 'Voir comment soutenir',
    },
    about: {
      eyebrow: 'Qui sommes-nous',
      title: 'Une initiative locale née au cœur de la communauté de Saint-Louis',
      subtitle:
        "Keur Talibé Ndar (« La maison du talibé à Saint-Louis ») a été fondée en 2018 par un groupe de jeunes Sénégalais engagés pour améliorer la vie des enfants vulnérables dans le respect culturel.",
      storyTitle: 'Notre origine et notre approche',
      storyP1:
        "Ndar est le nom historique en wolof de Saint-Louis, l'une des villes du Sénégal comptant le plus grand nombre d'enfants talibés. Face aux réponses ponctuelles, Keur Talibé Ndar est née de la conviction qu'un changement durable repose sur le leadership local.",
      storyP2:
        "Depuis le quartier de Pikine, nous collaborons avec les familles, les responsables de daaras et des partenaires solidaires internationaux (tels que l'association partenaire Ñoo Far en Espagne) dans un esprit de coopération transparente.",
      valuesTitle: 'Nos valeurs',
      values: [
        {
          title: 'Leadership local',
          description:
            'Les priorités et décisions sont définies directement par notre équipe sur le terrain à Saint-Louis.',
        },
        {
          title: 'Respect culturel',
          description:
            "Nous privilégions le dialogue avec la communauté et les daaras, loin des solutions imposées de l'extérieur.",
        },
        {
          title: 'Transparence',
          description:
            'Chaque contribution finance intégralement les besoins éducatifs, sanitaires et alimentaires des enfants.',
        },
      ],
    },
    projects: {
      eyebrow: 'Projets sur le terrain',
      title: 'Action quotidienne à Pikine, Saint-Louis',
      subtitle:
        'Nous accompagnons les enfants talibés de manière globale en alliant aide immédiate et projets communautaires durables.',
      items: [
        {
          tag: 'Éducation',
          title: "Espace d'apprentissage et de jeu",
          description:
            "Séances d'alphabétisation en français et wolof, soutien scolaire, ateliers créatifs et moments sûrs pour jouer.",
          image: '/images/education-community.jpg',
        },
        {
          tag: 'Santé & Nutrition',
          title: 'Soins de santé et appui alimentaire',
          description:
            'Pharmacie communautaire, soins dermatologiques, accès aux médicaments essentiels, hygiène et repas nutritifs.',
          image: '/images/health-care.jpg',
        },
        {
          tag: 'Communauté',
          title: 'Amélioration des daaras et sensibilisation',
          description:
            "Aménagement d'espaces de repos, moustiquaires, nattes et sensibilisation communautaire aux droits de l'enfant.",
          image: '/images/hero-saint-louis.jpg',
        },
      ],
      ctaTitle: 'Vous souhaitez soutenir l’un de ces projets ?',
      ctaButton: 'Comment aider',
    },
    donate: {
      eyebrow: 'Soutenir',
      title: 'Accompagnez-nous pour continuer à protéger l’enfance',
      subtitle:
        'Chaque contribution, petite ou grande, soutient directement les programmes d’éducation, de santé et d’alimentation de Keur Talibé Ndar à Saint-Louis.',
      bankTitle: 'Don par virement bancaire',
      bankSubtitle:
        'Vous pouvez effectuer un don ponctuel ou programmer un virement régulier depuis votre banque avec les coordonnées ci-dessous :',
      placeholderNotice:
        'Coordonnées bancaires temporaires : remplacez l’IBAN dans src/config/organization.ts avant la mise en ligne.',
      holderLabel: 'Titulaire',
      bankLabel: 'Banque',
      ibanLabel: 'IBAN / Numéro de compte',
      bicLabel: 'BIC / SWIFT',
      conceptLabel: 'Libellé suggéré',
      copyButton: "Copier l'IBAN",
      copiedButton: 'IBAN copié !',
      receiptNote:
        "Pour recevoir une confirmation ou plus d'informations sur l'utilisation des fonds, écrivez-nous à",
      otherWaysTitle: 'Autres façons de nous soutenir',
      calendarCardTitle: 'Calendriers Solidaires 2027',
      calendarCardDesc:
        "Commandez le calendrier annuel de l'association et contribuez au financement des activités de l'année.",
      calendarCardCta: 'Commander le calendrier',
      shareCardTitle: 'Partagez sur les réseaux sociaux',
      shareCardDesc:
        'Suivez-nous sur Instagram et partagez nos publications pour sensibiliser à la situation des enfants talibés.',
      shareCardCta: 'Aller sur Instagram',
      allyCardTitle: 'Entreprises, écoles et collectifs',
      allyCardDesc:
        'Vous souhaitez organiser un événement solidaire, une collecte ou un partenariat éducatif ? Parlons-en.',
      allyCardCta: "Contacter l'équipe",
    },
    stays: {
      eyebrow: 'Séjours solidaires',
      title: 'Découvrir Saint-Louis dans le partage et le respect',
      subtitle:
        "Plus qu'un voyage touristique ou un volontariat classique, nous proposons des séjours d'immersion culturelle pour comprendre la réalité locale et soutenir le travail de l'équipe sur place.",
      points: [
        {
          title: 'Immersion communautaire authentique',
          description:
            "Vie quotidienne à Saint-Louis aux côtés de l'équipe locale, découverte de la culture sénégalaise et du travail dans les daaras.",
        },
        {
          title: 'Approche responsable',
          description:
            "Nous plaçons toujours le bien-être des enfants, l'écoute et le respect au centre de chaque rencontre.",
        },
        {
          title: 'Échange mutuel',
          description:
            'Un pont d’apprentissage réciproque entre visiteurs et communauté locale qui se prolonge au retour.',
        },
      ],
      ctaTitle: 'Vous souhaitez connaître les prochaines dates en 2027 ?',
      ctaDesc:
        'Consultez notre dossier d’information Séjours au Sénégal 2027 ou écrivez-nous en partageant vos motivations et disponibilités.',
      pdfButton: 'Voir le dossier Séjours 2027 (PDF)',
      ctaButton: 'Demander des informations',
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Nous sommes proches, parlons-en',
      subtitle:
        'Pour toute question sur nos projets, partenariats, séjours ou le Calendrier 2027, écrivez-nous et nous vous répondrons rapidement.',
      infoTitle: 'Coordonnées directes',
      emailLabel: 'E-mail',
      locationLabel: 'Localisation',
      socialLabel: 'Instagram',
      formTitle: 'Envoyez-nous un message',
      nameLabel: 'Nom',
      namePlaceholder: 'Votre nom',
      emailInputLabel: 'E-mail',
      emailPlaceholder: 'vous@email.com',
      messageLabel: 'Message',
      messagePlaceholder: 'Expliquez-nous comment nous pouvons vous aider ou comment vous souhaitez collaborer...',
      submitButton: 'Ouvrir votre messagerie avec ce message',
      helperNote:
        'Pour rester simple et sans frais de serveur, ce formulaire prépare directement un e-mail vers keurtalibendar@gmail.com.',
    },
    footer: {
      description:
        "Association locale à but non lucratif à Saint-Louis, Sénégal, engagée pour les droits, l'éducation et le bien-être des enfants talibés.",
      navTitle: 'Navigation',
      contactTitle: 'Contact',
      rights: 'Tous droits réservés.',
    },
    previewDonorbox: {
      badge: 'Aperçu interne · Non indexé',
      title: "Aperçu de l'intégration Donorbox",
      subtitle:
        "Cette page cachée (/preview-donorbox) n'est liée nulle part sur le site public. Elle permet de visualiser le formulaire intégré (inline) et le bouton modal (popup) en attendant la création de votre compte Donorbox.",
      testUrlTitle: 'Tester une URL de campagne réelle (optionnel)',
      testUrlDesc:
        'Collez ici une URL Donorbox pour charger le véritable iframe en direct. En production, elle sera définie via VITE_DONORBOX_CAMPAIGN_URL dans Vercel.',
      testUrlPlaceholder: 'https://donorbox.org/votre-campagne',
      applyUrl: 'Charger la campagne',
      resetDemo: 'Revenir au simulateur',
      inlineTitle: '1. Formulaire intégré (Inline)',
      inlineDesc: 'Idéal pour la page publique /colabora.',
      popupTitle: '2. Bouton Popup Modal',
      popupDesc: 'Idéal pour le bouton « Soutenir » dans la barre de navigation et le Hero.',
      popupButtonLabel: 'Faire un don (Démo Popup)',
      popupDemoAlert:
        'Mode aperçu : dès que VITE_DONORBOX_CAMPAIGN_URL sera configurée, ce bouton ouvrira directement le modal sécurisé Donorbox.',
      demoBanner: 'Simulateur visuel (aucun compte Donorbox connecté pour le moment)',
      demoOneTime: 'Ponctuel',
      demoMonthly: 'Mensuel',
      demoCoverFees: 'Je couvre les frais (~4,5 %) pour que 100 % parvienne à Keur Talibé Ndar',
      demoSubmit: 'Continuer le don (Aperçu)',
      demoFootnote: 'Paiement sécurisé via Stripe / PayPal / SEPA une fois Donorbox activé.',
    },
  },
} as const;

export type Translations = (typeof translations)[Language];
