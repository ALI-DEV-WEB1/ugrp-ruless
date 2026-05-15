/* ============================================================
   UNDERGROUND RP — DATA LAYER
   Rules, translations, quiz question bank
   ============================================================ */

window.UG_DATA = {
  /* ---------- UI strings ---------- */
  ui: {
    nav: {
      home:      { ar: "الرئيسية",       en: "Home",       fr: "Accueil" },
      rules:     { ar: "القوانين",      en: "Rules",      fr: "Règles" },
      safezones: { ar: "المناطق الآمنة", en: "Safe Zones", fr: "Zones sûres" },
      redzone:   { ar: "المنطقة الحمراء", en: "Red Zone",  fr: "Zone rouge" },
      limits:    { ar: "الحدود",        en: "Limits",     fr: "Limites" },
      warns:     { ar: "الإنذارات",     en: "Warns",      fr: "Sanctions" },
      exam:      { ar: "الاختبار",      en: "Exam",       fr: "Examen" },
      about:     { ar: "السيرفر",       en: "Server",     fr: "Serveur" },
      admin:     { ar: "لوحة الإدارة",  en: "Admin Menu", fr: "Menu Admin" },
      staff:     { ar: "قائمة الفريق",  en: "Staff Menu", fr: "Menu Staff" }
    },
    safezones: {
      kicker:  { ar: "مناطق محمية",     en: "PROTECTED AREAS", fr: "ZONES PROTÉGÉES" },
      heading: { ar: "المناطق الآمنة",  en: "Safe Zones", fr: "Zones sûres" },
      intro: {
        ar: "أماكن يُمنع فيها القتال والسرقة والاستفزاز. اضغط على البطاقة لرؤية المنطقة بالتفصيل.",
        en: "Locations where combat, robbery, and provocations are forbidden. Tap a card to see the area in detail.",
        fr: "Lieux où le combat, le braquage et les provocations sont interdits. Clique sur une carte pour voir la zone en détail."
      },
      empty: {
        ar: "لم تتم إضافة أي منطقة آمنة بعد. عد قريباً.",
        en: "No safe zones have been added yet. Check back soon.",
        fr: "Aucune zone sûre n'a encore été ajoutée. Reviens bientôt."
      },
      noImage: { ar: "لا توجد صورة", en: "No image", fr: "Aucune image" }
    },

    redzone: {
      kicker:  { ar: "منطقة عدائية",    en: "HOSTILE AREA",   fr: "ZONE HOSTILE" },
      heading: { ar: "المنطقة الحمراء", en: "Red Zone",       fr: "Zone rouge" },
      intro: {
        ar: "القتال مسموح بحرية داخل هذه المنطقة. ادخلها على مسؤوليتك الخاصة — لا توجد حمايات.",
        en: "Combat is freely permitted inside this area. Enter at your own risk — there are no protections.",
        fr: "Le combat est librement autorisé dans cette zone. Entres-y à tes risques — aucune protection."
      },
      empty: {
        ar: "لم يتم إعداد المنطقة الحمراء بعد. عد قريباً.",
        en: "The Red Zone has not been set up yet. Check back soon.",
        fr: "La Zone Rouge n'a pas encore été configurée. Reviens bientôt."
      },
      noImage: { ar: "صورة المنطقة قادمة قريباً", en: "Zone map coming soon", fr: "Carte de la zone bientôt disponible" }
    },

    limits: {
      kicker:    { ar: "سياسة السيرفر",  en: "SERVER POLICY", fr: "RÈGLES SERVEUR" },
      heading:   { ar: "الحدود",         en: "Limits",        fr: "Limites" },
      intro: {
        ar: "حدود السيرفر على السرقات والقضايا المفتوحة. التزم بها — تجاوزها سبب لإنذار.",
        en: "Server-wide caps on robberies and open cases. Respect them — exceeding these is grounds for a warn.",
        fr: "Plafonds du serveur sur les braquages et les enquêtes en cours. Respecte-les — les dépasser entraîne un warn."
      },
      robTitle:  { ar: "حدود السرقات",   en: "ROBBERY LIMITS", fr: "LIMITES DE BRAQUAGE" },
      robSub: {
        ar: "الحد الأدنى / الأقصى من الشرطة في الخدمة · فترة الانتظار قبل المحاولة التالية.",
        en: "Minimum / maximum cops on duty · cooldown before the next attempt.",
        fr: "Minimum / maximum de policiers en service · délai d'attente avant la prochaine tentative."
      },
      casesTitle:{ ar: "القضايا المفتوحة", en: "OPEN CASES",  fr: "ENQUÊTES OUVERTES" },
      casesSub: {
        ar: "أقصى عدد قضايا نشطة في نفس الوقت على السيرفر، لكل طرف.",
        en: "Maximum simultaneous active cases on the server, by side.",
        fr: "Nombre maximum d'enquêtes actives en simultané sur le serveur, par côté."
      }
    },

    warns: {
      kicker:  { ar: "نظام العقوبات",      en: "DISCIPLINE", fr: "DISCIPLINE" },
      heading: { ar: "نظام الإنذارات",      en: "Warn System", fr: "Système de sanctions" },
      intro: {
        ar: "كيف تتصاعد العقوبات على المخالفات. المخالفون المتكررون يصعدون السلم — حين تصل للقمة، لا عودة.",
        en: "How rule violations escalate. Repeat offenders climb the ladder — once you reach the top, there's no coming back.",
        fr: "Comment les sanctions s'aggravent. Les récidivistes montent l'échelle — une fois au sommet, plus de retour en arrière."
      },
      title:   { ar: "نظام الإنذارات",      en: "WARN SYSTEM", fr: "SYSTÈME DE SANCTIONS" },
      sub: {
        ar: "كل درجة هي نتيجة تراكم الإنذارات. العقوبات غير قابلة للتفاوض.",
        en: "Each step is the consequence of accumulating warns. Sanctions are non-negotiable.",
        fr: "Chaque étape est la conséquence de l'accumulation des warns. Les sanctions ne sont pas négociables."
      }
    },
    discord: {
      title:   { ar: "ديسكورد Underground RP", en: "Underground RP Discord", fr: "Discord Underground RP" },
      sub: {
        ar: "الأخبار، التقديمات، تذاكر الدعم، ونبض المدينة — كل شيء على الديسكورد. انضم وتحدث مع الفريق والمجتمع.",
        en: "News, applications, support tickets, and the heartbeat of the city — everything happens on our Discord. Hop in to talk to the team and the community.",
        fr: "Actualités, candidatures, tickets de support, et le cœur de la cité — tout se passe sur notre Discord. Rejoins-nous pour échanger avec l'équipe et la communauté."
      },
      cta:     { ar: "انضم إلى الديسكورد", en: "Join Our Discord", fr: "Rejoindre le Discord" }
    },
    hero: {
      tagline: {
        ar: "أهلاً بك في العالم السفلي",
        en: "Welcome to the Underground",
        fr: "Bienvenue dans l'Underground"
      },
      title1: { ar: "اقرأ. ", en: "READ. ", fr: "LIS. " },
      title2: { ar: "افهم. ", en: "LEARN. ", fr: "APPRENDS. " },
      title3: { ar: "العب.",  en: "ROLEPLAY.", fr: "INTERPRÈTE." },
      sub: {
        ar: "كل ما تحتاجه لتصبح جزءاً من تجربة Underground RP — قوانين، فحص جاهزية، وعالم متكامل بانتظارك.",
        en: "Everything you need to become part of the Underground RP experience — rules, readiness check, and a full world waiting for you.",
        fr: "Tout ce qu'il faut pour rejoindre l'expérience Underground RP — règles, test d'aptitude, et un monde entier qui t'attend."
      },
      ctaRules: { ar: "تصفح القوانين", en: "Browse Rules",    fr: "Voir les règles" },
      ctaExam:  { ar: "ابدأ الاختبار",  en: "Start the Exam",  fr: "Commencer l'examen" },
      ctaDiscord: { ar: "انضم إلى الديسكورد", en: "Join Discord", fr: "Rejoindre le Discord" }
    },
    stats: {
      rules:    { ar: "قانون",      en: "Rules",       fr: "Règles" },
      langs:    { ar: "لغات",       en: "Languages",   fr: "Langues" },
      questions:{ ar: "سؤال عشوائي", en: "Random Q's",  fr: "Questions" },
      ready:    { ar: "جاهز للعب",  en: "Ready to Play", fr: "Prêt à jouer" }
    },
    rules: {
      heading:  { ar: "مدونة قوانين السيرفر", en: "Server Rulebook", fr: "Règlement du Serveur" },
      sub: {
        ar: "كل قانون مفصل بالعربية، الإنجليزية، والفرنسية. اقرأ بعناية قبل الدخول إلى السيناريو.",
        en: "Every rule is detailed in Arabic, English and French. Read carefully before entering any scenario.",
        fr: "Chaque règle est détaillée en arabe, anglais et français. Lis attentivement avant tout scénario."
      },
      search:   { ar: "ابحث في القوانين...", en: "Search rules...", fr: "Rechercher une règle..." },
      noResults:{ ar: "لا توجد نتائج",       en: "No results found", fr: "Aucun résultat" }
    },
    categories: {
      general:  { ar: "قوانين عامة",   en: "General Rules",  fr: "Règles Générales" },
      crime:    { ar: "قوانين الإجرام", en: "Crime Laws",     fr: "Lois Criminelles" },
      discord:  { ar: "قوانين الديسكورد", en: "Discord Rules",  fr: "Règles Discord" },
      meta:     { ar: "حدود ومناطق",    en: "Limits & Zones", fr: "Limites & Zones" }
    },
    exam: {
      heading:  { ar: "اختبار جاهزية الرول بلاي", en: "RP Readiness Exam", fr: "Examen d'Aptitude RP" },
      intro: {
        ar: "20 سؤال عشوائي • مدة الاختبار 10 دقائق • النجاح بـ 70%+. اضغط على ابدأ لتبدأ الاختبار.",
        en: "20 random questions • 10 minute timer • Pass at 70%+. Hit start when you're ready.",
        fr: "20 questions aléatoires • 10 minutes • Réussite à 70%+. Clique sur démarrer pour commencer."
      },
      start:    { ar: "ابدأ الاختبار",     en: "Start Exam",       fr: "Démarrer l'examen" },
      question: { ar: "السؤال",            en: "Question",         fr: "Question" },
      of:       { ar: "من",                en: "of",               fr: "sur" },
      next:     { ar: "التالي",            en: "Next",             fr: "Suivant" },
      submit:   { ar: "إنهاء وعرض النتيجة", en: "Finish & See Score", fr: "Terminer et voir le score" },
      timeLeft: { ar: "الوقت المتبقي",     en: "Time Left",        fr: "Temps restant" },
      result:   { ar: "النتيجة النهائية",  en: "Final Result",     fr: "Résultat Final" },
      score:    { ar: "النتيجة",           en: "Score",            fr: "Score" },
      passed:   { ar: "نجحت! أنت جاهز للسيرفر", en: "PASSED! You're ready for the server", fr: "RÉUSSI ! Tu es prêt pour le serveur" },
      failed:   { ar: "لم تنجح. راجع القوانين وحاول مجدداً", en: "Not yet. Review the rules and try again", fr: "Pas encore. Révise les règles et réessaie" },
      retry:    { ar: "إعادة المحاولة",    en: "Try Again",        fr: "Réessayer" },
      review:   { ar: "مراجعة الإجابات",   en: "Review Answers",   fr: "Voir les réponses" },
      correct:  { ar: "الإجابة الصحيحة",   en: "Correct Answer",   fr: "Bonne réponse" },
      yourAnswer: { ar: "إجابتك", en: "Your Answer", fr: "Ta réponse" },
      explanation:{ ar: "الشرح", en: "Explanation", fr: "Explication" }
    },
    footer: {
      tagline: {
        ar: "Underground RP — تجربة الـ FiveM بمستوى مختلف.",
        en: "Underground RP — FiveM, on a different level.",
        fr: "Underground RP — FiveM, à un autre niveau."
      },
      copyright: {
        ar: "© 2026 Underground RP. جميع الحقوق محفوظة.",
        en: "© 2026 Underground RP. All rights reserved.",
        fr: "© 2026 Underground RP. Tous droits réservés."
      },
      admin: { ar: "لوحة الإدارة", en: "Admin", fr: "Admin" }
    },
    admin: {
      title:    { ar: "لوحة التحكم",  en: "Admin Panel", fr: "Panneau Admin" },
      login:    { ar: "تسجيل الدخول", en: "Sign In",     fr: "Connexion" },
      code:     { ar: "كود الإدارة",  en: "Admin Code",  fr: "Code Admin" },
      enter:    { ar: "دخول",         en: "Enter",       fr: "Entrer" },
      wrong:    { ar: "كود غير صحيح",  en: "Wrong code",  fr: "Code incorrect" },
      logout:   { ar: "خروج",         en: "Sign Out",    fr: "Déconnexion" },
      addRule:  { ar: "إضافة قانون",   en: "Add Rule",    fr: "Ajouter règle" },
      save:     { ar: "حفظ",          en: "Save",        fr: "Enregistrer" },
      cancel:   { ar: "إلغاء",        en: "Cancel",      fr: "Annuler" },
      edit:     { ar: "تعديل",        en: "Edit",        fr: "Modifier" },
      delete:   { ar: "حذف",          en: "Delete",      fr: "Supprimer" },
      active:   { ar: "مفعل",         en: "Active",      fr: "Actif" },
      inactive: { ar: "معطل",         en: "Inactive",    fr: "Inactif" },
      confirmDel: { ar: "تأكيد الحذف؟", en: "Confirm delete?", fr: "Confirmer suppression ?" },
      saved:    { ar: "تم الحفظ ✓",    en: "Saved ✓",     fr: "Enregistré ✓" },
      addCat:   { ar: "+ تصنيف",       en: "+ Category",  fr: "+ Catégorie" },
      newCat:   { ar: "تصنيف جديد",     en: "New Category", fr: "Nouvelle Catégorie" },
      editCat:  { ar: "تعديل التصنيف",   en: "Edit Category", fr: "Modifier la catégorie" },
      catLabel: { ar: "اسم التصنيف",    en: "Category Name", fr: "Nom de la catégorie" },
      catLabelHint: {
        ar: "ضع اسماً يراه الأعضاء في صفحة القوانين (مثل \"قوانين الشرطة\").",
        en: "Give it a name your members will see in the Rules page (e.g., \"Police Rules\", \"Mafia Rules\").",
        fr: "Donne-lui un nom que les membres verront dans la page Règles (ex. \"Règles Police\")."
      },
      catsTitle: { ar: "التصنيفات",     en: "Categories",  fr: "Catégories" },
      catsHint: {
        ar: "أنشئ تصنيفات للقوانين مثل \"قوانين الشرطة\"، \"قوانين المافيا\".",
        en: "Create rule categories like \"Police Rules\", \"Mafia Rules\", etc.",
        fr: "Crée des catégories de règles comme \"Règles Police\", \"Règles Mafia\"."
      },
      rulesTitle: { ar: "القوانين",     en: "Rules",       fr: "Règles" },
      rulesHint: {
        ar: "اضغط على تصنيف للتصفية، أو استخدم البحث.",
        en: "Click a category chip to filter, or use the search box.",
        fr: "Clique sur une catégorie pour filtrer, ou utilise la barre de recherche."
      },
      searchRules: { ar: "ابحث في القوانين...", en: "Search rules in admin...", fr: "Rechercher dans l'admin..." },
      builtin:  { ar: "أساسي",          en: "Built-in",    fr: "Intégré" },
      catUsed:  { ar: "قوانين",         en: "rules",       fr: "règles" },
      catEmpty: { ar: "لا يمكن أن يكون الاسم فارغاً", en: "Name cannot be empty", fr: "Le nom ne peut pas être vide" },
      catDup:   { ar: "هذا التصنيف موجود بالفعل", en: "A category with this name already exists", fr: "Une catégorie avec ce nom existe déjà" },
      catDelBlocked: { ar: "لا يمكن حذف تصنيف يستخدم قوانين. احذف القوانين أولاً.", en: "Cannot delete a category that has rules. Delete the rules first.", fr: "Impossible de supprimer une catégorie utilisée par des règles. Supprime d'abord les règles." },
      addQuestion: { ar: "+ سؤال اختبار", en: "+ Exam Question", fr: "+ Question d'examen" },
      qTitle: { ar: "أسئلة الاختبار", en: "Exam Questions", fr: "Questions d'examen" },
      qHint: {
        ar: "اكتب الأسئلة التي ستظهر في اختبار الفريق. سيختار الاختبار 20 سؤالاً عشوائياً في كل جلسة.",
        en: "Write the questions that will appear in the staff exam. The exam picks 20 of them at random each session.",
        fr: "Écris les questions qui apparaîtront dans l'examen du staff. L'examen tire 20 questions au hasard à chaque session."
      },
      searchQuestions: { ar: "ابحث في الأسئلة...", en: "Search questions...", fr: "Rechercher une question..." },
      qNew: { ar: "سؤال جديد", en: "New question — fill in all three languages", fr: "Nouvelle question — remplis les trois langues" },
      qQuestion: { ar: "نص السؤال", en: "Question text", fr: "Texte de la question" },
      qOptions: { ar: "الخيارات (اختر الإجابة الصحيحة)", en: "Options (mark the correct one)", fr: "Réponses (coche la bonne)" },
      qOption: { ar: "خيار", en: "Option", fr: "Option" },
      qExplain: { ar: "الشرح", en: "Explanation", fr: "Explication" },
      qCorrect: { ar: "الإجابة الصحيحة", en: "Correct answer", fr: "Bonne réponse" },
      qPickHint:{
        ar: "اضغط الدائرة لتحديد الإجابة الصحيحة",
        en: "click the circle to mark the correct answer",
        fr: "clique sur le rond pour marquer la bonne réponse"
      },
      qOptionPh:{
        ar: "اكتب نص الخيار هنا...",
        en: "Type the option text here...",
        fr: "Tape le texte de l'option ici..."
      },
      qIncomplete: { ar: "يجب تعبئة السؤال وكل الخيارات الأربعة في كل اللغات.", en: "You must fill the question and all 4 options in every language.", fr: "Tu dois remplir la question et les 4 options dans toutes les langues." },
      qEmpty: { ar: "لا توجد أسئلة بعد. اضغط \"+ سؤال اختبار\" لإضافة أول سؤال.", en: "No questions yet. Press \"+ Exam Question\" to add the first one.", fr: "Aucune question pour l'instant. Clique sur \"+ Question d'examen\" pour en ajouter une." },

      /* ---- Safe zones admin ---- */
      addSafeZone:    { ar: "+ منطقة آمنة", en: "+ Safe Zone", fr: "+ Zone sûre" },
      szTitle:        { ar: "المناطق الآمنة", en: "Safe Zones", fr: "Zones sûres" },
      szHint: {
        ar: "أضف الأماكن التي يُمنع فيها القتال. يمكن لكل منطقة أن تحتوي على صورة واسم ووصف قصير بكل اللغات الثلاث.",
        en: "Add the locations where combat is forbidden. Each zone can have a photo, a name, and a short description in all three languages.",
        fr: "Ajoute les lieux où le combat est interdit. Chaque zone peut avoir une photo, un nom et une courte description dans les trois langues."
      },
      searchSafeZones:{ ar: "ابحث في المناطق الآمنة...", en: "Search safe zones...", fr: "Rechercher une zone sûre..." },
      szName:         { ar: "الاسم", en: "Name", fr: "Nom" },
      szDesc:         { ar: "الوصف (اختياري)", en: "Description (optional)", fr: "Description (optionnel)" },
      szImage:        { ar: "صورة المنطقة", en: "Zone photo", fr: "Photo de la zone" },
      szUpload:       { ar: "اختر صورة من جهازك", en: "Choose an image from your computer", fr: "Choisir une image depuis ton ordinateur" },
      szUploadHint:   { ar: "JPG, PNG, أو WebP. سيتم تصغير الصورة تلقائياً.", en: "JPG, PNG, or WebP. The image will be auto-resized.", fr: "JPG, PNG ou WebP. L'image sera redimensionnée automatiquement." },
      szReplaceImage: { ar: "استبدال الصورة", en: "Replace image", fr: "Remplacer l'image" },
      szRemoveImage:  { ar: "إزالة الصورة",   en: "Remove image",  fr: "Retirer l'image" },
      szTooBig:       { ar: "الصورة كبيرة جداً (الحد الأقصى 10 ميجابايت قبل التصغير).", en: "Image is too large (10 MB max before resize).", fr: "L'image est trop grande (10 Mo max avant redimensionnement)." },
      szBadType:      { ar: "نوع الملف غير مدعوم. استخدم JPG أو PNG أو WebP.", en: "Unsupported file type. Use JPG, PNG, or WebP.", fr: "Type de fichier non supporté. Utilise JPG, PNG ou WebP." },
      szNameRequired: { ar: "يجب تعبئة الاسم بكل اللغات الثلاث.", en: "Name must be filled in all three languages.", fr: "Le nom doit être rempli dans les trois langues." },
      szEmpty:        { ar: "لا توجد مناطق آمنة بعد. اضغط \"+ منطقة آمنة\" لإضافة أول منطقة.", en: "No safe zones yet. Press \"+ Safe Zone\" to add the first one.", fr: "Aucune zone sûre pour l'instant. Clique sur \"+ Zone sûre\" pour en ajouter une." },
      szClearAll:     { ar: "حذف الكل",  en: "Delete All",  fr: "Tout supprimer" },
      szConfirmClear: { ar: "هل أنت متأكد من حذف كل المناطق الآمنة؟ لا يمكن التراجع.", en: "Delete ALL safe zones? This cannot be undone.", fr: "Supprimer TOUTES les zones sûres ? Action irréversible." },
      szCountOne:     { ar: "منطقة واحدة", en: "1 zone",   fr: "1 zone" },
      szCountMany:    { ar: "{n} مناطق",   en: "{n} zones", fr: "{n} zones" },
      szCountZero:    { ar: "لا توجد مناطق", en: "No zones", fr: "Aucune zone" },

      /* ---- Red zone admin (single zone — one big image) ---- */
      rzTitle: { ar: "المنطقة الحمراء", en: "Red Zone", fr: "Zone rouge" },
      rzHint: {
        ar: "المنطقة الوحيدة المخصصة للقتال. ارفع صورة خريطة واحدة كبيرة، واكتب الاسم ووصفاً اختيارياً بكل اللغات الثلاث.",
        en: "The single designated combat area. Upload one large map photo, set the name and an optional description in all three languages.",
        fr: "La zone unique dédiée au combat. Téléverse une grande photo de carte, le nom et une description optionnelle dans les trois langues."
      },
      rzImageBig: { ar: "صورة المنطقة (كبيرة)", en: "Zone photo (large)", fr: "Photo de la zone (grande)" },
      rzUpload:   { ar: "اختر صورة الخريطة من جهازك", en: "Choose a map image from your computer", fr: "Choisir une image de carte depuis ton ordinateur" },
      rzUploadHint:{ ar: "JPG أو PNG أو WebP. الحد الأقصى 1600 بكسل بعد التصغير.", en: "JPG, PNG, or WebP. Auto-resized to max 1600px wide.", fr: "JPG, PNG ou WebP. Redimensionné à 1600 px max." }
    },
    staff: {
      title:    { ar: "قائمة الفريق",      en: "Staff Menu",   fr: "Menu Staff" },
      login:    { ar: "تسجيل دخول الفريق", en: "Staff Sign In", fr: "Connexion Staff" },
      code:     { ar: "كود الفريق",         en: "Staff Code",   fr: "Code Staff" },
      enter:    { ar: "دخول",              en: "Enter",        fr: "Entrer" },
      wrong:    { ar: "كود غير صحيح",       en: "Wrong code",   fr: "Code incorrect" },
      logout:   { ar: "خروج",              en: "Sign Out",     fr: "Déconnexion" },
      welcome:  { ar: "أهلاً بالفريق",       en: "Welcome, Staff", fr: "Bienvenue, Staff" },
      welcomeHint: {
        ar: "هذه الأدوات محمية بكود الفريق.",
        en: "These tools are gated behind the staff code.",
        fr: "Ces outils sont protégés par le code du staff."
      },
      examTitle:{ ar: "اختبار جاهزية الرول بلاي", en: "RP Readiness Exam", fr: "Examen d'aptitude RP" },
      examDesc: {
        ar: "ابدأ اختبار الجاهزية (20 سؤال • 10 دقائق • نجاح بـ 70%).",
        en: "Start the 20-question readiness exam (10 min · 70% to pass).",
        fr: "Démarre l'examen d'aptitude (20 questions · 10 min · 70 % pour réussir)."
      },
      startExam:{ ar: "ابدأ الاختبار", en: "Start Exam",  fr: "Commencer" },
      locked:   { ar: "هذه الصفحة متاحة فقط لأعضاء الفريق.", en: "This page is only available to staff members.", fr: "Cette page est réservée aux membres du staff." },
      openMenu: { ar: "فتح قائمة الفريق", en: "Open Staff Menu", fr: "Ouvrir le menu staff" }
    },
    loader: {
      booting: { ar: "جاري التحميل...", en: "Booting up...", fr: "Démarrage..." }
    }
  },

  /* ---------- RULES (multi-language) ---------- */
  /* Each rule has a unique id, category, and 3-language text.
     This is the master source used by the rules display, the
     admin panel, and the quiz generator. */
  rules: [
    /* ---- GENERAL RULES ---- */
    { id: "g1", cat: "general", active: true, text: {
      ar: "يجب عليك فهم معنى الحياة الواقعية (RP) ومحاكاتها داخل اللعب.",
      en: "You must understand the meaning of real life (RP) and simulate it inside the server.",
      fr: "Tu dois comprendre le sens de la vie réelle (RP) et la simuler dans le jeu." }},
    { id: "g2", cat: "general", active: true, text: {
      ar: "يمنع التحدث في السياسة، الأعراض، الدين، والمضايقات — وفي حال رصد أي منها يطبق باند نهائي.",
      en: "No talking about politics, honor, religion, or harassment — any violation results in a permanent ban.",
      fr: "Interdit de parler politique, honneur, religion, ou harcèlement — toute infraction = ban permanent." }},
    { id: "g3", cat: "general", active: true, text: {
      ar: "يمنع تقليد الكاركترات والأسماء الموجودة بالسيرفر بأي طريقة.",
      en: "No imitating characters or names that already exist on the server in any way.",
      fr: "Interdit d'imiter les personnages ou les noms déjà présents sur le serveur." }},
    { id: "g4", cat: "general", active: true, text: {
      ar: "يجب وضع اسم كاركتر واقعي.",
      en: "You must use a realistic character name.",
      fr: "Tu dois utiliser un nom de personnage réaliste." }},
    { id: "g5", cat: "general", active: true, text: {
      ar: "إذا حضرت سيناريو بأحد كاركتراتك، يمنع حضور كاركتر آخر لك في نفس السيناريو.",
      en: "If one of your characters joins a scenario, no other character of yours may join the same scenario.",
      fr: "Si l'un de tes personnages participe à un scénario, aucun autre de tes personnages ne peut le rejoindre." }},
    { id: "g6", cat: "general", active: true, text: {
      ar: "يمنع دخول البيت أو الشقة أثناء السيناريو.",
      en: "Entering a house or apartment during a scenario is forbidden.",
      fr: "Entrer dans une maison ou un appartement pendant un scénario est interdit." }},
    { id: "g7", cat: "general", active: true, text: {
      ar: "يجب تشغيل برنامج التصوير مع الصوت (20 دقيقة) عبر GeForce، شاشة كاملة، ويمنع استخدام Instant Replay.",
      en: "Recording software with audio (20 min) must run via GeForce, full screen — Instant Replay is forbidden.",
      fr: "Logiciel d'enregistrement avec son (20 min) via GeForce, plein écran — Instant Replay interdit." }},
    { id: "g8", cat: "general", active: true, text: {
      ar: "يمنع التدخل في سيناريو قائم.",
      en: "Interfering in an ongoing scenario is forbidden.",
      fr: "Interférer dans un scénario en cours est interdit." }},
    { id: "g9", cat: "general", active: true, text: {
      ar: "يمنع لبس الملابس الجيشية والعسكرية ومن ضمنها الحزام العسكري.",
      en: "Wearing military or army clothing — including the military belt — is forbidden.",
      fr: "Le port de vêtements militaires — ceinture militaire incluse — est interdit." }},
    { id: "g10", cat: "general", active: true, text: {
      ar: "يمنع التعرض للمسعفين إلا في حال تعرضوا لك، ويمنع سرقة وتدمير أغراض الشرطة والمسعفين.",
      en: "Don't attack paramedics unless they attack you. Stealing or destroying police/medic gear is forbidden.",
      fr: "N'attaque pas les secouristes sauf s'ils t'attaquent. Voler/détruire le matériel police/médecin est interdit." }},
    { id: "g11", cat: "general", active: true, text: {
      ar: "تمنع الشخصنة بجميع أشكالها.",
      en: "Personal attacks of any kind are forbidden.",
      fr: "Toute attaque personnelle est interdite." }},
    { id: "g12", cat: "general", active: true, text: {
      ar: "يمنع التواصل غير الشرعي (Meta Gaming) مثل الديسكورد أو ما يشابهه.",
      en: "Out-of-game communication (Meta Gaming) — Discord and similar — is forbidden.",
      fr: "Communication hors-jeu (Meta Gaming) — Discord et similaires — interdite." }},
    { id: "g13", cat: "general", active: true, text: {
      ar: "يمنع ارتداء أو استعمال أي خوذة أثناء المشاركة في إطلاق نار.",
      en: "Wearing or using any helmet during a shootout is forbidden.",
      fr: "Porter ou utiliser un casque pendant une fusillade est interdit." }},
    { id: "g14", cat: "general", active: true, text: {
      ar: "يمنع استخدام أي جرافيكس أو برنامج خارجي يسهل اللعب.",
      en: "Using any graphics tool or external program that aids gameplay is forbidden.",
      fr: "Utiliser tout outil graphique ou programme externe facilitant le jeu est interdit." }},
    { id: "g15", cat: "general", active: true, text: {
      ar: "يمنع حرق أو تفجير الجثث أو نقلها، ويمنع إهانة اللاعب بعد قتله.",
      en: "Burning, exploding, or moving corpses is forbidden, as is insulting a player after killing them.",
      fr: "Brûler, faire exploser ou déplacer un cadavre est interdit. Insulter un joueur après l'avoir tué aussi." }},
    { id: "g16", cat: "general", active: true, text: {
      ar: "يمنع تغيير ملامح وجهك أو شعرك بعد عملية إجرامية منعاً باتاً.",
      en: "Changing your face features or hair after a criminal act is strictly forbidden.",
      fr: "Changer les traits du visage ou les cheveux après un acte criminel est strictement interdit." }},
    { id: "g17", cat: "general", active: true, text: {
      ar: "الشخص الميت أثناء سيناريو لا يحق له العودة إليه مرة أخرى.",
      en: "A person who dies during a scenario cannot return to it.",
      fr: "Un personnage mort durant un scénario ne peut pas y revenir." }},
    { id: "g18", cat: "general", active: true, text: {
      ar: "يمنع ترابط شخصيتك الأولى بالثانية، ويمنع تكرار الأسماء بين الكاركترات.",
      en: "Your first character cannot be linked to your second, and names cannot be repeated across characters.",
      fr: "Ton premier personnage ne peut pas être lié au second, et les noms ne peuvent pas être répétés." }},
    { id: "g19", cat: "general", active: true, text: {
      ar: "يجب تقمص شخصيتك مع الكل حتى لو كان صديقك (عسكري لا يتساهل مع مجرم صديقه).",
      en: "Stay in character with everyone, even friends (military doesn't go easy on a criminal friend).",
      fr: "Reste en personnage avec tous, même tes amis (un militaire ne fait pas de cadeau à un ami criminel)." }},
    { id: "g20", cat: "general", active: true, text: {
      ar: "إذا كنت تستخدم تغيير صوت لشخصية معينة، يجب أن يبقى الصوت ثابتاً لتلك الشخصية.",
      en: "If you use voice change for a character, that voice must stay consistent for that character.",
      fr: "Si tu utilises un changeur de voix pour un personnage, cette voix doit rester constante." }},
    { id: "g21", cat: "general", active: true, text: {
      ar: "يجب تقدير قيمة مركبتك والقيادة بشكل سليم وتجنب صدم الآخرين.",
      en: "Respect the value of your vehicle — drive properly and avoid ramming others.",
      fr: "Respecte la valeur de ton véhicule — conduis correctement, évite de percuter les autres." }},
    { id: "g22", cat: "general", active: true, text: {
      ar: "الكذب بمصطلحات كـ (سحر، حبة، صداع) يعرضك للمحاسبة الإدارية.",
      en: "Lying with terms like 'magic', 'pill', 'headache' will lead to administrative action.",
      fr: "Mentir avec des termes comme « magie », « pilule », « mal de tête » entraîne une sanction administrative." }},
    { id: "g23", cat: "general", active: true, text: {
      ar: "يمنع الكلام المشفر بجميع أنواعه — أي كلام له أكثر من معنى.",
      en: "All coded language is forbidden — anything with double meaning.",
      fr: "Tout langage codé est interdit — toute parole à double sens." }},
    { id: "g24", cat: "general", active: true, text: {
      ar: "يمنع استخدام الغش، الثغرات، أو استغلال أوامر الشات — باند نهائي.",
      en: "Cheats, exploits, or chat-command abuse — permanent ban.",
      fr: "Triche, exploits ou abus des commandes chat — ban permanent." }},
    { id: "g25", cat: "general", active: true, text: {
      ar: "عند الموت أو التحلل يجب نسيان من تسبب بذلك فقط (NLR).",
      en: "After death or decomposition, you must forget those responsible (NLR).",
      fr: "Après la mort ou décomposition, tu dois oublier les responsables (NLR)." }},
    { id: "g26", cat: "general", active: true, text: {
      ar: "ممنوع الستريم سنايب — باند نهائي.",
      en: "Stream sniping is forbidden — permanent ban.",
      fr: "Le stream sniping est interdit — ban permanent." }},
    { id: "g27", cat: "general", active: true, text: {
      ar: "عند إعادة تشغيل السيرفر وأنت رهن الاعتقال، يجب الرجوع وتسليم نفسك لمركز الشرطة. إذا كنت رهينة، أكمل السيناريو.",
      en: "On server restart while under arrest, return and surrender to the police. If you're a hostage, continue the scenario.",
      fr: "Si le serveur redémarre et tu es arrêté, retourne te rendre à la police. Si tu es otage, continue le scénario." }},
    { id: "g28", cat: "general", active: true, text: {
      ar: "يمنع التحدث عن أمور خارج الرول بلاي أو التلميح إليها.",
      en: "Discussing or hinting at out-of-RP matters is forbidden.",
      fr: "Discuter ou faire allusion à des sujets hors-RP est interdit." }},
    { id: "g29", cat: "general", active: true, text: {
      ar: "يجب الالتزام بالذوق العام في الملابس بشكل كامل.",
      en: "You must fully adhere to common decency in clothing.",
      fr: "Tu dois respecter pleinement la décence vestimentaire." }},
    { id: "g30", cat: "general", active: true, text: {
      ar: "بعد المشاركة في سيناريو، يمنع الخروج من السيرفر قبل مرور 10 دقائق من انتهائه. الخروج المبكر = باند نهائي.",
      en: "After joining a scenario, you cannot leave the server until 10 minutes after it fully ends. Early exit = permanent ban.",
      fr: "Après un scénario, tu ne peux pas quitter le serveur avant 10 min après sa fin complète. Sortie anticipée = ban permanent." }},
    { id: "g31", cat: "general", active: true, text: {
      ar: "يمنع قتل أي شخص لسبب تافه أو لأمر شخصي.",
      en: "Killing anyone for trivial or personal reasons is forbidden.",
      fr: "Tuer pour un motif futile ou personnel est interdit." }},
    { id: "g32", cat: "general", active: true, text: {
      ar: "لا يُسمح بارتداء عدة الغوص خارج البحر.",
      en: "Diving gear is not allowed outside the sea.",
      fr: "L'équipement de plongée n'est pas autorisé en dehors de la mer." }},
    { id: "g33", cat: "general", active: true, text: {
      ar: "يمنع حمل اللاعب أثناء ركوب الدباب أو المركبة.",
      en: "Carrying a player while riding a motorcycle or vehicle is forbidden.",
      fr: "Porter un joueur en conduisant moto ou véhicule est interdit." }},
    { id: "g34", cat: "general", active: true, text: {
      ar: "الإساءة المتكررة بدون وجه حق أو التقديح بدون سبب مقنع تعرضك للمحاسبة الشديدة.",
      en: "Unjustified, repeated insults or unprovoked offense lead to severe action.",
      fr: "Insultes répétées injustifiées ou offenses sans raison entraînent une sanction sévère." }},
    { id: "g35", cat: "general", active: true, text: {
      ar: "يمنع منعاً باتاً معالجة أي شخص في حال تواجد مسعفين بالمستشفى.",
      en: "Treating someone yourself is strictly forbidden when paramedics are on duty in the hospital.",
      fr: "Soigner quelqu'un toi-même est strictement interdit si des secouristes sont à l'hôpital." }},
    { id: "g36", cat: "general", active: true, text: {
      ar: "يجب تقدير الموقف بأي شكل وتحت أي ظرف (Value of Life).",
      en: "Value your life in every situation, under all circumstances.",
      fr: "Valorise ta vie dans toute situation, en toute circonstance." }},
    { id: "g37", cat: "general", active: true, text: {
      ar: "يمنع تواجدك بالسيرفر مع دخول أي بث للسيرفر في نفس الوقت.",
      en: "Being on the server while watching any stream of the server simultaneously is forbidden.",
      fr: "Être sur le serveur tout en regardant un stream du serveur est interdit." }},
    { id: "g38", cat: "general", active: true, text: {
      ar: "يمنع التلفظ بالألفاظ السوقية بدون سبب مقنع — محاسبة إدارية صارمة.",
      en: "Foul language without a convincing reason leads to strict administrative action.",
      fr: "Langage vulgaire sans raison valable entraîne une sanction administrative stricte." }},
    { id: "g39", cat: "general", active: true, text: {
      ar: "يمنع منعاً باتاً إطلاق النار في أي منطقة حكومية.",
      en: "Firing in any government area is strictly forbidden.",
      fr: "Tirer dans toute zone gouvernementale est strictement interdit." }},
    { id: "g40", cat: "general", active: true, text: {
      ar: "يجب على جميع اللاعبين لبس ملابس مناسبة لعملهم وتطبيق الرول بي المناسب للوظيفة.",
      en: "All players must wear clothing appropriate to their job and apply proper job-related RP.",
      fr: "Tous les joueurs doivent porter une tenue appropriée à leur métier et appliquer le RP correspondant." }},
    { id: "g41", cat: "general", active: true, text: {
      ar: "يمنع السرقة أو الإجرام قبل الإعصار، باستثناء الجداول الزمنية المحددة (45د / 30د / 15د).",
      en: "No crime/robbery before the tornado, except per defined windows (45min / 30min / 15min).",
      fr: "Pas de crime/braquage avant la tornade, sauf selon les fenêtres définies (45min / 30min / 15min)." }},
    { id: "g42", cat: "general", active: true, text: {
      ar: "يمنع مشاركة معلومات حساباتك الشخصية (Steam, RockStar, FiveM) — تعدد الحسابات = باند نهائي للجميع.",
      en: "Sharing personal account info (Steam, RockStar, FiveM) — multi-accounting = permanent ban for all involved.",
      fr: "Partager tes infos de compte (Steam, RockStar, FiveM) — multi-comptes = ban permanent pour tous." }},
    { id: "g43", cat: "general", active: true, text: {
      ar: "يمنع التخريم أو الطلق من خلف الجدار في جميع الأماكن.",
      en: "Wall-glitching or shooting through walls is forbidden everywhere.",
      fr: "Wall-glitch ou tirer à travers les murs est interdit partout." }},
    { id: "g44", cat: "general", active: true, text: {
      ar: "يمنع الاحتماء والاستفزاز في المناطق الآمنة، ويحق استكمال السيناريو إلا في مركز الشرطة.",
      en: "Taking cover and provoking from safe zones is forbidden; scenarios may continue except inside police stations.",
      fr: "Se cacher et provoquer en zone sûre est interdit ; on peut continuer un scénario, sauf au commissariat." }},
    { id: "g45", cat: "general", active: true, text: {
      ar: "يمنع سرقة أغراض الشرطة أو المسعفين.",
      en: "Stealing police or paramedic equipment is forbidden.",
      fr: "Voler le matériel des policiers ou secouristes est interdit." }},
    { id: "g46", cat: "general", active: true, text: {
      ar: "يمنع القفز بالمركبة قفزات انتحارية.",
      en: "Suicide jumps with a vehicle are forbidden.",
      fr: "Les sauts suicide en véhicule sont interdits." }},
    { id: "g47", cat: "general", active: true, text: {
      ar: "يجب أن يكون التهديد مباشراً — لا يمكنك التهديد وأنت داخل المركبة.",
      en: "Threats must be made directly — you cannot threaten from inside a vehicle.",
      fr: "Les menaces doivent être directes — pas de menaces depuis l'intérieur d'un véhicule." }},
    { id: "g48", cat: "general", active: true, text: {
      ar: "إذا انصاع المواطن للتهديد، لا يحق قتله. وفي حال المقاومة يحق قتله.",
      en: "If the citizen complies with your threat, you cannot kill them. If they resist, you may.",
      fr: "Si le citoyen obéit à ta menace, tu ne peux pas le tuer. S'il résiste, tu peux." }},
    { id: "g49", cat: "general", active: true, text: {
      ar: "يمنع انتحال شخصية أي وظيفة حكومية (عقاري، موظف ورشة، موظف مطعم، إلخ).",
      en: "Impersonating any government job (real estate, workshop, restaurant employee, etc.) is forbidden.",
      fr: "Usurper toute fonction officielle (immobilier, atelier, restaurant, etc.) est interdit." }},

    /* ---- CRIME LAWS ---- */
    { id: "c1", cat: "crime", active: true, text: {
      ar: "يجب فهم الحياة الواقعية سواء كنت مجرماً أو رهينة.",
      en: "Understand real life whether you are a criminal or a hostage.",
      fr: "Comprends la vie réelle, que tu sois criminel ou otage." }},
    { id: "c2", cat: "crime", active: true, text: {
      ar: "يمنع الاتفاق مع أي شخص ليصبح رهينة.",
      en: "Pre-arranging with someone to become a hostage is forbidden.",
      fr: "S'entendre avec quelqu'un pour qu'il devienne otage est interdit." }},
    { id: "c3", cat: "crime", active: true, text: {
      ar: "مدة رهن الرهينة 20 دقيقة، ويُلغى الوقت عند بدء السيناريو.",
      en: "Maximum hostage holding time is 20 minutes; the timer is cancelled once a scenario begins.",
      fr: "Durée max de prise d'otage : 20 min ; le chrono s'annule dès le début du scénario." }},
    { id: "c4", cat: "crime", active: true, text: {
      ar: "يمنع المتاجرة بالممنوعات والنصب والاحتيال في المناطق الآمنة.",
      en: "Trading contraband, scamming or fraud in safe zones is forbidden.",
      fr: "Trafic, arnaques et fraudes en zone sûre sont interdits." }},
    { id: "c5", cat: "crime", active: true, text: {
      ar: "يمنع سرقة المواطن إلا في حالة عداوة مثبتة بـ 3 مواقف بمقاطع.",
      en: "Robbing a citizen is forbidden unless there is enmity proven by 3 recorded situations.",
      fr: "Voler un citoyen est interdit sauf inimitié prouvée par 3 situations filmées." }},
    { id: "c6", cat: "crime", active: true, text: {
      ar: "الحد الأقصى للمجموعات أو العائلات هو 10 أشخاص.",
      en: "Groups or families are limited to 10 people maximum.",
      fr: "Les groupes ou familles sont limités à 10 personnes maximum." }},
    { id: "c7", cat: "crime", active: true, text: {
      ar: "يمنع تحالف العصابات ضد الداخلية أو ضد عصابة أخرى — استثناء فقط في السرقات (مع احترام العدد).",
      en: "Gang alliances against the authorities or other gangs are forbidden — exception only for robberies (respect limits).",
      fr: "Les alliances de gangs contre l'État ou d'autres gangs sont interdites — exception aux braquages (respecte les limites)." }},
    { id: "c8", cat: "crime", active: true, text: {
      ar: "يمنع خطف رهينة بغرض التوجه للسجن والتفاوض على إطلاق سراح سجناء.",
      en: "Kidnapping a hostage to head to prison and negotiate prisoner releases is forbidden.",
      fr: "Kidnapper un otage pour aller à la prison négocier la libération de détenus est interdit." }},
    { id: "c9", cat: "crime", active: true, text: {
      ar: "يمنع الاعتداء على مفاوض الشرطة في السيناريو، ويمنع الاعتداء على مفاوض المجرمين.",
      en: "Attacking the police negotiator is forbidden, as is attacking the criminals' negotiator.",
      fr: "Attaquer le négociateur policier est interdit, tout comme attaquer celui des criminels." }},
    { id: "c10", cat: "crime", active: true, text: {
      ar: "يمنع مقاومة السلاح الناري بسلاح أبيض، ويمنع مقاومة سلاح ثقيل بسلاح خفيف (مثل الجلوك).",
      en: "Don't resist a firearm with a melee weapon. Don't resist a heavy weapon with a light one (like a Glock).",
      fr: "Ne résiste pas à une arme à feu avec une arme blanche. Ne résiste pas à une arme lourde avec une légère (Glock)." }},
    { id: "c11", cat: "crime", active: true, text: {
      ar: "يمنع إطلاق النار على عسكري أو خطفه في أي قضية مرورية.",
      en: "Shooting or kidnapping an officer during any traffic case is forbidden.",
      fr: "Tirer sur un officier ou le kidnapper pendant un contrôle routier est interdit." }},
    { id: "c12", cat: "crime", active: true, text: {
      ar: "يمنع منعاً باتاً مشاركة الرهينة للخاطفين في أحداث السيناريو.",
      en: "It is strictly forbidden for a hostage to actively help the kidnappers during the scenario.",
      fr: "Il est strictement interdit qu'un otage aide activement les kidnappeurs pendant le scénario." }},
    { id: "c13", cat: "crime", active: true, text: {
      ar: "يمنع تقليد ملابس أي عصابة.",
      en: "Imitating any gang's clothing is forbidden.",
      fr: "Imiter les tenues d'un gang est interdit." }},
    { id: "c14", cat: "crime", active: true, text: {
      ar: "يمنع الخطف والتهديد إذا كان هناك مواطن أو اثنان مدنيون أو أكثر بالمكان.",
      en: "Kidnapping or threatening is forbidden when one, two, or more civilians are present.",
      fr: "Kidnapper ou menacer est interdit si un, deux civils ou plus sont présents." }},
    { id: "c15", cat: "crime", active: true, text: {
      ar: "يمنع التعدي أو خطف سائق السطحة، التاكسي، العسكري، الميكانيكي، المحامي، أو أي وظيفة حكومية.",
      en: "Attacking or kidnapping tow truck drivers, taxi, officers, mechanics, lawyers, or any government job is forbidden.",
      fr: "Agresser ou kidnapper dépanneur, taxi, officier, mécanicien, avocat ou tout métier officiel est interdit." }},
    { id: "c16", cat: "crime", active: true, text: {
      ar: "يمنع على فرد أو جماعة السرقة ثم الانتظار بنفس الموقع للتفاوض أو غيره.",
      en: "Individuals/groups cannot rob and then linger at the same location to negotiate or anything else.",
      fr: "Aucun individu/groupe ne peut braquer puis rester sur place pour négocier ou autre." }},
    { id: "c17", cat: "crime", active: true, text: {
      ar: "يمنع منعاً باتاً تغيير الراديو أثناء عملية إطلاق نار.",
      en: "Switching radio frequency during a shootout is strictly forbidden.",
      fr: "Changer la fréquence radio pendant une fusillade est strictement interdit." }},
    { id: "c18", cat: "crime", active: true, text: {
      ar: "يمنع تبادل إطلاق النار داخل Human Lab بأي شكل وتحت أي ظرف.",
      en: "Exchanging fire inside Human Lab is strictly forbidden in any form, under any circumstance.",
      fr: "Échanger des tirs à l'intérieur du Human Lab est strictement interdit, sous toute forme et circonstance." }},
    { id: "c19", cat: "crime", active: true, text: {
      ar: "يمنع طلب مبلغ مادي من الرهينة، ويحق طلب واحد فقط على كل رهينة.",
      en: "Demanding money from a hostage is forbidden; only one demand per hostage is allowed.",
      fr: "Exiger de l'argent d'un otage est interdit ; une seule demande par otage est autorisée." }},
    { id: "c20", cat: "crime", active: true, text: {
      ar: "في حال تم إسقاطك، يمنع التحديث أو إعطاء كول-آوت بأي طريقة.",
      en: "If you are downed, updating teammates or giving callouts in any way is forbidden.",
      fr: "Si tu es à terre, donner des infos ou des callouts à tes coéquipiers est interdit." }},
    { id: "c21", cat: "crime", active: true, text: {
      ar: "يجب التخطيط للسرقة قبل بدئها ووضع خطة محكمة.",
      en: "Plan a robbery thoroughly before starting it.",
      fr: "Planifie soigneusement un braquage avant de le lancer." }},
    { id: "c22", cat: "crime", active: true, text: {
      ar: "حد أفراد العصابة داخل السيرفر 20 عضواً فقط.",
      en: "Maximum gang size on the server is 20 members.",
      fr: "Taille maximale d'un gang sur le serveur : 20 membres." }},
    { id: "c23", cat: "crime", active: true, text: {
      ar: "يمنع افتعال فايت دون سبب — العقوبة قد تصل إلى باند نهائي.",
      en: "Picking fights without reason can lead up to a permanent ban.",
      fr: "Provoquer des combats sans raison peut mener au ban permanent." }},
    { id: "c24", cat: "crime", active: true, text: {
      ar: "الحد الأعلى للرهائن هو 3 رهائن فقط لجميع السرقات.",
      en: "Maximum 3 hostages only, for any robbery.",
      fr: "Maximum 3 otages seulement, pour tout braquage." }},
    { id: "c25", cat: "crime", active: true, text: {
      ar: "في حال علاج شخص بالميدكت يمنع خطفه أو إسقاطه مرة أخرى.",
      en: "After treating someone with a medkit, you cannot kidnap or down them again.",
      fr: "Après avoir soigné quelqu'un avec un medkit, tu ne peux ni l'enlever ni l'abattre à nouveau." }},
    { id: "c26", cat: "crime", active: true, text: {
      ar: "يمنع استخدام أي إيموت في أي حالة إطلاق نار.",
      en: "Using any emote during a shoot-fire situation is forbidden.",
      fr: "Utiliser un emote pendant une fusillade est interdit." }},
    { id: "c27", cat: "crime", active: true, text: {
      ar: "أثناء عملية النصب يمنع منعاً باتاً الحلف مهما كان السبب.",
      en: "Swearing oaths during a scam is strictly forbidden, regardless of reason.",
      fr: "Jurer pendant une arnaque est strictement interdit, peu importe la raison." }},
    { id: "c28", cat: "crime", active: true, text: {
      ar: "لا يحق قتل الشخص بعد النصب عليه بحجة النسيان.",
      en: "You cannot kill someone after scamming them by claiming you forgot.",
      fr: "Tu ne peux pas tuer quelqu'un après l'avoir arnaqué en prétextant l'oubli." }},
    { id: "c29", cat: "crime", active: true, text: {
      ar: "إذا نُصب عليك يحق قتل الشخص مباشرة وأخذ ما تم الاتفاق عليه فقط (أو غرض بنفس القيمة).",
      en: "If you are scammed, you may kill the scammer directly and take only the agreed item (or one of equal value).",
      fr: "Si tu te fais arnaquer, tu peux tuer l'arnaqueur et prendre uniquement l'objet convenu (ou d'égale valeur)." }},
    { id: "c30", cat: "crime", active: true, text: {
      ar: "يمنع منعاً باتاً سرقة السيارات الخاصة بأي شكل.",
      en: "Stealing private cars is strictly forbidden in any form.",
      fr: "Voler des voitures privées est strictement interdit, sous toute forme." }},
    { id: "c31", cat: "crime", active: true, text: {
      ar: "يمنع منعاً باتاً سرقة الهليكوبتر بأي شكل.",
      en: "Stealing helicopters is strictly forbidden in any form.",
      fr: "Voler des hélicoptères est strictement interdit, sous toute forme." }},

    /* ---- DISCORD RULES ---- */
    { id: "d1", cat: "discord", active: true, text: {
      ar: "احترام الجميع وعدم السب أو الإهانة بأي طريقة، مباشرة كانت أو غير مباشرة.",
      en: "Respect everyone — no insults or offense, direct or indirect.",
      fr: "Respecte tout le monde — pas d'insultes ni d'offenses, directes ou indirectes." }},
    { id: "d2", cat: "discord", active: true, text: {
      ar: "يمنع وضع روابط، خصوصاً الروابط التي تحتوي دعوات لسيرفرات أخرى.",
      en: "Do not post links — especially invites to other servers.",
      fr: "Ne poste aucun lien — surtout pas d'invitations vers d'autres serveurs." }},
    { id: "d3", cat: "discord", active: true, text: {
      ar: "عدم التدخل في شؤون الآخرين أو شخصنة الحوارات.",
      en: "Don't interfere in others' business or make conversations personal.",
      fr: "Ne te mêle pas des affaires des autres, ne personnalise pas les échanges." }},
    { id: "d4", cat: "discord", active: true, text: {
      ar: "عدم الخوض في الأمور الدينية أو السياسية بأي شكل.",
      en: "No religious or political discussion in any form.",
      fr: "Aucune discussion religieuse ou politique, sous quelque forme que ce soit." }},
    { id: "d5", cat: "discord", active: true, text: {
      ar: "تعدد الحسابات غير مسموح، امتلاك أكثر من حساب ديسكورد في السيرفر = باند نهائي.",
      en: "Multi-accounts are not allowed — owning more than one Discord account on the server = permanent ban.",
      fr: "Multi-comptes interdits — posséder plusieurs comptes Discord sur le serveur = ban permanent." }},
    { id: "d6", cat: "discord", active: true, text: {
      ar: "يمنع انتحال الشخصيات الإدارية ومن يخالف ذلك سيُبند.",
      en: "Impersonating administrative figures is forbidden — violators get banned.",
      fr: "Usurper l'identité d'un administrateur est interdit — sanction : ban." }},
    { id: "d7", cat: "discord", active: true, text: {
      ar: "يمنع السخرية والاستهزاء من الآخرين — قد تصل العقوبة إلى التحذير.",
      en: "Mocking or ridiculing others is forbidden — penalty can reach a warn.",
      fr: "Se moquer ou ridiculiser autrui est interdit — la sanction peut aller jusqu'au warn." }},
    { id: "d8", cat: "discord", active: true, text: {
      ar: "يمنع الاستفسار في الشات العام — توجه إلى الدعم الفني، وإلا حصلت على ميوت.",
      en: "No inquiries in general chat — go to technical support, otherwise you'll be muted.",
      fr: "Pas de questions dans le chat général — va au support technique, sinon mute." }}
  ],

  /* ---------- CATEGORIES ----------
     Default seed; admin can add/rename/delete (built-ins protected from deletion).
     Saved overrides live in localStorage key "ug_categories_override". */
  categories: [
    { id: "general",  label: "General Rules", builtin: true },
    { id: "crime",    label: "Crime Laws",    builtin: true },
    { id: "discord",  label: "Discord Rules", builtin: true }
  ],

  /* ---------- META INFO (robbery limits, safe zones, warn system) ---------- */
  meta: {
    robberyLimits: [
      { name: "Store Robbery",         min: 1, max: 3,  preTornado: 15 },
      { name: "House Robbery",         min: 1, max: 4,  preTornado: 15 },
      { name: "Laundromat Robbery",    min: 2, max: 5,  preTornado: 30 },
      { name: "Cash Exchange Robbery", min: 3, max: 6,  preTornado: 30 },
      { name: "Flika Robbery",         min: 3, max: 6,  preTornado: 15 },
      { name: "Jewelry Robbery",       min: 3, max: 7,  preTornado: 45 },
      { name: "Bobcat Robbery",        min: 3, max: 7,  preTornado: 15 },
      { name: "Polito Robbery",        min: 4, max: 7,  preTornado: 45 },
      { name: "Maze Bank",             min: 5, max: 10, preTornado: 45 },
      { name: "Pacific",               min: 9, max: 11, preTornado: 45 }
    ],
    openCases: { players: 7, police: 11 },
    warnSystem: [
      { lvl: "Warn",      penalty: { ar: "باند 6-12 ساعة", en: "Ban 6-12 hours",  fr: "Ban 6-12 h" }},
      { lvl: "@Warn 1",   penalty: { ar: "باند يوم واحد",  en: "Ban 1 Day",       fr: "Ban 1 jour" }},
      { lvl: "@Warn 2",   penalty: { ar: "باند 3 أيام",    en: "Ban 3 Days",      fr: "Ban 3 jours" }},
      { lvl: "@Warn 3",   penalty: { ar: "باند 7 أيام",    en: "Ban 7 Days",      fr: "Ban 7 jours" }},
      { lvl: "@Banned",   penalty: { ar: "نهائي مع طلب فرصة بعد 30 يوم", en: "Permanent — appeal after 30 days", fr: "Permanent — recours après 30 jours" }},
      { lvl: "@Banned Perm", penalty: { ar: "باند نهائي بدون رجعة",  en: "Permanent — no appeal", fr: "Permanent — sans appel" }}
    ]
  },

  /* ---------- SAFE ZONES (managed via admin panel) ----------
     Each record:
       { id, name: {ar,en,fr}, desc: {ar,en,fr}, image: "data:image/..." | null }
     The image is stored as a base64 data URL so it travels in the same
     JSON blob as the rest of the content — no file server needed.
     The admin uploader auto-resizes large photos before encoding. */
  safeZones: [
    { id: "sz-1",  name: { ar: "مراكز الشرطة",        en: "Police Stations",          fr: "Commissariats" },             desc: { ar: "", en: "", fr: "" }, image: null },
    { id: "sz-2",  name: { ar: "المستشفيات",         en: "Hospitals",                fr: "Hôpitaux" },                  desc: { ar: "", en: "", fr: "" }, image: null },
    { id: "sz-3",  name: { ar: "الشقق العامة",       en: "Public Apartments",        fr: "Appartements publics" },      desc: { ar: "", en: "", fr: "" }, image: null },
    { id: "sz-4",  name: { ar: "المطاعم والكافيهات", en: "Restaurants & Cafés",      fr: "Restaurants & cafés" },       desc: { ar: "", en: "", fr: "" }, image: null },
    { id: "sz-5",  name: { ar: "ورشات تصليح المركبات", en: "Vehicle Repair Workshops", fr: "Garages" },                   desc: { ar: "", en: "", fr: "" }, image: null },
    { id: "sz-6",  name: { ar: "مركز الوظائف",       en: "Job Center",               fr: "Centre d'emploi" },           desc: { ar: "", en: "", fr: "" }, image: null },
    { id: "sz-7",  name: { ar: "العقار",            en: "Real Estate",              fr: "Agence immobilière" },        desc: { ar: "", en: "", fr: "" }, image: null },
    { id: "sz-8",  name: { ar: "السجن",             en: "Prison",                   fr: "Prison" },                    desc: { ar: "", en: "", fr: "" }, image: null },
    { id: "sz-9",  name: { ar: "المحكمة",           en: "Courthouse",               fr: "Tribunal" },                  desc: { ar: "", en: "", fr: "" }, image: null },
    { id: "sz-10", name: { ar: "حجز المركبات",      en: "Impound Lot",              fr: "Fourrière" },                 desc: { ar: "", en: "", fr: "" }, image: null },
    { id: "sz-11", name: { ar: "معارض السيارات",    en: "Car Dealerships",          fr: "Concessions auto" },          desc: { ar: "", en: "", fr: "" }, image: null },
    { id: "sz-12", name: { ar: "تأجير السيارات",    en: "Car Rentals",              fr: "Locations de voitures" },     desc: { ar: "", en: "", fr: "" }, image: null },
    { id: "sz-13", name: { ar: "كازينو",            en: "Casino",                   fr: "Casino" },                    desc: { ar: "", en: "", fr: "" }, image: null },
    { id: "sz-14", name: { ar: "ايكيا",             en: "IKEA",                     fr: "IKEA" },                      desc: { ar: "", en: "", fr: "" }, image: null },
    { id: "sz-15", name: { ar: "مصنع الدجاج",       en: "Chicken Factory",          fr: "Usine de poulet" },           desc: { ar: "", en: "", fr: "" }, image: null }
  ],

  /* ---------- RED ZONE (single hostile area) ----------
     Unlike safe zones (a list of many), there is exactly one Red Zone on
     the server. Shape: { name:{ar,en,fr}, desc:{ar,en,fr}, image: dataURL|null }
     Admin uploader auto-resizes the photo to ~1600px wide (bigger than the
     safe-zone thumbnails since this is shown as a hero image). */
  redZone: {
    name: {
      ar: "المنطقة الحمراء",
      en: "Red Zone",
      fr: "Zone rouge"
    },
    desc: {
      ar: "",
      en: "",
      fr: ""
    },
    image: null
  },

  /* ---------- QUIZ QUESTION BANK ----------
     Curated questions in 3 languages. The engine picks 20 at random
     each session, shuffles answers, and rotates by seeding from
     timestamp so the order is fresh every visit. */
  questions: [
    {
      id: "q1", topic: "general",
      q: { ar: "ماذا يعني VDM في الرول بلاي؟",
           en: "What does VDM mean in roleplay?",
           fr: "Que signifie VDM en roleplay ?" },
      options: {
        ar: ["استخدام المركبة كسلاح","القتل العشوائي","الخروج من السيرفر فجأة","تغيير شكل الكاركتر"],
        en: ["Using a vehicle as a weapon","Random killing","Suddenly leaving the server","Changing your character's look"],
        fr: ["Utiliser un véhicule comme arme","Tuer au hasard","Quitter le serveur brusquement","Changer l'apparence du personnage"]
      },
      correct: 0,
      explain: {
        ar: "VDM = Vehicle Death Match: استخدام المركبة كسلاح، وهو ممنوع منعاً باتاً.",
        en: "VDM = Vehicle Death Match: using a vehicle as a weapon. Strictly forbidden.",
        fr: "VDM = Vehicle Death Match : utiliser un véhicule comme arme. Strictement interdit."
      }
    },
    {
      id: "q2", topic: "general",
      q: { ar: "ماذا يعني RDM؟", en: "What does RDM mean?", fr: "Que signifie RDM ?" },
      options: {
        ar: ["القتل العشوائي","سرقة المركبات","الاحتماء بمنطقة آمنة","التهديد من داخل المركبة"],
        en: ["Random killing","Stealing vehicles","Hiding in a safe zone","Threatening from inside a vehicle"],
        fr: ["Tuer au hasard","Voler des véhicules","Se cacher en zone sûre","Menacer depuis un véhicule"]
      },
      correct: 0,
      explain: {
        ar: "RDM = Random Death Match: قتل أي شخص لسبب تافه أو بدون مبرر.",
        en: "RDM = Random Death Match: killing without a valid reason.",
        fr: "RDM = Random Death Match : tuer sans raison valable."
      }
    },
    {
      id: "q3", topic: "recording",
      q: { ar: "ما الحد الأدنى لمدة تسجيل اللعب المطلوبة؟",
           en: "What is the minimum recording duration required while playing?",
           fr: "Quelle est la durée minimum d'enregistrement requise en jeu ?" },
      options: {
        ar: ["5 دقائق","10 دقائق","20 دقيقة","30 دقيقة"],
        en: ["5 minutes","10 minutes","20 minutes","30 minutes"],
        fr: ["5 minutes","10 minutes","20 minutes","30 minutes"]
      },
      correct: 2,
      explain: {
        ar: "يجب تشغيل تسجيل بالصوت لـ 20 دقيقة عبر GeForce وعلى الشاشة كاملة.",
        en: "You must record 20 minutes with audio via GeForce in full screen.",
        fr: "Tu dois enregistrer 20 minutes avec son via GeForce en plein écran."
      }
    },
    {
      id: "q4", topic: "recording",
      q: { ar: "أي برنامج تسجيل مذكور باستخدامه؟",
           en: "Which recording feature is explicitly forbidden?",
           fr: "Quelle fonction d'enregistrement est explicitement interdite ?" },
      options: {
        ar: ["GeForce","Instant Replay (القيم كابتشر)","OBS","Bandicam"],
        en: ["GeForce","Instant Replay","OBS","Bandicam"],
        fr: ["GeForce","Instant Replay","OBS","Bandicam"]
      },
      correct: 1,
      explain: {
        ar: "Instant Replay (Game Capture) ممنوع — يجب التسجيل المتواصل عبر GeForce.",
        en: "Instant Replay is forbidden — you must record continuously via GeForce.",
        fr: "Instant Replay est interdit — tu dois enregistrer en continu via GeForce."
      }
    },
    {
      id: "q5", topic: "punishment",
      q: { ar: "ما عقوبة الستريم سنايب؟", en: "What is the penalty for stream sniping?", fr: "Quelle est la sanction pour le stream sniping ?" },
      options: {
        ar: ["تحذير","باند يوم","باند 3 أيام","باند نهائي"],
        en: ["Warning","1-day ban","3-day ban","Permanent ban"],
        fr: ["Avertissement","Ban 1 jour","Ban 3 jours","Ban permanent"]
      },
      correct: 3,
      explain: {
        ar: "الستريم سنايب يؤدي مباشرة إلى باند نهائي.",
        en: "Stream sniping leads directly to a permanent ban.",
        fr: "Le stream sniping mène directement au ban permanent."
      }
    },
    {
      id: "q6", topic: "punishment",
      q: { ar: "ما عقوبة استخدام الغش أو الثغرات؟",
           en: "What's the penalty for using cheats or exploits?",
           fr: "Quelle est la sanction pour triche ou exploit ?" },
      options: {
        ar: ["محاسبة إدارية","باند 3 أيام","باند 7 أيام","باند نهائي"],
        en: ["Administrative action","3-day ban","7-day ban","Permanent ban"],
        fr: ["Sanction administrative","Ban 3 jours","Ban 7 jours","Ban permanent"]
      },
      correct: 3,
      explain: {
        ar: "الغش، الثغرات، أو استغلال أوامر الشات = باند نهائي.",
        en: "Cheats, glitches, or chat-command exploits = permanent ban.",
        fr: "Triche, exploits ou abus des commandes chat = ban permanent."
      }
    },
    {
      id: "q7", topic: "timing",
      q: { ar: "كم دقيقة يجب البقاء بعد انتهاء السيناريو قبل الخروج من السيرفر؟",
           en: "How many minutes must you wait after a scenario ends before leaving the server?",
           fr: "Combien de minutes faut-il attendre après un scénario avant de quitter ?" },
      options: { ar: ["5","10","15","20"], en: ["5","10","15","20"], fr: ["5","10","15","20"] },
      correct: 1,
      explain: {
        ar: "يجب الانتظار 10 دقائق على الأقل بعد نهاية السيناريو. الخروج المبكر = باند نهائي.",
        en: "You must wait at least 10 minutes after the scenario fully ends. Early exit = permanent ban.",
        fr: "Tu dois attendre au moins 10 min après la fin du scénario. Sortie anticipée = ban permanent."
      }
    },
    {
      id: "q8", topic: "robbery",
      q: { ar: "كم دقيقة قبل الإعصار يحق سرقة Pacific Bank؟",
           en: "How many minutes before the tornado can Pacific Bank be robbed?",
           fr: "Combien de minutes avant la tornade peut-on braquer Pacific Bank ?" },
      options: { ar: ["15","30","45","60"], en: ["15","30","45","60"], fr: ["15","30","45","60"] },
      correct: 2,
      explain: {
        ar: "Pacific, Maze Bank, Polito، Jewelry والبنك: 45 دقيقة قبل الإعصار.",
        en: "Pacific, Maze Bank, Polito, Jewelry, and Bank: 45 minutes before the tornado.",
        fr: "Pacific, Maze Bank, Polito, Jewelry et Bank : 45 minutes avant la tornade."
      }
    },
    {
      id: "q9", topic: "robbery",
      q: { ar: "ما الحد الأقصى لعدد المشاركين في سرقة Pacific Bank؟",
           en: "What is the maximum number of participants in a Pacific Bank robbery?",
           fr: "Quel est le nombre maximum de participants à un braquage de Pacific Bank ?" },
      options: { ar: ["7","9","11","15"], en: ["7","9","11","15"], fr: ["7","9","11","15"] },
      correct: 2,
      explain: {
        ar: "Pacific: من 9 إلى 11 شخصاً كحد أقصى.",
        en: "Pacific: 9 to 11 people maximum.",
        fr: "Pacific : 9 à 11 personnes maximum."
      }
    },
    {
      id: "q10", topic: "robbery",
      q: { ar: "ما الحد الأقصى لعدد الرهائن في أي سرقة؟",
           en: "What is the maximum number of hostages in any robbery?",
           fr: "Quel est le nombre maximum d'otages pour tout braquage ?" },
      options: { ar: ["2","3","5","لا يوجد حد"], en: ["2","3","5","No limit"], fr: ["2","3","5","Aucune limite"] },
      correct: 1,
      explain: {
        ar: "الحد الأقصى للرهائن هو 3 لجميع السرقات بدون استثناء.",
        en: "Maximum hostages is 3 for all robberies without exception.",
        fr: "Maximum 3 otages pour tous les braquages, sans exception."
      }
    },
    {
      id: "q11", topic: "robbery",
      q: { ar: "ما الحد الأقصى لعدد أفراد العصابة في السيرفر؟",
           en: "What is the maximum number of gang members on the server?",
           fr: "Quel est le nombre max de membres d'un gang sur le serveur ?" },
      options: { ar: ["10","15","20","25"], en: ["10","15","20","25"], fr: ["10","15","20","25"] },
      correct: 2,
      explain: {
        ar: "حد العصابة 20 عضواً. حد المجموعات والعائلات في السيناريوهات 10 فقط.",
        en: "Gang cap is 20 members. Groups/families inside scenarios are capped at 10.",
        fr: "Plafond du gang : 20 membres. Groupes/familles dans les scénarios : 10."
      }
    },
    {
      id: "q12", topic: "limits",
      q: { ar: "ما الحد الأقصى لعدد الحالات المفتوحة لجانب الشرطة؟",
           en: "What is the maximum number of open cases on the police side?",
           fr: "Combien d'affaires ouvertes maximum côté police ?" },
      options: { ar: ["7","9","11","15"], en: ["7","9","11","15"], fr: ["7","9","11","15"] },
      correct: 2,
      explain: {
        ar: "حالات الشرطة المفتوحة: 11 كحد أقصى. حالات اللاعبين: 7 كحد أقصى.",
        en: "Police open cases: 11 max. Player open cases: 7 max.",
        fr: "Affaires police ouvertes : 11 max. Affaires joueurs : 7 max."
      }
    },
    {
      id: "q13", topic: "hostage",
      q: { ar: "ما المدة القصوى لرهن الرهينة؟",
           en: "What is the maximum hostage holding duration?",
           fr: "Quelle est la durée max de prise d'otage ?" },
      options: {
        ar: ["10 دقائق","20 دقيقة","30 دقيقة","1 ساعة"],
        en: ["10 minutes","20 minutes","30 minutes","1 hour"],
        fr: ["10 minutes","20 minutes","30 minutes","1 heure"]
      },
      correct: 1,
      explain: {
        ar: "مدة رهن الرهينة 20 دقيقة، ويُلغى الوقت بمجرد بدء السيناريو.",
        en: "Max hostage time is 20 minutes; the timer cancels once a scenario starts.",
        fr: "Durée max d'otage : 20 min ; le chrono s'annule dès le début du scénario."
      }
    },
    {
      id: "q14", topic: "weapons",
      q: { ar: "هل يحق لك مقاومة سلاح ناري بسلاح أبيض؟",
           en: "Can you resist a firearm with a melee weapon?",
           fr: "Peut-on résister à une arme à feu avec une arme blanche ?" },
      options: {
        ar: ["نعم بدون شروط","ممنوع منعاً باتاً","فقط مع رهائن","فقط داخل البيت"],
        en: ["Yes, no conditions","Strictly forbidden","Only with hostages","Only inside a house"],
        fr: ["Oui sans condition","Strictement interdit","Seulement avec otages","Uniquement chez soi"]
      },
      correct: 1,
      explain: {
        ar: "ممنوع مقاومة السلاح الناري بسلاح أبيض. كذلك السلاح الثقيل بسلاح خفيف.",
        en: "Resisting a firearm with a melee weapon is forbidden — same for heavy vs. light.",
        fr: "Résister à une arme à feu avec une arme blanche est interdit — pareil lourd vs léger."
      }
    },
    {
      id: "q15", topic: "weapons",
      q: { ar: "هل يحق ارتداء الخوذة أثناء إطلاق النار؟",
           en: "Can you wear a helmet during a shootout?",
           fr: "Peux-tu porter un casque pendant une fusillade ?" },
      options: {
        ar: ["نعم دائماً","ممنوع","فقط في الليل","فقط بعد إطلاق النار"],
        en: ["Yes, always","No","Only at night","Only after the shootout"],
        fr: ["Oui, toujours","Non","Seulement la nuit","Seulement après"]
      },
      correct: 1,
      explain: {
        ar: "يمنع ارتداء أو استعمال أي خوذة أثناء المشاركة في إطلاق نار.",
        en: "Wearing/using any helmet during a shootout is forbidden.",
        fr: "Porter/utiliser un casque pendant une fusillade est interdit."
      }
    },
    {
      id: "q16", topic: "safezone",
      q: { ar: "أي من التالي ليس منطقة آمنة؟",
           en: "Which of the following is NOT a safe zone?",
           fr: "Lequel n'est PAS une zone sûre ?" },
      options: {
        ar: ["كازينو","الشارع المفتوح","المحكمة","ايكيا"],
        en: ["Casino","Open street","Courthouse","IKEA"],
        fr: ["Casino","Rue ouverte","Tribunal","IKEA"]
      },
      correct: 1,
      explain: {
        ar: "الكازينو، المحكمة، وإيكيا مناطق آمنة. الشارع المفتوح ليس كذلك.",
        en: "Casino, Courthouse, and IKEA are safe zones. An open street is not.",
        fr: "Casino, tribunal et IKEA sont sûrs. La rue ouverte ne l'est pas."
      }
    },
    {
      id: "q17", topic: "safezone",
      q: { ar: "هل تعتبر مراكز الشرطة منطقة آمنة؟",
           en: "Are police stations considered safe zones?",
           fr: "Les commissariats sont-ils des zones sûres ?" },
      options: {
        ar: ["نعم","لا","فقط للشرطة","فقط في النهار"],
        en: ["Yes","No","Only for police","Only during the day"],
        fr: ["Oui","Non","Seulement pour la police","Seulement le jour"]
      },
      correct: 0,
      explain: {
        ar: "نعم، مراكز الشرطة من المناطق الآمنة، ولا يمكن استكمال سيناريو الاحتماء فيها.",
        en: "Yes — police stations are safe zones, and scenarios cannot continue once cover is taken inside them.",
        fr: "Oui — les commissariats sont des zones sûres ; les scénarios ne continuent pas si on s'y abrite."
      }
    },
    {
      id: "q18", topic: "metagaming",
      q: { ar: "هل يحق التواصل عبر الديسكورد أثناء الرول بلاي؟",
           en: "Can you communicate via Discord during roleplay?",
           fr: "Peux-tu communiquer via Discord pendant le RP ?" },
      options: {
        ar: ["نعم بأي وقت","ممنوع (Meta Gaming)","فقط عند السرقة","فقط مع الشرطة"],
        en: ["Yes, anytime","Forbidden (Meta Gaming)","Only during robberies","Only with police"],
        fr: ["Oui, à tout moment","Interdit (Meta Gaming)","Seulement aux braquages","Seulement avec la police"]
      },
      correct: 1,
      explain: {
        ar: "التواصل عبر الديسكورد وأشباهه أثناء اللعب = Meta Gaming وممنوع.",
        en: "Communicating via Discord or similar during play = Meta Gaming and is forbidden.",
        fr: "Communiquer via Discord ou autre pendant le jeu = Meta Gaming, interdit."
      }
    },
    {
      id: "q19", topic: "character",
      q: { ar: "هل يحق تغيير ملامح الوجه أو الشعر بعد العملية الإجرامية؟",
           en: "Can you change your face/hair after a criminal act?",
           fr: "Peux-tu changer le visage/les cheveux après un acte criminel ?" },
      options: {
        ar: ["نعم","ممنوع منعاً باتاً","فقط بعد ساعة","فقط مع المحامي"],
        en: ["Yes","Strictly forbidden","Only after an hour","Only with a lawyer"],
        fr: ["Oui","Strictement interdit","Seulement après 1 h","Seulement avec un avocat"]
      },
      correct: 1,
      explain: {
        ar: "تغيير الوجه أو الشعر بعد الجريمة ممنوع منعاً باتاً.",
        en: "Changing face or hair after a crime is strictly forbidden.",
        fr: "Changer visage ou cheveux après un crime est strictement interdit."
      }
    },
    {
      id: "q20", topic: "character",
      q: { ar: "ماذا يجب أن تفعل عند الموت أو التحلل؟",
           en: "What should you do upon death or decomposition?",
           fr: "Que faut-il faire en cas de mort ou décomposition ?" },
      options: {
        ar: ["تكمل الانتقام","تنسى من تسبب فقط (NLR)","تشتكي على القاتل","تطلب الإعادة فوراً"],
        en: ["Continue revenge","Forget those responsible only (NLR)","Report the killer","Demand a respawn"],
        fr: ["Continuer la vengeance","Oublier les responsables (NLR)","Signaler le tueur","Demander un respawn"]
      },
      correct: 1,
      explain: {
        ar: "NLR = New Life Rule: عند الموت تنسى من تسبب بذلك فقط.",
        en: "NLR = New Life Rule: forget only those who caused your death.",
        fr: "NLR = New Life Rule : oublie uniquement les responsables de ta mort."
      }
    },
    {
      id: "q21", topic: "robbery",
      q: { ar: "كم شخصاً مسموح في سرقة Maze Bank؟",
           en: "How many people are allowed in a Maze Bank robbery?",
           fr: "Combien de personnes pour un braquage de Maze Bank ?" },
      options: {
        ar: ["3-7","4-7","5-10","9-11"],
        en: ["3-7","4-7","5-10","9-11"],
        fr: ["3-7","4-7","5-10","9-11"]
      },
      correct: 2,
      explain: {
        ar: "Maze Bank: من 5 إلى 10 أشخاص.",
        en: "Maze Bank: 5 to 10 people.",
        fr: "Maze Bank : 5 à 10 personnes."
      }
    },
    {
      id: "q22", topic: "robbery",
      q: { ar: "كم شخصاً مسموح في سرقة Store Robbery؟",
           en: "How many people in a Store Robbery?",
           fr: "Combien pour un Store Robbery ?" },
      options: { ar: ["1-3","2-5","3-6","3-7"], en: ["1-3","2-5","3-6","3-7"], fr: ["1-3","2-5","3-6","3-7"] },
      correct: 0,
      explain: {
        ar: "Store Robbery: من شخص واحد إلى 3.",
        en: "Store Robbery: 1 to 3 people.",
        fr: "Store Robbery : 1 à 3 personnes."
      }
    },
    {
      id: "q23", topic: "police",
      q: { ar: "هل يحق إطلاق النار على عسكري في قضية مرورية؟",
           en: "Can you shoot an officer during a traffic case?",
           fr: "Peux-tu tirer sur un officier durant un contrôle routier ?" },
      options: {
        ar: ["نعم","لا","فقط إذا فتح هو","فقط ليلاً"],
        en: ["Yes","No","Only if he fires first","Only at night"],
        fr: ["Oui","Non","Seulement s'il tire d'abord","Seulement la nuit"]
      },
      correct: 1,
      explain: {
        ar: "إطلاق النار أو خطف العسكري ممنوع في أي قضية مرورية.",
        en: "Firing on or kidnapping an officer is forbidden in any traffic case.",
        fr: "Tirer sur ou kidnapper un officier en contrôle routier est interdit."
      }
    },
    {
      id: "q24", topic: "scam",
      q: { ar: "أثناء النصب، ما الحكم بخصوص الحلف؟",
           en: "What's the rule about swearing oaths during a scam?",
           fr: "Quelle est la règle sur les serments pendant une arnaque ?" },
      options: {
        ar: ["مسموح","ممنوع منعاً باتاً","مسموح بعد الاتفاق","فقط مرة واحدة"],
        en: ["Allowed","Strictly forbidden","Allowed after agreement","Once only"],
        fr: ["Autorisé","Strictement interdit","Autorisé après accord","Une seule fois"]
      },
      correct: 1,
      explain: {
        ar: "الحلف أثناء النصب ممنوع منعاً باتاً مهما كان السبب.",
        en: "Swearing oaths during a scam is strictly forbidden regardless of reason.",
        fr: "Jurer pendant une arnaque est strictement interdit, quelle que soit la raison."
      }
    },
    {
      id: "q25", topic: "scam",
      q: { ar: "إذا نُصب عليك، ماذا يحق لك أن تأخذ؟",
           en: "If you are scammed, what can you take from the scammer?",
           fr: "Si tu te fais arnaquer, que peux-tu prendre à l'arnaqueur ?" },
      options: {
        ar: ["كل أغراضه","الغرض المتفق عليه فقط (أو نفس القيمة)","ضعف القيمة","لا شيء"],
        en: ["All his items","Only the agreed item (or equal value)","Double the value","Nothing"],
        fr: ["Toutes ses affaires","Seulement l'objet convenu (ou valeur égale)","Le double","Rien"]
      },
      correct: 1,
      explain: {
        ar: "يحق قتله مباشرة وأخذ الغرض المتفق عليه فقط أو ما يعادله بالقيمة.",
        en: "You may kill him and take only the agreed item or its equivalent value.",
        fr: "Tu peux le tuer et prendre uniquement l'objet convenu ou son équivalent."
      }
    },
    {
      id: "q26", topic: "vehicle",
      q: { ar: "هل يحق التهديد وأنت داخل المركبة؟",
           en: "Can you make threats from inside a vehicle?",
           fr: "Peux-tu menacer depuis l'intérieur d'un véhicule ?" },
      options: {
        ar: ["نعم","لا، يجب أن يكون التهديد مباشراً","فقط في الليل","فقط للشرطة"],
        en: ["Yes","No, threats must be direct","Only at night","Only to police"],
        fr: ["Oui","Non, les menaces doivent être directes","Seulement la nuit","Seulement à la police"]
      },
      correct: 1,
      explain: {
        ar: "التهديد يجب أن يكون مباشراً — لا يمكنك التهديد من داخل المركبة.",
        en: "Threats must be direct — you cannot threaten from inside a vehicle.",
        fr: "Les menaces doivent être directes — pas depuis l'intérieur d'un véhicule."
      }
    },
    {
      id: "q27", topic: "vehicle",
      q: { ar: "هل يحق سرقة السيارات الخاصة؟",
           en: "Can you steal private cars?",
           fr: "Peux-tu voler des voitures privées ?" },
      options: {
        ar: ["نعم","ممنوع منعاً باتاً","فقط بعد الاعصار","فقط مع رهائن"],
        en: ["Yes","Strictly forbidden","Only after the tornado","Only with hostages"],
        fr: ["Oui","Strictement interdit","Seulement après la tornade","Seulement avec otages"]
      },
      correct: 1,
      explain: {
        ar: "سرقة السيارات الخاصة ممنوعة منعاً باتاً بأي شكل من الأشكال.",
        en: "Stealing private cars is strictly forbidden in any form.",
        fr: "Voler les voitures privées est strictement interdit, sous toute forme."
      }
    },
    {
      id: "q28", topic: "vehicle",
      q: { ar: "هل يحق سرقة الهليكوبتر؟",
           en: "Are you allowed to steal helicopters?",
           fr: "Peut-on voler des hélicoptères ?" },
      options: { ar: ["نعم","لا","فقط ليلاً","فقط من الشرطة"], en: ["Yes","No","Only at night","Only from police"], fr: ["Oui","Non","Seulement la nuit","Seulement à la police"] },
      correct: 1,
      explain: {
        ar: "سرقة الهليكوبتر ممنوعة منعاً باتاً بأي شكل.",
        en: "Stealing helicopters is strictly forbidden in any form.",
        fr: "Voler des hélicoptères est strictement interdit, sous toute forme."
      }
    },
    {
      id: "q29", topic: "discord",
      q: { ar: "ما عقوبة تعدد الحسابات في الديسكورد؟",
           en: "What's the penalty for multi-accounts on Discord?",
           fr: "Quelle sanction pour les multi-comptes Discord ?" },
      options: {
        ar: ["تحذير","باند يوم","باند 7 أيام","باند نهائي"],
        en: ["Warning","1-day ban","7-day ban","Permanent ban"],
        fr: ["Avertissement","Ban 1 jour","Ban 7 jours","Ban permanent"]
      },
      correct: 3,
      explain: {
        ar: "تعدد الحسابات في الديسكورد = باند نهائي.",
        en: "Multi-accounts on Discord = permanent ban.",
        fr: "Multi-comptes Discord = ban permanent."
      }
    },
    {
      id: "q30", topic: "discord",
      q: { ar: "هل يجوز نقاش السياسة أو الدين في الديسكورد؟",
           en: "Are political or religious discussions allowed on Discord?",
           fr: "La politique ou la religion sont-elles permises sur Discord ?" },
      options: { ar: ["نعم","ممنوع","فقط في القنوات الخاصة","فقط مع الإدارة"],
                 en: ["Yes","Forbidden","Only in private channels","Only with admins"],
                 fr: ["Oui","Interdit","Seulement en privé","Seulement avec admin"] },
      correct: 1,
      explain: {
        ar: "النقاشات الدينية والسياسية ممنوعة بأي شكل.",
        en: "Religious and political discussions are forbidden in any form.",
        fr: "Les discussions religieuses et politiques sont interdites sous toute forme." }
    },
    {
      id: "q31", topic: "warn",
      q: { ar: "كم يوماً باند الـ Warn 2؟", en: "How many days is a Warn 2 ban?", fr: "Combien de jours pour un Warn 2 ?" },
      options: { ar: ["1","3","7","نهائي"], en: ["1","3","7","Permanent"], fr: ["1","3","7","Permanent"] },
      correct: 1,
      explain: { ar: "Warn 2 = باند 3 أيام.", en: "Warn 2 = 3-day ban.", fr: "Warn 2 = ban de 3 jours." }
    },
    {
      id: "q32", topic: "warn",
      q: { ar: "كم يوماً باند الـ Warn 3؟", en: "How many days is a Warn 3 ban?", fr: "Combien de jours pour un Warn 3 ?" },
      options: { ar: ["3","7","14","نهائي"], en: ["3","7","14","Permanent"], fr: ["3","7","14","Permanent"] },
      correct: 1,
      explain: { ar: "Warn 3 = باند 7 أيام.", en: "Warn 3 = 7-day ban.", fr: "Warn 3 = ban de 7 jours." }
    },
    {
      id: "q33", topic: "police",
      q: { ar: "هل يحق سرقة أغراض الشرطة أو المسعفين؟",
           en: "Can you steal police or paramedic equipment?",
           fr: "Peux-tu voler le matériel des policiers ou secouristes ?" },
      options: { ar: ["نعم","لا","فقط الشرطة","فقط في الليل"], en: ["Yes","No","Only police","Only at night"], fr: ["Oui","Non","Seulement police","Seulement la nuit"] },
      correct: 1,
      explain: {
        ar: "سرقة أو تدمير أغراض الشرطة والمسعفين ممنوع.",
        en: "Stealing or destroying police/paramedic items is forbidden.",
        fr: "Voler ou détruire le matériel police/secouristes est interdit."
      }
    },
    {
      id: "q34", topic: "scenario",
      q: { ar: "إذا انصاع المواطن لتهديدك، هل يحق قتله؟",
           en: "If a citizen complies with your threat, can you kill them?",
           fr: "Si un citoyen obéit à ta menace, peux-tu le tuer ?" },
      options: { ar: ["نعم","لا تحت أي ظرف","فقط بعد دقيقة","فقط مع شاهد"],
                 en: ["Yes","No, never","Only after a minute","Only with witnesses"],
                 fr: ["Oui","Non, jamais","Seulement après 1 min","Seulement avec témoins"] },
      correct: 1,
      explain: {
        ar: "إذا انصاع لا يحق قتله تحت أي ظرف. فقط في حال المقاومة.",
        en: "If they comply, you cannot kill them under any circumstance — only if they resist.",
        fr: "S'il obéit, tu ne peux pas le tuer — seulement s'il résiste."
      }
    },
    {
      id: "q35", topic: "scenario",
      q: { ar: "ماذا يفعل الشخص الميت في السيناريو؟",
           en: "What does a dead person do during a scenario?",
           fr: "Que fait un personnage mort durant un scénario ?" },
      options: {
        ar: ["يعود فوراً","لا يحق له العودة إليه","ينتظر 5 دقائق","يتصل بالشرطة"],
        en: ["Returns immediately","Cannot return to it","Waits 5 minutes","Calls the police"],
        fr: ["Revient aussitôt","Ne peut pas y revenir","Attend 5 minutes","Appelle la police"]
      },
      correct: 1,
      explain: {
        ar: "الشخص الميت في السيناريو لا يحق له العودة إليه مرة أخرى.",
        en: "A dead person cannot return to the scenario.",
        fr: "Un personnage mort ne peut pas revenir au scénario."
      }
    },
    {
      id: "q36", topic: "scenario",
      q: { ar: "كم رهينة كحد أقصى يمكن خطفهم في سيناريو واحد؟",
           en: "How many hostages can be taken in one scenario at most?",
           fr: "Combien d'otages max dans un scénario ?" },
      options: { ar: ["1","2","3","غير محدود"], en: ["1","2","3","Unlimited"], fr: ["1","2","3","Illimité"] },
      correct: 2,
      explain: {
        ar: "الحد الأقصى 3 رهائن لكل السرقات بدون استثناء.",
        en: "Maximum 3 hostages for all robberies, no exception.",
        fr: "Maximum 3 otages pour tous les braquages, sans exception."
      }
    },
    {
      id: "q37", topic: "hostage",
      q: { ar: "بعد علاج شخص بالميدكت، هل يحق خطفه أو إسقاطه مجدداً؟",
           en: "After treating someone with a medkit, can you kidnap or down them again?",
           fr: "Après l'avoir soigné avec un medkit, peux-tu l'enlever ou l'abattre à nouveau ?" },
      options: { ar: ["نعم","ممنوع منعاً باتاً","بعد ساعة","فقط مع تفاوض"],
                 en: ["Yes","Strictly forbidden","After an hour","Only with negotiation"],
                 fr: ["Oui","Strictement interdit","Après 1 h","Avec négociation"] },
      correct: 1,
      explain: {
        ar: "بعد علاج الشخص بالميدكت ممنوع خطفه أو إسقاطه مرة أخرى.",
        en: "After treating someone with a medkit, you cannot kidnap or down them again.",
        fr: "Après l'avoir soigné avec un medkit, tu ne peux ni l'enlever ni l'abattre à nouveau."
      }
    },
    {
      id: "q38", topic: "shootout",
      q: { ar: "أثناء تبادل إطلاق النار، هل يحق استخدام الإيموتات؟",
           en: "During a shootout, can you use emotes?",
           fr: "Pendant une fusillade, peux-tu utiliser des emotes ?" },
      options: { ar: ["نعم","ممنوع","فقط الانحناء","فقط بعد الانتهاء"],
                 en: ["Yes","Forbidden","Only crouch","Only after it ends"],
                 fr: ["Oui","Interdit","Seulement s'accroupir","Seulement après"] },
      correct: 1,
      explain: {
        ar: "ممنوع استخدام أي إيموت أثناء حالة إطلاق نار.",
        en: "Using any emote during a shoot-fire situation is forbidden.",
        fr: "Aucun emote autorisé pendant une fusillade."
      }
    },
    {
      id: "q39", topic: "shootout",
      q: { ar: "أثناء إطلاق النار، هل يحق تغيير الراديو؟",
           en: "During a shootout, can you switch radio frequency?",
           fr: "Durant une fusillade, peux-tu changer de fréquence radio ?" },
      options: { ar: ["نعم","ممنوع","فقط للقائد","فقط للمسعفين"],
                 en: ["Yes","Forbidden","Only the leader","Only paramedics"],
                 fr: ["Oui","Interdit","Seulement chef","Seulement secouristes"] },
      correct: 1,
      explain: {
        ar: "تبديل الراديو أثناء إطلاق النار ممنوع منعاً باتاً.",
        en: "Switching radio during a shootout is strictly forbidden.",
        fr: "Changer la fréquence radio en fusillade est strictement interdit."
      }
    },
    {
      id: "q40", topic: "humanlab",
      q: { ar: "هل يجوز تبادل إطلاق النار داخل Human Lab؟",
           en: "Is exchanging fire allowed inside Human Lab?",
           fr: "Peut-on tirer dans le Human Lab ?" },
      options: { ar: ["نعم","لا تحت أي ظرف","فقط مع الشرطة","فقط ليلاً"],
                 en: ["Yes","No, never","Only with police","Only at night"],
                 fr: ["Oui","Non, jamais","Seulement police","Seulement la nuit"] },
      correct: 1,
      explain: {
        ar: "ممنوع منعاً باتاً تبادل إطلاق النار داخل Human Lab بأي شكل وتحت أي ظرف.",
        en: "Exchanging fire inside Human Lab is strictly forbidden, in any form and under any circumstance.",
        fr: "Les tirs dans le Human Lab sont strictement interdits, sous toute forme et circonstance."
      }
    },
    {
      id: "q41", topic: "robbery",
      q: { ar: "أي سرقة من التالية يجب الانتظار 30 دقيقة قبل الإعصار؟",
           en: "Which of the following requires a 30-minute pre-tornado wait?",
           fr: "Lequel impose une attente de 30 min avant la tornade ?" },
      options: {
        ar: ["Store Robbery","Laundromat Robbery","Maze Bank","Pacific"],
        en: ["Store Robbery","Laundromat Robbery","Maze Bank","Pacific"],
        fr: ["Store Robbery","Laundromat Robbery","Maze Bank","Pacific"]
      },
      correct: 1,
      explain: {
        ar: "Laundromat و Cash Exchange = 30 دقيقة. الكبيرات = 45 دقيقة. الباقي = 15 دقيقة.",
        en: "Laundromat & Cash Exchange = 30 min. Big ones = 45 min. Others = 15 min.",
        fr: "Laundromat & Cash Exchange = 30 min. Les gros = 45 min. Les autres = 15 min."
      }
    },
    {
      id: "q42", topic: "character",
      q: { ar: "هل يمكن لكاركترين من نفس اللاعب المشاركة في نفس السيناريو؟",
           en: "Can two of the same player's characters join the same scenario?",
           fr: "Deux personnages d'un même joueur peuvent-ils partager un scénario ?" },
      options: { ar: ["نعم","لا","فقط مع الإدارة","فقط في السرقات"],
                 en: ["Yes","No","Only with admins","Only in robberies"],
                 fr: ["Oui","Non","Seulement avec admin","Seulement en braquage"] },
      correct: 1,
      explain: {
        ar: "إذا حضرت بكاركتر، يمنع حضور كاركتر آخر لك في نفس السيناريو.",
        en: "If one of your characters joins, no other character of yours can.",
        fr: "Si un de tes personnages participe, aucun autre ne peut le faire."
      }
    },
    {
      id: "q43", topic: "character",
      q: { ar: "ما القاعدة بخصوص ترابط شخصياتك؟",
           en: "What's the rule about linking your characters?",
           fr: "Quelle est la règle concernant le lien entre tes personnages ?" },
      options: {
        ar: ["يحق ترابطها","ممنوع ترابطها وممنوع تكرار الأسماء","يحق فقط نفس العائلة","يحق نفس الوظيفة"],
        en: ["Allowed to link","Forbidden to link & no name repetition","Only same family","Only same job"],
        fr: ["Autorisé","Interdit + pas de noms répétés","Même famille seulement","Même métier seulement"]
      },
      correct: 1,
      explain: {
        ar: "ممنوع ترابط شخصياتك، وممنوع تكرار الأسماء بين الكاركترات.",
        en: "You cannot link your characters or reuse names across them.",
        fr: "Pas de lien entre tes personnages, et pas de noms répétés."
      }
    },
    {
      id: "q44", topic: "vehicle",
      q: { ar: "هل يحق حمل لاعب آخر على الدباب أو المركبة؟",
           en: "Can you carry another player on a motorcycle or vehicle?",
           fr: "Peux-tu porter un autre joueur sur moto ou véhicule ?" },
      options: { ar: ["نعم","لا","فقط للدراجة","فقط على الزورق"],
                 en: ["Yes","No","Only bicycle","Only boat"],
                 fr: ["Oui","Non","Seulement vélo","Seulement bateau"] },
      correct: 1,
      explain: {
        ar: "يمنع حمل اللاعب أثناء ركوب الدباب أو المركبة.",
        en: "Carrying a player while on a motorcycle or vehicle is forbidden.",
        fr: "Porter un joueur sur moto ou véhicule est interdit."
      }
    },
    {
      id: "q45", topic: "clothing",
      q: { ar: "هل يحق ارتداء الملابس العسكرية؟",
           en: "Can you wear military clothing?",
           fr: "Peux-tu porter des vêtements militaires ?" },
      options: { ar: ["نعم","ممنوع (مع الحزام)","فقط الجاكيت","فقط للجيش"],
                 en: ["Yes","Forbidden (incl. belt)","Only jacket","Only military"],
                 fr: ["Oui","Interdit (ceinture incl.)","Seulement veste","Seulement militaire"] },
      correct: 1,
      explain: {
        ar: "يمنع لبس أي ملابس عسكرية، بما فيها الحزام العسكري.",
        en: "Wearing any military clothing — including the military belt — is forbidden.",
        fr: "Tout vêtement militaire — ceinture comprise — est interdit."
      }
    },
    {
      id: "q46", topic: "general",
      q: { ar: "ما عقوبة الحديث عن السياسة والدين؟",
           en: "What's the penalty for discussing politics or religion?",
           fr: "Quelle sanction pour politique/religion ?" },
      options: { ar: ["تحذير","باند يوم","باند 3 أيام","باند نهائي"],
                 en: ["Warning","1-day ban","3-day ban","Permanent ban"],
                 fr: ["Avertissement","Ban 1 jour","Ban 3 jours","Ban permanent"] },
      correct: 3,
      explain: {
        ar: "الخوض في السياسة والدين والأعراض = باند نهائي.",
        en: "Politics, religion, and honor talk = permanent ban.",
        fr: "Politique, religion, honneur = ban permanent."
      }
    },
    {
      id: "q47", topic: "general",
      q: { ar: "ما الحكم في إطلاق النار داخل منطقة حكومية؟",
           en: "Firing inside a government area is...",
           fr: "Tirer dans une zone gouvernementale est..." },
      options: {
        ar: ["مسموح","ممنوع منعاً باتاً","فقط ضد المجرمين","فقط ليلاً"],
        en: ["Allowed","Strictly forbidden","Only against criminals","Only at night"],
        fr: ["Autorisé","Strictement interdit","Seulement vs criminels","Seulement la nuit"]
      },
      correct: 1,
      explain: {
        ar: "إطلاق النار في أي منطقة حكومية ممنوع منعاً باتاً.",
        en: "Firing in any government area is strictly forbidden.",
        fr: "Tirer dans toute zone gouvernementale est strictement interdit."
      }
    },
    {
      id: "q48", topic: "general",
      q: { ar: "هل يحق علاج شخص إذا كان المسعفون متواجدين بالمستشفى؟",
           en: "Can you treat someone yourself if paramedics are at the hospital?",
           fr: "Peux-tu soigner quelqu'un toi-même si les secouristes sont à l'hôpital ?" },
      options: { ar: ["نعم","ممنوع","فقط للأصدقاء","فقط ليلاً"],
                 en: ["Yes","Forbidden","Only friends","Only at night"],
                 fr: ["Oui","Interdit","Seulement amis","Seulement la nuit"] },
      correct: 1,
      explain: {
        ar: "ممنوع منعاً باتاً معالجة شخص إذا كان المسعفون موجودين بالمستشفى.",
        en: "Treating someone is strictly forbidden if paramedics are at the hospital.",
        fr: "Soigner quelqu'un est strictement interdit si des secouristes sont à l'hôpital."
      }
    },
    {
      id: "q49", topic: "scenario",
      q: { ar: "إذا أُسقطت في معركة، هل يحق إعطاء كول-آوت لفريقك؟",
           en: "If downed in a fight, can you give a callout to your team?",
           fr: "Si tu es à terre, peux-tu donner un callout à ton équipe ?" },
      options: { ar: ["نعم","ممنوع","فقط بعد الإسعاف","فقط بإشارة"],
                 en: ["Yes","Forbidden","Only after treatment","Only with a sign"],
                 fr: ["Oui","Interdit","Seulement après soins","Seulement signe"] },
      correct: 1,
      explain: {
        ar: "في حال تم إسقاطك، يمنع التحديث أو إعطاء كول-آوت بأي طريقة.",
        en: "If downed, updating or callouts in any form is forbidden.",
        fr: "À terre, donner des callouts ou des infos est interdit."
      }
    },
    {
      id: "q50", topic: "gang",
      q: { ar: "ما الحكم في تحالف العصابات؟",
           en: "What's the rule on gang alliances?",
           fr: "Quelle est la règle sur les alliances de gangs ?" },
      options: {
        ar: ["مسموح دائماً","ممنوع إلا في السرقات (مع احترام العدد)","فقط ضد الشرطة","فقط ضد المسعفين"],
        en: ["Always allowed","Forbidden except for robberies (respect limits)","Only against police","Only against paramedics"],
        fr: ["Toujours autorisé","Interdit sauf braquages (limites respectées)","Seulement contre la police","Seulement contre les secouristes"]
      },
      correct: 1,
      explain: {
        ar: "تحالف العصابات ممنوع، إلا في السرقات شرط احترام أعداد المشاركين.",
        en: "Gang alliances are forbidden except for robberies, respecting participant counts.",
        fr: "Les alliances de gangs sont interdites sauf en braquage, en respectant le nombre."
      }
    },
    {
      id: "q51", topic: "general",
      q: { ar: "ما حكم تقليد أسماء أو كاركترات السيرفر؟",
           en: "What's the rule on imitating server names or characters?",
           fr: "Que dit la règle sur l'imitation des noms/personnages ?" },
      options: { ar: ["مسموح","ممنوع بأي طريقة","فقط بإذن","فقط للإدارة"],
                 en: ["Allowed","Forbidden in any way","Only with permission","Only for admins"],
                 fr: ["Autorisé","Interdit sous toute forme","Avec permission","Pour admins seulement"] },
      correct: 1,
      explain: {
        ar: "يمنع تقليد كاركترات أو أسماء السيرفر بأي طريقة.",
        en: "Imitating any server character or name is forbidden in any way.",
        fr: "Imiter un personnage ou un nom du serveur est interdit sous toute forme."
      }
    },
    {
      id: "q52", topic: "rule41",
      q: { ar: "أي سرقة من التالي تتطلب 45 دقيقة قبل الإعصار؟",
           en: "Which robbery requires 45 minutes before the tornado?",
           fr: "Quel braquage requiert 45 min avant la tornade ?" },
      options: { ar: ["Store Robbery","Laundromat","Jewelry Robbery","House Robbery"],
                 en: ["Store Robbery","Laundromat","Jewelry Robbery","House Robbery"],
                 fr: ["Store Robbery","Laundromat","Jewelry Robbery","House Robbery"] },
      correct: 2,
      explain: {
        ar: "Polito، Jewelry، Maze Bank، Bank، و Pacific: 45 دقيقة قبل الإعصار.",
        en: "Polito, Jewelry, Maze Bank, Bank, and Pacific: 45 minutes before the tornado.",
        fr: "Polito, Jewelry, Maze Bank, Bank et Pacific : 45 minutes avant la tornade."
      }
    },
    {
      id: "q53", topic: "general",
      q: { ar: "ما الحكم بخصوص حرق أو نقل جثة لاعب آخر؟",
           en: "What's the rule on burning or moving another player's corpse?",
           fr: "Que dit la règle sur brûler ou déplacer un cadavre ?" },
      options: { ar: ["مسموح","ممنوع","فقط بعد الموت","فقط مع الشرطة"],
                 en: ["Allowed","Forbidden","Only after death","Only with police"],
                 fr: ["Autorisé","Interdit","Seulement après mort","Seulement police"] },
      correct: 1,
      explain: {
        ar: "يمنع حرق أو تفجير الجثة أو نقلها، ويمنع إهانة اللاعب بعد قتله.",
        en: "Burning, exploding, or moving a corpse is forbidden — same for insulting after killing.",
        fr: "Brûler, exploser ou déplacer un cadavre est interdit — pareil pour les insultes après mort."
      }
    },
    {
      id: "q54", topic: "robbery",
      q: { ar: "هل يحق الانتظار في موقع السرقة بعد انتهائها للتفاوض؟",
           en: "After a robbery, can you wait at the location to negotiate?",
           fr: "Après un braquage, peux-tu rester sur place pour négocier ?" },
      options: { ar: ["نعم","لا","فقط 5 دقائق","فقط مع رهائن"],
                 en: ["Yes","No","Only 5 minutes","Only with hostages"],
                 fr: ["Oui","Non","Seulement 5 min","Avec otages"] },
      correct: 1,
      explain: {
        ar: "يمنع البقاء بنفس موقع السرقة بعد انتهائها لأي سبب كان.",
        en: "You cannot linger at the robbery location after it ends, for any reason.",
        fr: "Tu ne peux pas rester sur le lieu du braquage après, pour quelque raison."
      }
    },
    {
      id: "q55", topic: "general",
      q: { ar: "ما عقوبة مشاركة معلومات حسابك (Steam/RockStar/FiveM)؟",
           en: "Penalty for sharing your account info (Steam/RockStar/FiveM)?",
           fr: "Sanction pour partage de compte (Steam/RockStar/FiveM) ?" },
      options: { ar: ["تحذير","باند يوم","باند 7 أيام","باند نهائي للجميع"],
                 en: ["Warning","1-day ban","7-day ban","Permanent ban for all involved"],
                 fr: ["Avertissement","Ban 1 jour","Ban 7 jours","Ban permanent pour tous"] },
      correct: 3,
      explain: {
        ar: "مشاركة الحسابات تعتبر تعدد حسابات = باند نهائي للجميع.",
        en: "Sharing accounts is multi-accounting = permanent ban for everyone involved.",
        fr: "Partager des comptes = multi-comptes = ban permanent pour tous."
      }
    }
  ]
};
