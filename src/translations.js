export const translations = {
  fr: {
    pageTitle: 'Zakaria Aboulkacem — Développeur Full Stack',
    description: 'Portfolio de Zakaria Aboulkacem, développeur full stack passionné par le web, le cloud et la cybersécurité.',
    nav: {
      projects: 'Projets',
      skills: 'Expertise',
      experience: 'Expérience',
      about: 'À propos',
      game: 'Mini-échecs',
      contact: 'Contact',
      contactButton: 'Me contacter',
      language: 'Choisir la langue',
      dark: 'Sombre',
      light: 'Clair',
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
      home: 'Retour à l’accueil'
    },
    location: 'Casablanca, Maroc',
    hero: {
      titleFirst: 'Développeur web',
      titleSecond: 'Full Stack.',
      specialization: 'Développement / Cybersécurité / Cloud',
      master: 'Master Student in Advanced Networking & Telecommunications — FST Settat',
      masterBadge: 'Étudiant Master',
      summary: 'Je m’appelle Zakaria. J’aime partir d’un besoin concret, créer une application web utile et soigner autant ce qu’on voit que ce qui se passe derrière.',
      contact: 'Parlons de votre projet',
      projects: 'Voir mes projets',
      monitoring: 'CENTRE DE SURVEILLANCE',
      overview: 'Vue d’ensemble',
      network: 'RÉSEAU',
      protected: 'Protégé',
      analysis: 'ANALYSE',
      realtime: 'En temps réel',
      selectedProject: 'PROJET SÉLECTIONNÉ',
      projectTags: 'IA / Réseau / Sécurité',
      active: 'ACTIF',
      secure: 'SÉCURISÉ',
      statsProjects: 'Projets techniques',
      statsExperience: 'Expériences',
      socialLabel: 'Réseaux professionnels'
    },
    sections: {
      skillsKicker: 'Compétences',
      skillsTitle: 'Expertise technique',
      experienceKicker: 'Parcours',
      experienceTitle: 'Expérience professionnelle',
      projectsKicker: 'Sélection',
      projectsTitle: 'Projets réalisés',
      gameKicker: 'Jeu de stratégie',
      gameTitle: 'Mini-échecs',
      contactKicker: 'Contact',
      contactTitle: 'Construisons la suite'
    },
    skills: [
      {
        title: 'Cybersécurité & réseaux',
        items: ['SOC & SIEM', 'Wazuh', 'Analyse de menaces', 'IPv4 / IPv6', 'CCNA 1-3', 'Sécurité IoT']
      },
      {
        title: 'Développement',
        items: ['Python / Django', 'Java / Spring Boot', 'PHP', 'React', 'Angular', 'Node.js', 'Flutter']
      },
      {
        title: 'Systèmes & Cloud',
        items: ['Linux', 'Docker', 'Virtualisation', 'Proxmox', 'Azure', 'Oracle RAC', 'MySQL / MongoDB']
      },
      {
        title: 'Data & méthodes',
        items: ['Machine Learning', 'Deep Learning', 'DevSecOps', 'CI/CD', 'Agilité', 'Gestion de projet']
      }
    ],
    experience: [
      {
        date: 'Avril — Juin',
        role: 'Stage de fin d’études',
        description: 'Conception d’une plateforme cloud haute disponibilité : cluster Proxmox, stockage SAN, FastAPI et accès web Guacamole.'
      },
      {
        date: 'Avril — Mai',
        role: 'Développeur Full Stack',
        description: 'Développement d’une plateforme e-commerce, de la gestion des produits jusqu’aux commandes et aux comptes utilisateurs.'
      },
      {
        date: 'Juillet',
        role: 'Développeur IoT',
        description: 'Création d’un contrôle vocal pour un robot avec Python, Bluetooth et Arduino.'
      }
    ],
    projects: [
      {
        title: 'CyberShield IDS',
        category: 'Cybersécurité & IA',
        description: 'Détection d’intrusions réseau en temps réel à l’aide de XGBoost et du Deep Learning.',
        result: '98 % de précision'
      },
      {
        title: 'Simulation Ransomware',
        category: 'Détection d’intrusions',
        description: 'Simulation contrôlée et analyse des détections avec Wazuh, FIM et Auditd.',
        result: 'Laboratoire SOC'
      },
      {
        title: 'Infrastructure Cloud HA',
        category: 'Ingénierie Cloud',
        description: 'Infrastructure haute disponibilité avec cluster, stockage SAN et accès sécurisé.',
        result: 'Architecture HA'
      },
      {
        title: 'Cluster Oracle RAC',
        category: 'Infrastructure de données',
        description: 'Déploiement d’un cluster Oracle RAC sur Linux avec une base de données partagée.',
        result: 'Cluster HA'
      },
      {
        title: 'Pipeline CI/CD',
        category: 'Automatisation & DevOps',
        description: 'Automatisation de la compilation, des tests et du déploiement d’une application React/Flask.',
        result: 'Déploiement automatisé'
      },
      {
        title: 'Passerelle VPN Azure',
        category: 'Sécurité réseau',
        description: 'Configuration d’un tunnel VPN avec certificats et réseau virtuel Azure.',
        result: 'VPN sécurisé'
      }
    ],
    tech: {
      title: 'Mes outils au quotidien',
      subtitle: 'Développement, tests, infrastructure et collaboration.'
    },
    game: {
      match: 'PARTIE CONTRE L’ORDINATEUR',
      board: 'Plateau de mini-échecs',
      white: 'Blanc',
      black: 'Noir',
      king: 'roi',
      rook: 'tour',
      pawn: 'pion',
      empty: 'case vide',
      possibleMove: 'Coup possible',
      legend: 'Toi : blancs — Ordinateur : noirs',
      yourTurnLabel: 'TON TOUR',
      computerTurnLabel: 'TOUR DE L’ORDINATEUR',
      finishedLabel: 'FIN DE PARTIE',
      yourTurn: 'À toi de jouer',
      thinking: 'L’ordinateur réfléchit…',
      youWon: 'Tu as gagné !',
      computerWon: 'L’ordinateur gagne.',
      youWonDescription: 'Le roi noir a été capturé. Bien joué !',
      computerWonDescription: 'Le roi blanc a été capturé. Lance une nouvelle partie ?',
      noMoves: 'L’ordinateur ne peut plus jouer. Tu gagnes !',
      playerNoMoves: 'Tu n’as plus de coup légal. L’ordinateur gagne.',
      turnDescription: 'Tu joues les blancs. Choisis une pièce puis une case éclairée.',
      thinkingDescription: 'Les noirs préparent leur prochain coup.',
      rulesTitle: 'Règles express',
      ruleKing: 'Roi : une case dans chaque direction.',
      ruleRook: 'Tour : autant de cases que possible en ligne droite.',
      rulePawn: 'Pion : avance d’une case, capture en diagonale.',
      ruleWin: 'Capture le roi adverse pour gagner. Les coups spéciaux sont retirés.',
      restart: 'Recommencer la partie'
    },
    contact: {
      lead: 'Tu as une idée ou un projet en tête ?',
      body: 'Raconte-moi ce que tu veux construire. Je te répondrai dès que possible.',
      helper: 'Écris-moi directement ici — pas besoin d’ouvrir ta messagerie.',
      name: 'Votre nom',
      namePlaceholder: 'Nom et prénom',
      email: 'Votre e-mail',
      emailPlaceholder: 'nom@exemple.com',
      subject: 'Sujet',
      subjectPlaceholder: 'De quoi souhaitez-vous parler ?',
      message: 'Votre message',
      messagePlaceholder: 'Quelques lignes suffisent pour commencer…',
      send: 'Envoyer le message',
      sending: 'Envoi en cours…',
      sent: 'Merci pour ton message ! Si c’est le premier envoi, confirme l’adresse de réception dans l’e-mail de FormSubmit.',
      error: 'FormSubmit n’a pas accepté l’envoi. Vérifie l’e-mail de confirmation du service, les spams et ta connexion, puis réessaie.',
      timeout: 'Aucune confirmation après 20 secondes. Vérifie ta boîte de réception et les spams avant de renvoyer, pour éviter un doublon.'
    },
    footer: {
      copyright: '© {year} Zakaria Aboulkacem',
      backToTop: 'Retour en haut ↑'
    }
  },
  en: {
    pageTitle: 'Zakaria Aboulkacem — Full-Stack Developer',
    description: 'Portfolio of Zakaria Aboulkacem, a full-stack developer interested in web development, cloud and cybersecurity.',
    nav: {
      projects: 'Projects',
      skills: 'Expertise',
      experience: 'Experience',
      about: 'About',
      game: 'Mini chess',
      contact: 'Contact',
      contactButton: 'Get in touch',
      language: 'Choose language',
      dark: 'Dark',
      light: 'Light',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      home: 'Back to home'
    },
    location: 'Casablanca, Morocco',
    hero: {
      titleFirst: 'Web developer',
      titleSecond: 'Full Stack.',
      specialization: 'Development / Cybersecurity / Cloud',
      master: 'Master Student in Advanced Networking & Telecommunications — FST Settat',
      masterBadge: 'Master Student',
      summary: 'I’m Zakaria. I enjoy starting with a real need, building a useful web app, and caring about both the interface and what happens behind it.',
      contact: 'Let’s talk about your project',
      projects: 'Explore my projects',
      monitoring: 'SECURITY MONITOR',
      overview: 'Overview',
      network: 'NETWORK',
      protected: 'Protected',
      analysis: 'ANALYSIS',
      realtime: 'Real time',
      selectedProject: 'FEATURED PROJECT',
      projectTags: 'AI / Network / Security',
      active: 'ACTIVE',
      secure: 'SECURE',
      statsProjects: 'Technical projects',
      statsExperience: 'Experiences',
      socialLabel: 'Professional profiles'
    },
    sections: {
      skillsKicker: 'Skills',
      skillsTitle: 'Technical expertise',
      experienceKicker: 'Background',
      experienceTitle: 'Professional experience',
      projectsKicker: 'Selected work',
      projectsTitle: 'Projects',
      gameKicker: 'Strategy game',
      gameTitle: 'Mini chess',
      contactKicker: 'Contact',
      contactTitle: 'Let’s build what’s next'
    },
    skills: [
      {
        title: 'Cybersecurity & networks',
        items: ['SOC & SIEM', 'Wazuh', 'Threat analysis', 'IPv4 / IPv6', 'CCNA 1-3', 'IoT security']
      },
      {
        title: 'Development',
        items: ['Python / Django', 'Java / Spring Boot', 'PHP', 'React', 'Angular', 'Node.js', 'Flutter']
      },
      {
        title: 'Systems & Cloud',
        items: ['Linux', 'Docker', 'Virtualization', 'Proxmox', 'Azure', 'Oracle RAC', 'MySQL / MongoDB']
      },
      {
        title: 'Data & methods',
        items: ['Machine Learning', 'Deep Learning', 'DevSecOps', 'CI/CD', 'Agile', 'Project management']
      }
    ],
    experience: [
      {
        date: 'April — June',
        role: 'Graduation internship',
        description: 'Designed a highly available cloud platform with a Proxmox cluster, SAN storage, FastAPI and secure Guacamole access.'
      },
      {
        date: 'April — May',
        role: 'Full-Stack Developer',
        description: 'Built an e-commerce platform, from product management to customer accounts and order handling.'
      },
      {
        date: 'July',
        role: 'IoT Developer',
        description: 'Built voice control for a robot using Python, Bluetooth and Arduino.'
      }
    ],
    projects: [
      {
        title: 'CyberShield IDS',
        category: 'Cybersecurity & AI',
        description: 'Real-time network intrusion detection using XGBoost and deep learning.',
        result: '98% accuracy'
      },
      {
        title: 'Ransomware simulation',
        category: 'Intrusion detection',
        description: 'Controlled simulation and detection analysis using Wazuh, FIM and Auditd.',
        result: 'SOC lab'
      },
      {
        title: 'High-Availability Cloud',
        category: 'Cloud engineering',
        description: 'Highly available infrastructure with a cluster, SAN storage and secure access.',
        result: 'HA architecture'
      },
      {
        title: 'Oracle RAC Cluster',
        category: 'Data infrastructure',
        description: 'Deployed an Oracle RAC cluster on Linux with shared database storage.',
        result: 'HA cluster'
      },
      {
        title: 'CI/CD Pipeline',
        category: 'Automation & DevOps',
        description: 'Automated build, tests and deployment for a React/Flask application.',
        result: 'Automated deployment'
      },
      {
        title: 'Azure VPN Gateway',
        category: 'Network security',
        description: 'Configured a certificate-based VPN tunnel and Azure virtual network.',
        result: 'Secure VPN'
      }
    ],
    tech: {
      title: 'My everyday tools',
      subtitle: 'Development, testing, infrastructure and collaboration.'
    },
    game: {
      match: 'PLAYING AGAINST THE COMPUTER',
      board: 'Mini chess board',
      white: 'White',
      black: 'Black',
      king: 'king',
      rook: 'rook',
      pawn: 'pawn',
      empty: 'empty square',
      possibleMove: 'Legal move',
      legend: 'You: white — Computer: black',
      yourTurnLabel: 'YOUR TURN',
      computerTurnLabel: 'COMPUTER’S TURN',
      finishedLabel: 'GAME OVER',
      yourTurn: 'Your move',
      thinking: 'Computer is thinking…',
      youWon: 'You won!',
      computerWon: 'The computer wins.',
      youWonDescription: 'The black king has been captured. Nice play!',
      computerWonDescription: 'The white king has been captured. Start another game?',
      noMoves: 'The computer has no legal moves. You win!',
      playerNoMoves: 'You have no legal moves left. The computer wins.',
      turnDescription: 'You are playing white. Select a piece, then a highlighted square.',
      thinkingDescription: 'Black is planning its next move.',
      rulesTitle: 'Quick rules',
      ruleKing: 'King: move one square in any direction.',
      ruleRook: 'Rook: move any number of squares in a straight line.',
      rulePawn: 'Pawn: move forward one square, capture diagonally.',
      ruleWin: 'Capture the other king to win. Special moves are not included.',
      restart: 'Restart game'
    },
    contact: {
      lead: 'Have an idea or a project in mind?',
      body: 'Tell me what you would like to build. I’ll get back to you as soon as I can.',
      helper: 'Send your message here — no need to open an email app.',
      name: 'Your name',
      namePlaceholder: 'First and last name',
      email: 'Your email',
      emailPlaceholder: 'name@example.com',
      subject: 'Subject',
      subjectPlaceholder: 'What would you like to discuss?',
      message: 'Your message',
      messagePlaceholder: 'A few lines are enough to get started…',
      send: 'Send message',
      sending: 'Sending…',
      sent: 'Thanks for your message! For the first submission, confirm the receiving address using the email from FormSubmit.',
      error: 'FormSubmit did not accept the message. Check its confirmation email, your spam folder and connection, then try again.',
      timeout: 'No confirmation after 20 seconds. Check your inbox and spam folder before resending to avoid a duplicate.'
    },
    footer: {
      copyright: '© {year} Zakaria Aboulkacem',
      backToTop: 'Back to top ↑'
    }
  },
  ar: {
    pageTitle: 'زكريا أبو القاسم — مطوّر Full Stack',
    description: 'معرض أعمال زكريا أبو القاسم، مطوّر Full Stack مهتم بتطوير الويب والحوسبة السحابية والأمن السيبراني.',
    nav: {
      projects: 'المشاريع',
      skills: 'المهارات',
      experience: 'الخبرة',
      about: 'نبذة عني',
      game: 'شطرنج مصغّر',
      contact: 'تواصل',
      contactButton: 'تواصل معي',
      language: 'اختر اللغة',
      dark: 'داكن',
      light: 'فاتح',
      openMenu: 'فتح القائمة',
      closeMenu: 'إغلاق القائمة',
      home: 'العودة إلى الرئيسية'
    },
    location: 'الدار البيضاء، المغرب',
    hero: {
      titleFirst: 'مطوّر ويب',
      titleSecond: 'Full Stack.',
      specialization: 'تطوير الويب / الأمن السيبراني / السحابة',
      master: 'طالب ماستر في الشبكات المتقدمة والاتصالات — FST Settat',
      masterBadge: 'طالب ماستر',
      summary: 'أنا زكريا. أحب أن أبدأ من حاجة حقيقية، وأحوّلها إلى تطبيق ويب مفيد، مع الاهتمام بواجهة الاستخدام وما يحدث خلفها.',
      contact: 'لنتحدث عن مشروعك',
      projects: 'اكتشف مشاريعي',
      monitoring: 'مركز مراقبة الأمن',
      overview: 'نظرة عامة',
      network: 'الشبكة',
      protected: 'محمية',
      analysis: 'التحليل',
      realtime: 'مباشر',
      selectedProject: 'مشروع مختار',
      projectTags: 'ذكاء اصطناعي / شبكات / أمن',
      active: 'نشط',
      secure: 'آمن',
      statsProjects: 'مشاريع تقنية',
      statsExperience: 'خبرات مهنية',
      socialLabel: 'حسابات مهنية'
    },
    sections: {
      skillsKicker: 'المهارات',
      skillsTitle: 'الخبرة التقنية',
      experienceKicker: 'المسار المهني',
      experienceTitle: 'الخبرة المهنية',
      projectsKicker: 'أعمال مختارة',
      projectsTitle: 'المشاريع',
      gameKicker: 'لعبة استراتيجية',
      gameTitle: 'شطرنج مصغّر',
      contactKicker: 'تواصل',
      contactTitle: 'لنبنِ شيئاً جديداً'
    },
    skills: [
      {
        title: 'الأمن السيبراني والشبكات',
        items: ['SOC وSIEM', 'Wazuh', 'تحليل التهديدات', 'IPv4 / IPv6', 'CCNA 1-3', 'أمن إنترنت الأشياء']
      },
      {
        title: 'التطوير',
        items: ['Python / Django', 'Java / Spring Boot', 'PHP', 'React', 'Angular', 'Node.js', 'Flutter']
      },
      {
        title: 'الأنظمة والسحابة',
        items: ['Linux', 'Docker', 'الافتراضية', 'Proxmox', 'Azure', 'Oracle RAC', 'MySQL / MongoDB']
      },
      {
        title: 'البيانات والمنهجيات',
        items: ['تعلم الآلة', 'التعلم العميق', 'DevSecOps', 'CI/CD', 'Agile', 'إدارة المشاريع']
      }
    ],
    experience: [
      {
        date: 'أبريل — يونيو',
        role: 'تدريب نهاية الدراسة',
        description: 'تصميم منصة سحابية عالية التوافر باستخدام Proxmox وSAN وFastAPI مع وصول آمن عبر Guacamole.'
      },
      {
        date: 'أبريل — مايو',
        role: 'مطوّر Full Stack',
        description: 'تطوير منصة للتجارة الإلكترونية تشمل إدارة المنتجات وحسابات المستخدمين والطلبات.'
      },
      {
        date: 'يوليو',
        role: 'مطوّر إنترنت الأشياء',
        description: 'إنشاء نظام للتحكم الصوتي في روبوت باستخدام Python وBluetooth وArduino.'
      }
    ],
    projects: [
      {
        title: 'CyberShield IDS',
        category: 'الأمن السيبراني والذكاء الاصطناعي',
        description: 'كشف اختراقات الشبكة في الوقت الفعلي باستخدام XGBoost والتعلم العميق.',
        result: 'دقة 98%'
      },
      {
        title: 'محاكاة برمجية فدية',
        category: 'كشف الاختراقات',
        description: 'محاكاة مضبوطة وتحليل التنبيهات باستخدام Wazuh وFIM وAuditd.',
        result: 'مختبر SOC'
      },
      {
        title: 'بنية سحابية عالية التوافر',
        category: 'هندسة السحابة',
        description: 'بنية عالية التوافر تضم عنقوداً وتخزين SAN ووصولاً آمناً.',
        result: 'بنية HA'
      },
      {
        title: 'عنقود Oracle RAC',
        category: 'بنية البيانات',
        description: 'إعداد عنقود Oracle RAC على Linux مع قاعدة بيانات مشتركة.',
        result: 'عنقود HA'
      },
      {
        title: 'مسار CI/CD',
        category: 'الأتمتة وDevOps',
        description: 'أتمتة بناء تطبيق React/Flask واختباره ونشره.',
        result: 'نشر آلي'
      },
      {
        title: 'بوابة Azure VPN',
        category: 'أمن الشبكات',
        description: 'إعداد نفق VPN بالشهادات وشبكة افتراضية على Azure.',
        result: 'VPN آمن'
      }
    ],
    tech: {
      title: 'أدواتي اليومية',
      subtitle: 'التطوير والاختبار والبنية التحتية والعمل الجماعي.'
    },
    game: {
      match: 'مباراة ضد الحاسوب',
      board: 'لوحة شطرنج مصغّرة',
      white: 'الأبيض',
      black: 'الأسود',
      king: 'ملك',
      rook: 'قلعة',
      pawn: 'بيدق',
      empty: 'مربع فارغ',
      possibleMove: 'حركة ممكنة',
      legend: 'أنت: الأبيض — الحاسوب: الأسود',
      yourTurnLabel: 'دورك',
      computerTurnLabel: 'دور الحاسوب',
      finishedLabel: 'انتهت المباراة',
      yourTurn: 'حركتك الآن',
      thinking: 'الحاسوب يفكر…',
      youWon: 'لقد فزت!',
      computerWon: 'فاز الحاسوب.',
      youWonDescription: 'تمت محاصرة الملك الأسود. أحسنت!',
      computerWonDescription: 'تمت محاصرة الملك الأبيض. هل تريد بدء مباراة جديدة؟',
      noMoves: 'لم تعد لدى الحاسوب حركات قانونية. لقد فزت!',
      playerNoMoves: 'لم تعد لديك حركات قانونية. فاز الحاسوب.',
      turnDescription: 'أنت تلعب بالأبيض. اختر قطعة ثم مربعاً مضاءً.',
      thinkingDescription: 'الأسود يجهّز حركته التالية.',
      rulesTitle: 'القواعد بسرعة',
      ruleKing: 'الملك: يتحرك مربعاً واحداً في أي اتجاه.',
      ruleRook: 'القلعة: تتحرك أفقياً أو عمودياً لأي عدد من المربعات.',
      rulePawn: 'البيدق: يتقدم مربعاً واحداً ويأسر قطرياً.',
      ruleWin: 'أسر ملك الخصم للفوز. الحركات الخاصة غير متاحة.',
      restart: 'ابدأ مباراة جديدة'
    },
    contact: {
      lead: 'هل لديك فكرة أو مشروع تعمل عليه؟',
      body: 'أخبرني بما تريد بناءه، وسأرد عليك في أقرب وقت.',
      helper: 'أرسل رسالتك من هنا — لا حاجة لفتح تطبيق البريد.',
      name: 'الاسم',
      namePlaceholder: 'الاسم الكامل',
      email: 'البريد الإلكتروني',
      emailPlaceholder: 'name@example.com',
      subject: 'الموضوع',
      subjectPlaceholder: 'ما الذي ترغب في مناقشته؟',
      message: 'رسالتك',
      messagePlaceholder: 'تكفي بضعة أسطر للبدء…',
      send: 'إرسال الرسالة',
      sending: 'جارٍ الإرسال…',
      sent: 'شكراً على رسالتك! عند الإرسال الأول، أكّد عنوان الاستلام عبر رسالة FormSubmit.',
      error: 'لم يقبل FormSubmit الرسالة. تحقق من رسالة تأكيد الخدمة ومجلد الرسائل غير المرغوب فيها واتصالك، ثم حاول مجدداً.',
      timeout: 'لم يصل تأكيد بعد 20 ثانية. تحقق من صندوق الوارد والرسائل غير المرغوب فيها قبل إعادة الإرسال لتجنب التكرار.'
    },
    footer: {
      copyright: '© {year} زكريا أبو القاسم',
      backToTop: 'العودة إلى الأعلى ↑'
    }
  }
};
