/* record-i18n.js: German, French and Spanish for the Experience and Education entries.
   Load before the page's inline script. English lives in the page data.

   One array per entry id, in page order:
     Experience  [role, summary, ...highlights]
     Education   [program, intro, then for each section: heading, ...items]
   Keep the same number of lines and the same [[figures]] as the English,
   and update all three when the English changes. Organisation names stay as they are. */
window.RECORD_I18N = {
  de: {
    present: "heute",
    e10: [
      "Schatzmeister",
      "Verantwortlich für die Finanzen aller Studierenden im Programm und Entwickler der Anwendung, mit der Betreuende und Studierende Erstattungen abwickeln.",
      "Entwicklung des Erstattungstools von Anfang bis Ende: Betreuende sehen, was jedem zusteht, Studierende erfassen die Ausgaben zu ihren Praktikumsaktivitäten.",
      "Mitglied des Teams für die Ausweitung der Organisation nach Frankreich, einschließlich Aufbau einer neuen Niederlassung und ihres Betriebs.",
      "Entwicklung von Start-up-Konzepten in Ignition-Programmen zur Vorbereitung eines ESA-Förderantrags, der noch eingereicht werden muss."
    ],
    e1: [
      "Organisator interkultureller Veranstaltungen",
      "Planung und Durchführung von [[fünf]] interkulturellen Veranstaltungen für Studierende, Lehrende und Mitarbeitende der ISU."
    ],
    e8: [
      "Freiwilliger für humanitäre Einsätze",
      "Grenzüberschreitende Hilfe in einem aktiven Konfliktgebiet: [[über 20 Geflüchtete]] von Polen nach Deutschland gebracht und [[rund 12 Tonnen]] Hilfsgüter geliefert, als [[dreisprachige]] Kontaktperson für Englisch, Deutsch und Russisch.",
      "Koordination von [[mehr als 5 Versorgungsfahrten]] nach Uschhorod in der Ukraine sowie nach Krakau und Przemyśl in Polen.",
      "Organisation von Notunterkünften für Frauen und Kinder, nachdem eine Aufnahmestelle ohne Vorwarnung geschlossen hatte.",
      "Übersetzung deutscher und russischer Unterlagen, damit eine neu angekommene Familie ihren Aufenthalt beantragen konnte."
    ],
    e2: [
      "Planer der Konferenz der Missionschefs",
      "Planung einer Vier-Sterne-Konferenz mit [[über 46 US-Botschaftern]] und Geschäftsträgern, in Abstimmung mit Verteidigungsministerium, Außenministerium und NATO zur europäischen Sicherheit. Ausgezeichnet mit einem [[4-Star Coin]] des Befehlshabers von USEUCOM.",
      "Kontaktperson zwischen Protokoll, Außenministerium und verbündeten Botschaften für hochrangige Gäste.",
      "Aufbau eines Serienbriefs mit Excel und Word, der Akkreditierungen für [[über 46 Gäste]] ganz ohne manuelle Eingabe erstellte.",
      "Live-Betreuung von [[über 60 Mikrofonen]] und der Nebenräume während der gesamten Veranstaltung.",
      "Überreicht wurde der Coin von [[General Christopher Cavoli]], Befehlshaber von USEUCOM und Oberster Alliierter Befehlshaber Europa."
    ],
    e3: [
      "Programmassistent für Kinder und Jugendliche",
      "Leitung einer Gruppe von [[20 Kindern]] in einer Einrichtung, die [[über 100]] Kinder besuchten, und Entwicklung einer Automatisierung, die dem Team rund [[300 Stunden]] im Jahr zurückgab.",
      "Zusammenarbeit mit einem [[20-köpfigen]] Kita-Team und einem [[10-köpfigen]] Team im Jugendzentrum.",
      "Aufbau eines Serienbriefs mit Excel und Word für die täglichen Berichte, der rund [[6 Stunden pro Woche]] sparte.",
      "Verfassen der Standardabläufe für Berichte und Workshops, damit die Arbeit auch nach meinem Weggang weiterlief.",
      "Gründung eines MINT-Clubs: Raketentechnik, Aerodynamik und chemische Reaktionen.",
      "Zusammenlegung der Gruppen des Boys and Girls Club zu einem gemeinsamen Programm für Alltagskompetenzen.",
      "Geschult in Sonderpädagogik, Lebensmittelhygiene, Erster Hilfe, Wiederbelebung und Diabetesversorgung für Kinder und Jugendliche von [[1 bis 16 Jahren]]."
    ],
    e4: [
      "Praktikant für Kongressangelegenheiten",
      "Auswertung von [[über 4.000 Seiten]] des National Defense Authorization Act, dabei Verschiebungen bei Finanzierung und Politik herausgearbeitet, die der Führungsebene entgangen waren.",
      "Verfassen von [[über 10 Kurzberichten]] zur Vorbereitung eines Vier-Sterne-Befehlshabers (General Cavoli) auf Anhörungen vor HASC und SASC.",
      "Aufbau der kommandoweiten Wissensplattform zur Gesetzgebung, die von Recht, Finanzen und Operationen übernommen wurde.",
      "Teilnahme an Anhörungen und Treffen mit Kongressmitgliedern, Öffentlichkeitsarbeit und Protokoll."
    ],
    e5: [
      "Praktikant für Rechtsrecherche, Staff Judge Advocate",
      "Zusammenführung von [[über 150 NATO- und EUCOM-Abkommen]] in einer zentralen Datenbank zur Überwachung der Einhaltung, mit einer geschätzten Ersparnis von [[10 bis 15 Anwaltsstunden]] pro Woche.",
      "Analyse von UCMJ-Bestimmungen im Vergleich zum US-Bundesrecht zur Unterstützung laufender Verwaltungsverfahren.",
      "Prüfung von [[über 25 Geschenkmeldungen]] an den kommandierenden General anhand der Ethikgrenzen des Bundes.",
      "Umgang mit sensiblem Material nach Vorschriften zur sicheren Vernichtung und Aufbewahrung."
    ],
    e7: [
      "Koordinator des Praktikantenprogramms, J9",
      "Einarbeitung, Terminplanung und Weiterbildung für [[über 50 Praktikanten]] und Army-Kadetten in der EUCOM Academic Initiative.",
      "Vermittlung von Kontakten im EUCOM, aus denen Festanstellungen beim Kommando entstanden.",
      "Organisation multinationaler Schulungen für US-amerikanische und französische Kadetten, mit Deutsch zur Erleichterung der Logistik.",
      "Verfassen des Übergabeleitfadens, den spätere Jahrgänge noch immer nutzen."
    ],
    e6: [
      "Mitarbeiter an der Hotelrezeption",
      "Betreuung der Rezeption von zwei Hotels gleichzeitig und Abwicklung von Gästezahlungen über [[400.000 $]].",
      "Deutschsprachiger Ansprechpartner für lokale Lieferanten und internationale Gäste.",
      "Schulung neuer Mitarbeitender in Buchung, Kassenführung und Service.",
      "[[Drei Monate am Stück]] Nachtschichten, mit alleiniger Verantwortung für Rezeption und Verpflegung."
    ],
    e9: [
      "Barista",
      "Einarbeitung von [[über 10 neuen Mitarbeitenden]] und Umsatzverantwortung von [[über 200.000 €]] während der COVID-19-Pandemie.",
      "Erstellung der Excel-Schulungsunterlagen für die Zubereitung von Getränken und Speisen.",
      "Erkennen und Beheben eines Verstoßes beim Umgang mit Allergenen, wodurch die Hygienebewertung der Filiale geschützt wurde.",
      "Deutschsprachiger Ansprechpartner für lokale Lieferfahrer."
    ],
    ed1: [
      "M.S. Space Studies: Space Business, Policy & Entrepreneurship",
      "Ein Masterstudium zu Raumfahrtwirtschaft, Politik und Unternehmertum, aufgeteilt auf praktische Gründungsprojekte, politische Forschung und technische Projekte.",
      "Gründungen & Führung",
      "Gründung von [[NodeSpace]], einem studentischen Start-up für ITU-Funkfrequenzrechte, vorgestellt vor [[über 300 Investoren]] und Fachleuten der Raumfahrt bei der Factory 2026.",
      "Leitung des Bereichs Governance und Moderation einer [[20-köpfigen]] internationalen Roadmap zur Weltraumkommunikation (Deep Space).",
      "Durchführung von [[fünf]] interkulturellen Veranstaltungen für die Studierenden.",
      "Forschung & Medien",
      "Verfassen von „Rhetoric vs. Reality“, einer vergleichenden Analyse der Regeln zur Nachhaltigkeit im Weltraum in den USA, der EU, Russland und China.",
      "Mitgründung und Co-Moderation des Podcasts „Why Space Matters“, mit Interviews mit [[Dr. Pascale Ehrenfreund]] und [[Dr. Walter Peeters]].",
      "Technische Projekte",
      "Robotik: Entwicklung von autonomer Navigation und Objekterkennung in Python, ausgezeichnet mit dem [[2. Platz]] und einer besonderen Anerkennung.",
      "Simulation eines Mondhabitats: Protokolle für das Andocken von Raumanzügen, Hydroponik und die Sicherheit der Crew.",
      "Lehrveranstaltungen",
      "Weltraumpolitik und -sicherheit, KI im Weltraum, Weltraumlageerfassung, Marktanalyse und Robotik."
    ],
    ed2: [
      "B.S. Politikwissenschaft & Wirtschaftsrecht",
      "Ein Präsenzstudium in Stuttgart mit Schwerpunkt auf internationalen Beziehungen, Verteidigungspolitik und Weltraumrecht. Abschluss mit einem [[GPA von 3,24]].",
      "Abschlussarbeit",
      "„The Militarization and Weaponization of Outer Space“ untersuchte amerikanische, russische und chinesische Antisatellitenprogramme und die Aushöhlung des Weltraumvertrags.",
      "Schwerpunkte",
      "Internationale Beziehungen, Verteidigungspolitik und Wirtschaftsrecht.",
      "Europäische Sicherheitsarchitektur und Lastenteilung in der NATO."
    ],
    ed3: [
      "Russisch-Intensivprogramm · Moskau",
      "Ein Stipendium des US-Außenministeriums für ein intensives russisches Sprachprogramm in Moskau.",
      "Höhepunkte",
      "Ausgewählt in einem landesweiten, leistungsbasierten Auswahlverfahren.",
      "Rund [[sechs Wochen]] vollständiges Eintauchen in die Sprache in Moskau."
    ],
    ed4: [
      "High-School-Abschluss",
      "Waldorf, Maryland. Schwerpunkt auf politischer Bildung, Debatte und öffentlichem Reden.",
      "Aktivitäten",
      "Vorsitz bei Model United Nations (Klassen 9–12).",
      "Mock Trial, simulierte Gerichtsverhandlungen (Klassen 11–12).",
      "We the People: Treffen mit Mitgliedern des US-Kongresses."
    ]
  },

  fr: {
    present: "aujourd’hui",
    e10: [
      "Trésorier",
      "Responsable des finances de tous les étudiants du programme et créateur de l’application que les encadrants et les étudiants utilisent pour régler les remboursements.",
      "Création complète de l’outil de remboursement : les encadrants voient ce qui est dû à chacun, les étudiants saisissent les dépenses liées à leurs activités de stage.",
      "Membre de l’équipe chargée d’étendre l’organisation en France, avec la mise en place d’une nouvelle antenne et de ses opérations.",
      "Développement de concepts de start-up dans des programmes d’ignition pour préparer une demande de subvention à l’ESA, qui reste à soumettre."
    ],
    e1: [
      "Organisateur d’événements interculturels",
      "Organisation et animation de [[cinq]] événements interculturels pour les étudiants, le personnel et les enseignants de l’ISU."
    ],
    e8: [
      "Bénévole en opérations humanitaires",
      "Aide transfrontalière en zone de conflit actif : [[plus de 20 réfugiés]] conduits de Pologne en Allemagne et [[environ 12 tonnes]] d’aide livrées, comme interlocuteur [[trilingue]] en anglais, allemand et russe.",
      "Coordination de [[plus de 5 convois]] vers Oujhorod, en Ukraine, ainsi que Cracovie et Przemyśl, en Pologne.",
      "Recherche d’hébergements d’urgence pour des femmes et des enfants après la fermeture sans préavis d’un centre d’accueil.",
      "Traduction de documents allemands et russes pour qu’une famille tout juste arrivée puisse demander un titre de séjour."
    ],
    e2: [
      "Planificateur de la conférence des chefs de mission",
      "Planification d’une conférence quatre étoiles réunissant [[plus de 46 ambassadeurs américains]] et chargés d’affaires, en coordination avec le département de la Défense, le département d’État et l’OTAN sur la sécurité européenne. Récompensé par un [[4-Star Coin]] du commandant de l’USEUCOM.",
      "Liaison entre le protocole, le département d’État et les ambassades alliées pour les hauts responsables.",
      "Création d’un publipostage Excel et Word qui a généré les accréditations de [[plus de 46 invités]] sans aucune saisie manuelle.",
      "Gestion en direct de [[plus de 60 microphones]] et des salles annexes pendant tout l’événement.",
      "La médaille a été remise par le [[général Christopher Cavoli]], commandant de l’USEUCOM et commandant suprême des forces alliées en Europe."
    ],
    e3: [
      "Assistant de programme enfance et jeunesse",
      "Responsable d’un groupe de [[20 enfants]] dans un établissement qui en accueillait [[plus de 100]], et auteur de l’automatisation qui a rendu à l’équipe environ [[300 heures]] par an.",
      "Travail avec une équipe de crèche de [[20 personnes]] et une équipe de centre de jeunesse de [[10 personnes]].",
      "Création d’un publipostage Excel et Word pour les rapports quotidiens, avec environ [[6 heures gagnées par semaine]].",
      "Rédaction des procédures pour les rapports et les ateliers, afin que le travail continue après mon départ.",
      "Création d’un club de sciences : fusées, aérodynamique et réactions chimiques.",
      "Fusion des groupes du Boys and Girls Club en un seul programme de compétences de vie.",
      "Formé à l’éducation spécialisée, à l’hygiène alimentaire, aux premiers secours, à la réanimation et aux soins du diabète pour les [[1 à 16 ans]]."
    ],
    e4: [
      "Stagiaire aux affaires du Congrès",
      "Lecture de [[plus de 4 000 pages]] du National Defense Authorization Act pour en dégager les changements de financement et de politique qui avaient échappé à la hiérarchie.",
      "Rédaction de [[plus de 10 notes de synthèse]] pour préparer un commandant quatre étoiles (le général Cavoli) aux auditions devant le HASC et le SASC.",
      "Création de la plateforme de veille législative du commandement, adoptée par les services juridiques, financiers et opérationnels.",
      "Participation à des auditions et réunions avec des membres du Congrès, les relations publiques et le protocole."
    ],
    e5: [
      "Stagiaire en recherche juridique, Staff Judge Advocate",
      "Regroupement de [[plus de 150 accords OTAN et EUCOM]] dans une seule base de suivi de conformité, soit un gain estimé de [[10 à 15 heures d’avocat]] par semaine.",
      "Analyse de dispositions de l’UCMJ au regard du droit fédéral américain, à l’appui de dossiers administratifs en cours.",
      "Examen de [[plus de 25 déclarations de cadeaux]] destinés au général commandant selon les limites éthiques fédérales.",
      "Traitement de documents sensibles selon les règles de destruction sécurisée et de conservation des archives."
    ],
    e7: [
      "Coordinateur du programme de stages, J9",
      "Intégration, planification et formation de [[plus de 50 stagiaires]] et cadets de l’armée dans l’EUCOM Academic Initiative.",
      "Mise en relation des stagiaires avec des contacts à l’EUCOM, ce qui a mené à des embauches à temps plein au commandement.",
      "Organisation de formations multinationales pour des cadets américains et français, en utilisant l’allemand pour faciliter la logistique.",
      "Rédaction du guide de passation que les promotions suivantes utilisent encore."
    ],
    e6: [
      "Réceptionniste d’hôtel",
      "Gestion de la réception de deux hôtels à la fois et de [[plus de 400 000 $]] de transactions clients.",
      "Interlocuteur germanophone pour les fournisseurs locaux et les clients internationaux.",
      "Formation du nouveau personnel aux réservations, à la caisse et au service.",
      "[[Trois mois d’affilée]] de nuit, seul responsable de la réception et de la restauration."
    ],
    e9: [
      "Barista",
      "Formation de [[plus de 10 nouveaux employés]] et gestion de [[plus de 200 000 €]] de ventes pendant la pandémie de COVID-19.",
      "Rédaction des guides de formation Excel pour la préparation des boissons et des plats.",
      "Détection et correction d’un manquement dans la gestion des allergènes, ce qui a protégé la note d’hygiène du magasin.",
      "Interlocuteur germanophone pour les livreurs locaux."
    ],
    ed1: [
      "M.S. Space Studies : Space Business, Policy & Entrepreneurship",
      "Un master en économie spatiale, politique et entrepreneuriat, partagé entre projets d’entreprise concrets, recherche en politique publique et projets techniques.",
      "Projets & leadership",
      "Fondation de [[NodeSpace]], un projet étudiant sur les droits de fréquences radio de l’UIT, présenté devant [[plus de 300 investisseurs]] et professionnels du spatial à Factory 2026.",
      "Responsable de la gouvernance et modérateur d’une feuille de route internationale à [[20 membres]] sur les communications dans l’espace lointain.",
      "Animation de [[cinq]] événements interculturels pour les étudiants.",
      "Recherche & médias",
      "Rédaction de « Rhetoric vs. Reality », une analyse comparée des règles de durabilité spatiale aux États-Unis, dans l’UE, en Russie et en Chine.",
      "Cocréation et coanimation du podcast « Why Space Matters », avec des entretiens avec [[Dr. Pascale Ehrenfreund]] et [[Dr. Walter Peeters]].",
      "Projets techniques",
      "Robotique : navigation autonome et détection d’objets développées en Python, récompensées par la [[2e place]] et une mention spéciale.",
      "Simulation d’habitat lunaire : rédaction de protocoles pour l’amarrage des combinaisons, l’hydroponie et la sécurité de l’équipage.",
      "Cours suivis",
      "Politique et sécurité spatiales, IA dans l’espace, surveillance de l’espace, analyse de marché et robotique."
    ],
    ed2: [
      "B.S. Science politique & droit des affaires",
      "Une licence suivie en présentiel à Stuttgart, en Allemagne, axée sur les relations internationales, la politique de défense et le droit spatial. Diplômé avec un [[GPA de 3,24]].",
      "Mémoire",
      "« The Militarization and Weaponization of Outer Space » analysait les programmes antisatellites américains, russes et chinois et l’érosion du traité de l’espace.",
      "Domaines d’étude",
      "Relations internationales, politique de défense et droit des affaires.",
      "Architecture de sécurité européenne et partage du fardeau au sein de l’OTAN."
    ],
    ed3: [
      "Immersion en langue russe · Moscou",
      "Une bourse du département d’État américain pour une immersion intensive en russe à Moscou.",
      "Points forts",
      "Sélectionné à l’issue d’un concours national fondé sur le mérite.",
      "Environ [[six semaines]] d’immersion linguistique complète à Moscou."
    ],
    ed4: [
      "Diplôme de fin d’études secondaires",
      "Waldorf, Maryland. Accent sur l’éducation civique, le débat et la prise de parole en public.",
      "Activités",
      "Président de Model United Nations (de la 9e à la 12e année).",
      "Mock Trial, procès simulés (11e et 12e années).",
      "We the People : rencontre avec des membres du Congrès américain."
    ]
  },

  es: {
    present: "actualidad",
    e10: [
      "Tesorero",
      "Responsable de las finanzas de todos los estudiantes del programa y creador de la aplicación que supervisores y estudiantes usan para gestionar los reembolsos.",
      "Desarrollo completo de la herramienta de reembolsos: los supervisores ven cuánto se debe a cada estudiante y los estudiantes registran los gastos de sus actividades de prácticas.",
      "Parte del equipo que amplía la organización a Francia, con la puesta en marcha de una nueva sede y sus operaciones.",
      "Desarrollo de conceptos de startup en programas de ignición para preparar una solicitud de subvención a la ESA, que aún está por presentar."
    ],
    e1: [
      "Organizador de eventos interculturales",
      "Planificación y organización de [[cinco]] eventos interculturales para estudiantes, personal y profesorado de la ISU."
    ],
    e8: [
      "Voluntario en operaciones humanitarias",
      "Ayuda transfronteriza en una zona de conflicto activo: traslado de [[más de 20 refugiados]] de Polonia a Alemania y entrega de [[unas 12 toneladas]] de ayuda, como enlace [[trilingüe]] en inglés, alemán y ruso.",
      "Coordinación de [[más de 5 viajes de suministro]] a Úzhgorod, en Ucrania, y a Cracovia y Przemyśl, en Polonia.",
      "Búsqueda de alojamiento de emergencia para mujeres y niños tras el cierre sin aviso de un centro de acogida.",
      "Traducción de documentos en alemán y ruso para que una familia recién llegada pudiera solicitar la residencia."
    ],
    e2: [
      "Planificador de la conferencia de jefes de misión",
      "Planificación de una conferencia de cuatro estrellas con [[más de 46 embajadores de EE. UU.]] y encargados de negocios, en coordinación con el Departamento de Defensa, el Departamento de Estado y la OTAN sobre seguridad europea. Reconocido con un [[4-Star Coin]] del comandante del USEUCOM.",
      "Enlace entre Protocolo, el Departamento de Estado y las embajadas aliadas para los altos cargos.",
      "Creación de una combinación de correspondencia en Excel y Word que generó las acreditaciones de [[más de 46 invitados]] sin introducir datos a mano.",
      "Gestión en directo de [[más de 60 micrófonos]] y de las salas auxiliares durante todo el evento.",
      "La moneda la entregó el [[general Christopher Cavoli]], comandante del USEUCOM y comandante supremo aliado en Europa."
    ],
    e3: [
      "Asistente de programas infantiles y juveniles",
      "A cargo de un grupo de [[20 niños]] en un centro por el que pasaban [[más de 100]], y autor de la automatización que devolvió al equipo unas [[300 horas]] al año.",
      "Trabajo con un equipo de guardería de [[20 personas]] y un equipo de centro juvenil de [[10 personas]].",
      "Creación de una combinación de correspondencia en Excel y Word para los informes diarios, con un ahorro de unas [[6 horas por semana]].",
      "Redacción de los procedimientos para informes y talleres, para que el trabajo siguiera en pie tras mi salida.",
      "Creación de un club de ciencias: cohetes, aerodinámica y reacciones químicas.",
      "Unión de los grupos del Boys and Girls Club en un único programa de habilidades para la vida.",
      "Formado en educación especial, manipulación de alimentos, primeros auxilios, reanimación y cuidado de la diabetes para edades de [[1 a 16 años]]."
    ],
    e4: [
      "Becario de asuntos del Congreso",
      "Lectura de [[más de 4000 páginas]] de la National Defense Authorization Act para extraer los cambios de financiación y de política que los altos mandos habían pasado por alto.",
      "Redacción de [[más de 10 informes ejecutivos]] para preparar a un comandante de cuatro estrellas (el general Cavoli) para comparecencias ante el HASC y el SASC.",
      "Creación de la plataforma de conocimiento legislativo de todo el mando, adoptada por las áreas jurídica, financiera y de operaciones.",
      "Asistencia a audiencias y reuniones con miembros del Congreso, Relaciones Públicas y Protocolo."
    ],
    e5: [
      "Becario de investigación jurídica, Staff Judge Advocate",
      "Unificación de [[más de 150 acuerdos de la OTAN y el EUCOM]] en una sola base de datos de cumplimiento, con un ahorro estimado de [[10 a 15 horas de abogado]] por semana.",
      "Análisis de disposiciones del UCMJ frente a la legislación federal de EE. UU. en apoyo de casos administrativos en curso.",
      "Revisión de [[más de 25 declaraciones de regalos]] al general al mando según los límites éticos federales.",
      "Manejo de material sensible según las normas de destrucción segura y conservación de registros."
    ],
    e7: [
      "Coordinador del programa de prácticas, J9",
      "Incorporación, planificación y desarrollo de [[más de 50 becarios]] y cadetes del Ejército en la EUCOM Academic Initiative.",
      "Conexión de los becarios con contactos del EUCOM, que dio lugar a contrataciones a tiempo completo en el mando.",
      "Organización de formación multinacional para cadetes estadounidenses y franceses, usando el alemán para facilitar la logística.",
      "Redacción de la guía de continuidad que siguen usando las promociones posteriores."
    ],
    e6: [
      "Recepcionista de hotel",
      "Gestión de la recepción de dos hoteles a la vez y de [[más de 400 000 $]] en transacciones de huéspedes.",
      "Contacto de habla alemana para proveedores locales y huéspedes internacionales.",
      "Formación del personal nuevo en reservas, manejo de caja y atención.",
      "[[Tres meses seguidos]] de turnos de noche, a cargo en solitario de la recepción y la comida."
    ],
    e9: [
      "Barista",
      "Formación de [[más de 10 empleados nuevos]] y gestión de [[más de 200 000 €]] en ventas durante la pandemia de COVID-19.",
      "Redacción de las guías de formación en Excel para preparar bebidas y comida.",
      "Detección y corrección de un incumplimiento en el manejo de alérgenos, lo que protegió la calificación sanitaria del local.",
      "Contacto de habla alemana para los repartidores locales."
    ],
    ed1: [
      "M.S. Space Studies: Space Business, Policy & Entrepreneurship",
      "Un máster en negocios espaciales, política y emprendimiento, repartido entre proyectos empresariales prácticos, investigación en políticas y proyectos técnicos.",
      "Proyectos y liderazgo",
      "Fundación de [[NodeSpace]], un proyecto estudiantil sobre derechos de radiofrecuencia de la UIT, presentado ante [[más de 300 inversores]] y profesionales del espacio en Factory 2026.",
      "Responsable de gobernanza y moderador de una hoja de ruta internacional de [[20 miembros]] sobre comunicaciones en el espacio profundo.",
      "Organización de [[cinco]] eventos interculturales para el alumnado.",
      "Investigación y medios",
      "Autor de «Rhetoric vs. Reality», un análisis comparado de las normas de sostenibilidad espacial en EE. UU., la UE, Rusia y China.",
      "Cocreador y copresentador del pódcast «Why Space Matters», con entrevistas a [[Dr. Pascale Ehrenfreund]] y [[Dr. Walter Peeters]].",
      "Proyectos técnicos",
      "Robótica: navegación autónoma y detección de objetos en Python, con el [[2.º puesto]] y un reconocimiento especial.",
      "Simulación de hábitat lunar: redacción de protocolos para el acoplamiento de trajes espaciales, la hidroponía y la seguridad de la tripulación.",
      "Asignaturas",
      "Política y seguridad espacial, IA en el espacio, conciencia situacional espacial, análisis de mercado y robótica."
    ],
    ed2: [
      "B.S. Ciencia Política y Derecho Mercantil",
      "Un grado presencial en Stuttgart, Alemania, centrado en relaciones internacionales, política de defensa y derecho espacial. Graduado con un [[GPA de 3,24]].",
      "Tesis",
      "«The Militarization and Weaponization of Outer Space» analizó los programas antisatélite de EE. UU., Rusia y China y la erosión del Tratado del Espacio Exterior.",
      "Áreas de estudio",
      "Relaciones internacionales, política de defensa y derecho mercantil.",
      "Arquitectura de seguridad europea y reparto de cargas en la OTAN."
    ],
    ed3: [
      "Inmersión en lengua rusa · Moscú",
      "Una beca del Departamento de Estado de EE. UU. para una inmersión intensiva en ruso en Moscú.",
      "Aspectos destacados",
      "Seleccionado en un proceso nacional competitivo basado en el mérito.",
      "Unas [[seis semanas]] de inmersión lingüística completa en Moscú."
    ],
    ed4: [
      "Diploma de secundaria",
      "Waldorf, Maryland. Con énfasis en educación cívica, debate y oratoria.",
      "Actividades",
      "Presidente de Model United Nations (grados 9 a 12).",
      "Mock Trial, juicios simulados (grados 11 y 12).",
      "We the People: encuentro con miembros del Congreso de EE. UU."
    ]
  }
};

/* Fills every [data-tr="<entry id>.<line>"] element inside root for the current
   language. english(id) returns the same flat array from the page data. */
window.paintRecord = function (root, english, format) {
  var lang = (window.ddsI18n && window.ddsI18n.lang) || "en";
  var dict = window.RECORD_I18N[lang] || {};
  root.querySelectorAll("[data-tr]").forEach(function (el) {
    var at = el.getAttribute("data-tr").split(".");
    var line = dict[at[0]] && dict[at[0]][+at[1]];
    el.innerHTML = format(line || english(at[0])[+at[1]]);
  });
  // an open panel has a fixed max-height, and translated text is often longer
  root.querySelectorAll('[aria-expanded="true"][aria-controls]').forEach(function (b) {
    var p = document.getElementById(b.getAttribute("aria-controls"));
    if (p) p.style.maxHeight = p.scrollHeight + "px";
  });
};
