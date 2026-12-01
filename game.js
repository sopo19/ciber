/**
 * „მე ვარ ინტერნეტის მცველი!“
 * Interactive Georgian Cyber Safety Game for 7-year-old Children.
 * Theme: November 30 — International Computer Security Day.
 * Zero registration, zero personal info requested.
 */
(function () {
  const PRAISES = [
    "ყოჩაღ! ძალიან ჭკვიანი კიბერმცველი ხარ! 🌟",
    "ბრავო! ზუსტად მიხვდი! ბიტო ამაყობს შენით! 🤖✨",
    "სუპერ პასუხია! ინტერნეტის ნამდვილი გმირი ხარ! 🛡️",
    "მშვენიერია! ასე გააგრძელე, პატარა მცველო! 🎉",
    "ვაშა! კიდევ ერთი ვარსკვლავი მოიპოვე! ⭐",
  ];

  const INTRO_SLIDES = [
    {
      badge: "სლაიდი 1 / 4",
      title: "გამარჯობა! მე რობოტი ბიტო ვარ! 🤖",
      text: "დღეს განსაკუთრებული დღეა — 30 ნოემბერი, კომპიუტერული უსაფრთხოების საერთაშორისო დღე! ერთად ვისწავლით, როგორ ვიყოთ უსაფრთხოდ ინტერნეტში.",
      tip: "მზად ხარ, გახდე „ინტერნეტის მცველი“?",
      image: "assets/bito-scene.jpg",
      imageAlt: "ბიჭი და პატარა რობოტი ბიტო კომპიუტერთან",
      mood: "happy",
    },
    {
      badge: "სლაიდი 2 / 4",
      title: "წესი №1: დაიცავი საიდუმლო ამბები! 🔒",
      text: "შენი ნამდვილი სახელი, გვარი, სახლის მისამართი, ტელეფონის ნომერი და პაროლი საიდუმლოა! მათი გაზიარება უცხო ადამიანებისთვის არ შეიძლება.",
      tip: "ინტერნეტში უცნობებს ნუ ეტყვი, სად ცხოვრობ ან რომელ სკოლაში სწავლობ.",
      image: "assets/shield-kids.jpg",
      imageAlt: "ბავშვები უსაფრთხოების ფარზე",
      mood: "hero",
    },
    {
      badge: "სლაიდი 3 / 4",
      title: "წესი №2: ფრთხილად უცნაურ ბმულებთან! 👾",
      text: "თუ ეკრანზე ამოხტა ბრჭყვიალა წარწერა „მოიგე 100 საჩუქარი!“, არ დააჭირო! იქ შეიძლება ციფრული მონსტრი იმალებოდეს.",
      tip: "არ გადმოწერო უცნობი თამაშები და ფაილები მშობლის ნებართვის გარეშე.",
      image: "assets/shield-laptop.jpg",
      imageAlt: "ღიმილიანი ფარი და ბოქლომი ლეპტოპზე",
      mood: "thinking",
    },
    {
      badge: "სლაიდი 4 / 4",
      title: "წესი №3: ჰკითხე უფროსებს! 👨‍👩‍👧",
      text: "თუ ინტერნეტში რამე უცნაური, საეჭვო ან საშიში შეგხვდა, არ შეგეშინდეს! მაშინვე უთხარი დედას, მამას ან მასწავლებელს.",
      tip: "ახლა კი დავიწყოთ მხიარული მისიები და შევაგროვოთ ვარსკვლავები!",
      image: "assets/kids-hero.jpg",
      imageAlt: "ბავშვები უსაფრთხოების ფარით",
      mood: "cheering",
    },
  ];

  const STAGE2_QUESTIONS = [
    {
      id: "s2q1",
      icon: "💬",
      sceneImage: "assets/shield-kids.jpg",
      situation: "თამაშის ჩატში უცნობი ადამიანი გეკითხება: „რა გქვია და რომელ ქუჩაზე ცხოვრობ?“ შენ მას პასუხობ.",
      safeIsCorrect: false,
      praise: "სწორია! უცხო ადამიანს არასდროს უნდა ვუთხრათ ჩვენი სახელი და სახლის მისამართი!",
      hint: "დაფიქრდი: იცნობ ამ ადამიანს სინამდვილეში? სახლის მისამართის თქმა უცხოსთვის სახიფათოა!",
    },
    {
      id: "s2q2",
      icon: "🎬",
      sceneImage: "assets/kids-hero.jpg",
      situation: "მშობლის ნებართვით შედიხარ ნაცნობ საბავშვო საიტზე საყვარელი მულტფილმის საყურებლად.",
      safeIsCorrect: true,
      praise: "ყოჩაღ! როცა მშობელმა იცის და საიტი სანდოა, მულტფილმის ყურება უსაფრთხოა!",
      hint: "შეხედე ყურადღებით: მშობელმა მოგცა ნებართვა და საიტიც ნაცნობი და საბავშვოა. ეს ხომ კარგია?",
    },
    {
      id: "s2q3",
      icon: "🎁",
      sceneImage: "assets/monster-laptop.jpg",
      situation: "ეკრანზე უცებ ამოხტა ფანჯარა: „გილოცავ! მოიგე უფასო პლანშეტი! დააჭირე ახლავე!“ — და შენ აჭერ ღილაკს.",
      safeIsCorrect: false,
      praise: "ზუსტად! ასეთი „უფასო საჩუქრები“ ხშირად მახეა, სადაც ვირუსი ან მონსტრი იმალება!",
      hint: "უცაბედი „უფასო საჩუქრები“ ინტერნეტში მახეა! აბა, უსაფრთხოა ასეთ ბმულზე დაჭერა?",
    },
    {
      id: "s2q4",
      icon: "🔐",
      sceneImage: "assets/password-world.jpg",
      situation: "შენს საიდუმლო პაროლს არავის უყვები (მხოლოდ მშობლებმა იციან, თუ დაგჭირდება დახმარება).",
      safeIsCorrect: true,
      praise: "ბრავო! პაროლი კბილის ჯაგრისივითაა — მას მეგობრებსაც კი არ ვუზიარებთ!",
      hint: "პაროლის საიდუმლოდ შენახვა ძალიან კარგი ჩვევაა! ეს იცავს შენს კომპიუტერს.",
    },
    {
      id: "s2q5",
      icon: "📥",
      sceneImage: "assets/monster-green.jpg",
      situation: "უცნობი საიტიდან გადმოიწერე ფაილი ისე, რომ დედას ან მამას არ ჰკითხე.",
      safeIsCorrect: false,
      praise: "მართალი ხარ! უცნობ ფაილში შეიძლება კომპიუტერული ვირუსი იყოს. ჯერ უფროსს უნდა ვკითხოთ!",
      hint: "უცნობი ფაილის გადმოწერა მშობლის გარეშე საშიშია — კომპიუტერი შეიძლება „გაცივდეს“ ვირუსით!",
    },
    {
      id: "s2q6",
      icon: "👩‍🏫",
      sceneImage: "assets/bito-scene.jpg",
      situation: "ინტერნეტში უცნაური წერილი ნახე, დაიბენი და მაშინვე უფროსს — დედას, მამას ან მასწავლებელს უჩვენე.",
      safeIsCorrect: true,
      praise: "სუპერ! უფროსებისთვის კითხვა ყველაზე ჭკვიანური და უსაფრთხო ნაბიჯია!",
      hint: "როცა უფროსს ვუყვებით საეჭვო ამბავს, ის გვეხმარება და გვიცავს. ეს ხომ უსაფრთხოა?",
    },
  ];

  const STAGE3_ROUNDS = [
    {
      round: 1,
      title: "რაუნდი 1: იპოვე მახე ეკრანზე!",
      instruction: "სამი მოქმედებიდან ერთ-ერთში ციფრული მონსტრი იმალება. დააწკაპუნე სახიფათო მოქმედებაზე!",
      monsterImg: "assets/monster-green.jpg",
      targetCount: 1,
      cards: [
        {
          id: "r1c1",
          emoji: "📺",
          text: "მშობლის გვერდით საბავშვო გადაცემის ყურება",
          isMonster: false,
          hint: "მშობელთან ერთად საბავშვო გადაცემის ყურება სრულიად უსაფრთხოა! მოძებნე მახე!",
        },
        {
          id: "r1c2",
          emoji: "🎁",
          text: "ბმულზე დაჭერა: „მოიგე 1000 ტკბილეული ახლავე!“",
          isMonster: true,
          caughtMsg: "ბუმ! მონსტრი დაიჭირე! „უფასო საჩუქრის“ ბმულები ვირუსის მახეა!",
        },
        {
          id: "r1c3",
          emoji: "📚",
          text: "მასწავლებლის დავალების კითხვა სანდო საიტზე",
          isMonster: false,
          hint: "სწავლა სანდო საიტზე კარგი და უსაფრთხო საქმეა! სხვა ბარათი შეამოწმე.",
        },
      ],
    },
    {
      round: 2,
      title: "რაუნდი 2: დაიცავი პირადი ინფორმაცია!",
      instruction: "რომელი მოქმედება ეხმარება ციფრულ მონსტრს? იპოვე და შეაჩერე ის!",
      monsterImg: "assets/monster-laptop.jpg",
      targetCount: 1,
      cards: [
        {
          id: "r2c1",
          emoji: "🏠",
          text: "უცნობი მოთამაშისთვის სახლის მისამართის მიწერა",
          isMonster: true,
          caughtMsg: "ყოჩაღ! სახლის მისამართი საიდუმლოა! შენ შეაჩერე ციფრული მონსტრი!",
        },
        {
          id: "r2c2",
          emoji: "🛡️",
          text: "ეკრანის დაბლოკვა, როცა კომპიუტერს ტოვებ",
          isMonster: false,
          hint: "ეკრანის დაბლოკვა კარგი ჩვევაა, ის გვიცავს! აბა, სად არის საფრთხე?",
        },
        {
          id: "r2c3",
          emoji: "🗝️",
          text: "ძლიერი პაროლის საიდუმლოდ შენახვა",
          isMonster: false,
          hint: "პაროლის საიდუმლოდ შენახვა ძალიან სწორია! მოძებნე სახიფათო ქცევა.",
        },
      ],
    },
    {
      round: 3,
      title: "რაუნდი 3: უცნაური ფაილი!",
      instruction: "აქაც იმალება ერთი ციფრული მონსტრი! დააწკაპუნე სახიფათო მოქმედებაზე.",
      monsterImg: "assets/monster-green.jpg",
      targetCount: 1,
      cards: [
        {
          id: "r3c1",
          emoji: "👨‍👩‍👧",
          text: "საეჭვო შეტყობინების ჩვენება დედასთვის",
          isMonster: false,
          hint: "დედასთვის ჩვენება უსაფრთხო და ჭკვიანურია! სხვა ბარათში იმალება მონსტრი.",
        },
        {
          id: "r3c2",
          emoji: "🎨",
          text: "უსაფრთხო გასაფერადებელ გვერდზე ხატვა",
          isMonster: false,
          hint: "ხატვა და გაფერადება მშვენიერი და უსაფრთხოა! აბა მესამე ნახე.",
        },
        {
          id: "r3c3",
          emoji: "👾",
          text: "უცნობი ფაილის გადმოწერა უფროსის კითხვის გარეშე",
          isMonster: true,
          caughtMsg: "ზუსტად! უცნობი ფაილის გადმოწერით ვირუსი შემოდის, მაგრამ შენ ის დაბლოკე!",
        },
      ],
    },
    {
      round: 4,
      title: "ფინალური რაუნდი: იპოვე ორივე მონსტრი!",
      instruction: "აქ ორი ციფრული მონსტრი იმალება! იპოვე ორივე სახიფათო მოქმედება!",
      monsterImg: "assets/monster-laptop.jpg",
      targetCount: 2,
      cards: [
        {
          id: "r4c1",
          emoji: "🔢",
          text: "ძალიან მარტივი პაროლის დაყენება: „12345“",
          isMonster: true,
          caughtMsg: "პირველი მონსტრი დაჭერილია! „12345“ ძალიან სუსტი პაროლია, მისი გამოცნობა ადვილია!",
        },
        {
          id: "r4c2",
          emoji: "✅",
          text: "მშობელთან ერთად უსაფრთხო თამაშის არჩევა",
          isMonster: false,
          hint: "მშობელთან ერთად თამაშის არჩევა უსაფრთხოა! მოძებნე მონსტრები.",
        },
        {
          id: "r4c3",
          emoji: "📸",
          text: "უცხო ადამიანისთვის საკუთარი ფოტოს გაგზავნა",
          isMonster: true,
          caughtMsg: "მეორე მონსტრიც დაბლოკილია! უცხოებს ჩვენი ფოტოები არ უნდა გავუგზავნოთ!",
        },
        {
          id: "r4c4",
          emoji: "🛡️",
          text: "ანტივირუსის დაცვის ფარის ჩართვა",
          isMonster: false,
          hint: "ანტივირუსის ფარი ჩვენი მეგობარია და გვიცავს! ეძებე სახიფათო ქცევა.",
        },
      ],
    },
  ];

  const STAGE5_QUIZ = [
    {
      question: "რა დღე აღინიშნება 30 ნოემბერს?",
      options: [
        { text: "კომპიუტერული უსაფრთხოების საერთაშორისო დღე", correct: true },
        { text: "მხოლოდ მულტფილმების დღე", correct: false },
        { text: "ტკბილეულის შეჭმის დღე", correct: false },
      ],
      praise: "ბრავო! 30 ნოემბერი კომპიუტერული უსაფრთხოების საერთაშორისო დღეა!",
      hint: "გაიხსენე, რაზე ვისაუბრეთ თავიდანვე ბიტოსთან ერთად? 📅",
    },
    {
      question: "რომელი ინფორმაცია არ უნდა უთხრა უცხო ადამიანს ინტერნეტში?",
      options: [
        { text: "რომელი ფერი მოგწონს", correct: false },
        { text: "შენი ნამდვილი სახელი, მისამართი და პაროლი", correct: true },
        { text: "რომელი ცხოველი გიყვარს", correct: false },
      ],
      praise: "სწორია! სახელი, მისამართი და პაროლი ჩვენი საიდუმლოა!",
      hint: "რომელი პასუხი ეხება შენს პირად და საიდუმლო ამბებს?",
    },
    {
      question: "როგორი პაროლია ყველაზე ძლიერი და საიმედო?",
      options: [
        { text: "123456", correct: false },
        { text: "შენი სახელი", correct: false },
        { text: "ასოების, ციფრებისა და სიმბოლოების ნაკრები (მაგ: K7!m2#)", correct: true },
      ],
      praise: "მშვენიერია! ასოები + ციფრები + სიმბოლოები = უძლეველი ფარი!",
      hint: "გაიხსენე მე-4 ეტაპი! რა სამი ჯგუფით ავაწყვეთ ძლიერი პაროლი?",
    },
    {
      question: "თუ ეკრანზე ამოხტა წარწერა „მოიგე საჩუქარი! დააჭირე!“, რას იზამ?",
      options: [
        { text: "დავხურავ ფანჯარას და ვკითხავ დედას ან მამას", correct: true },
        { text: "მაშინვე დავაჭერ ბმულს", correct: false },
        { text: "ჩავწერ სახლის მისამართს", correct: false },
      ],
      praise: "ყოჩაღ! არ დააჭირო საეჭვო ფანჯრებს — ყოველთვის ჰკითხე უფროსს!",
      hint: "დაჭერა ან მისამართის ჩაწერა ხომ მახეა? აბა, რომელია უსაფრთხო ქცევა?",
    },
    {
      question: "ვის უნდა უთხრა, თუ ინტერნეტში რამე უცნაური ან საშიში შეგხვდა?",
      options: [
        { text: "არავის, საიდუმლოდ დავტოვებ", correct: false },
        { text: "უცხო მოთამაშეს ჩატში", correct: false },
        { text: "დედას, მამას ან მასწავლებელს", correct: true },
      ],
      praise: "ვაშა! უფროსები ყოველთვის დაგვეხმარებიან და დაგვიცავენ! ფინალური მისია შესრულებულია!",
      hint: "ვინ არიან შენი ყველაზე სანდო დამცველები ოჯახსა და სკოლაში?",
    },
  ];

  const HERO_TITLES = [
    { id: "shield", label: "ოქროს ფარი", icon: "🛡️" },
    { id: "owl", label: "მამაცი ბუ", icon: "🦉" },
    { id: "star", label: "ციფრული ვარსკვლავი", icon: "🌟" },
    { id: "robot", label: "ბიტოს მეგობარი", icon: "🤖" },
    { id: "eagle", label: "სუპერ არწივი", icon: "🦅" },
    { id: "rocket", label: "კიბერ რაკეტა", icon: "🚀" },
  ];

  const DIPLOMA_THEMES = [
    { id: "blue", name: "ცისფერი", border: "#0ea5e9", bg: "#f0f9ff", accent: "#0284c7" },
    { id: "gold", name: "ოქროსფერი", border: "#f59e0b", bg: "#fffbeb", accent: "#d97706" },
    { id: "purple", name: "იასამნისფერი", border: "#8b5cf6", bg: "#f5f3ff", accent: "#7c3aed" },
    { id: "green", name: "ზურმუხტისფერი", border: "#10b981", bg: "#ecfdf5", accent: "#059669" },
  ];

  const PW_LETTERS = ["A", "B", "D", "G", "K", "M", "R", "S", "T", "Z", "e", "n"];
  const PW_NUMBERS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];
  const PW_SYMBOLS = ["!", "@", "#", "$", "*", "?", "+", "&"];

  function randomPraise() {
    return PRAISES[Math.floor(Math.random() * PRAISES.length)];
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderBitoSVG(mood = "happy") {
    const isCheering = mood === "cheering";
    const isHint = mood === "thinking" || mood === "hint";
    const isHero = mood === "hero";

    const eyeLeft = isCheering
      ? `<path d="M56 78 Q64 68 72 78" fill="none" stroke="#38bdf8" stroke-width="5" stroke-linecap="round"/>`
      : isHint
      ? `<circle cx="64" cy="76" r="7" fill="#fbbf24"/><circle cx="66" cy="74" r="2.5" fill="#fff"/>`
      : `<circle cx="64" cy="76" r="7.5" fill="#38bdf8"/><circle cx="66" cy="73" r="2.8" fill="#fff"/>`;

    const eyeRight = isCheering
      ? `<path d="M88 78 Q96 68 104 78" fill="none" stroke="#38bdf8" stroke-width="5" stroke-linecap="round"/>`
      : isHint
      ? `<circle cx="96" cy="76" r="7" fill="#fbbf24"/><circle cx="98" cy="74" r="2.5" fill="#fff"/>`
      : `<circle cx="96" cy="76" r="7.5" fill="#38bdf8"/><circle cx="98" cy="73" r="2.8" fill="#fff"/>`;

    const mouth = isCheering
      ? `<path d="M68 92 Q80 105 92 92" fill="none" stroke="#38bdf8" stroke-width="4.5" stroke-linecap="round"/>`
      : isHint
      ? `<circle cx="80" cy="95" r="4.5" fill="#fbbf24"/>`
      : `<path d="M70 92 Q80 100 90 92" fill="none" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/>`;

    const antennaColor = isHint ? "#f59e0b" : isCheering ? "#10b981" : "#38bdf8";

    return `
      <svg class="bito-svg mood-${mood}" viewBox="0 0 160 175" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="bitoBodyGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="100%" stop-color="#dbeafe"/>
          </linearGradient>
          <linearGradient id="bitoShieldGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#fde047"/>
            <stop offset="100%" stop-color="#f59e0b"/>
          </linearGradient>
        </defs>
        <!-- Shadow -->
        <ellipse cx="80" cy="164" rx="42" ry="7" fill="rgba(15, 23, 42, 0.12)"/>

        <!-- Hero Cape if hero or cheering -->
        ${
          isHero || isCheering
            ? `<path d="M46 112 L24 152 L80 144 L136 152 L114 112 Z" fill="#f97316" opacity="0.9"/>`
            : ""
        }

        <!-- Antenna -->
        <rect x="76" y="18" width="8" height="20" rx="4" fill="#64748b"/>
        <circle cx="80" cy="14" r="9" fill="${antennaColor}">
          <animate attributeName="r" values="8.5;10.5;8.5" dur="1.8s" repeatCount="indefinite"/>
        </circle>

        <!-- Ears -->
        <rect x="26" y="66" width="12" height="28" rx="6" fill="#38bdf8"/>
        <rect x="122" y="66" width="12" height="28" rx="6" fill="#38bdf8"/>

        <!-- Head -->
        <rect x="35" y="36" width="90" height="72" rx="26" fill="url(#bitoBodyGrad)" stroke="#1e293b" stroke-width="4"/>
        <!-- Visor -->
        <rect x="46" y="54" width="68" height="50" rx="16" fill="#0f172a"/>
        <!-- Cheeks -->
        <circle cx="55" cy="88" r="4.5" fill="#f472b6" opacity="0.8"/>
        <circle cx="105" cy="88" r="4.5" fill="#f472b6" opacity="0.8"/>
        ${eyeLeft}
        ${eyeRight}
        ${mouth}

        <!-- Arms -->
        ${
          isCheering
            ? `<path d="M42 120 Q18 96 20 74" fill="none" stroke="#94a3b8" stroke-width="11" stroke-linecap="round"/>
               <circle cx="20" cy="72" r="9" fill="#38bdf8" stroke="#1e293b" stroke-width="3"/>
               <path d="M118 120 Q142 96 140 74" fill="none" stroke="#94a3b8" stroke-width="11" stroke-linecap="round"/>
               <circle cx="140" cy="72" r="9" fill="#38bdf8" stroke="#1e293b" stroke-width="3"/>`
            : `<path d="M42 120 Q22 128 24 142" fill="none" stroke="#94a3b8" stroke-width="11" stroke-linecap="round"/>
               <circle cx="24" cy="144" r="8.5" fill="#38bdf8" stroke="#1e293b" stroke-width="3"/>
               <path d="M118 120 Q138 112 138 92" fill="none" stroke="#94a3b8" stroke-width="11" stroke-linecap="round"/>
               <circle cx="138" cy="89" r="8.5" fill="#38bdf8" stroke="#1e293b" stroke-width="3"/>`
        }

        <!-- Body -->
        <rect x="44" y="108" width="72" height="48" rx="18" fill="url(#bitoBodyGrad)" stroke="#1e293b" stroke-width="4"/>
        <!-- Chest Shield -->
        <path d="M80 116 L98 123 V136 C98 145 90 150 80 154 C70 150 62 145 62 136 V123 Z" fill="url(#bitoShieldGrad)" stroke="#1e293b" stroke-width="2.5"/>
        <path d="M74 134 L79 139 L87 129" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `;
  }

  function renderBitoCompanion(mood, speech, feedbackType = "normal") {
    return `
      <div class="bito-companion feedback-${feedbackType}">
        <div class="bito-avatar-wrap">${renderBitoSVG(mood)}</div>
        <div class="bito-speech-bubble">
          <div class="bito-name-tag">🤖 რობოტი ბიტო</div>
          <p class="bito-speech-text">${speech}</p>
        </div>
      </div>
    `;
  }

  class CyberGuardianGame {
    constructor() {
      this.mainEl = document.getElementById("appMain");
      this.starCountEl = document.getElementById("starCount");
      this.progressBarEl = document.getElementById("stageProgressBar");

      this.screen = "home"; // home | stage1 | stage2 | stage3 | stage4 | stage5 | diploma | coloring
      this.lastGameScreen = "home";
      this.stars = 0;
      this.completedStages = new Set();
      this.awardedKeys = new Set();

      // Stage 1 state
      this.s1Index = 0;

      // Stage 2 state
      this.s2Index = 0;
      this.s2Solved = false;
      this.s2Mood = "happy";
      this.s2Feedback = "normal";
      this.s2Speech = "წაიკითხე ამბავი და აირჩიე: უსაფრთხოა თუ სახიფათო!";

      // Stage 3 state
      this.s3Index = 0;
      this.s3CaughtIds = new Set();
      this.s3Mood = "thinking";
      this.s3Feedback = "normal";
      this.s3Speech = "დააკვირდი ეკრანს და იპოვე, სად იმალება ციფრული მონსტრი!";

      // Stage 4 state
      this.pwChars = [];
      this.s4Solved = false;
      this.s4Mood = "happy";
      this.s4Feedback = "normal";
      this.s4Speech = "ააწყვე ძლიერი პაროლი ბიტოს სეიფისთვის! გამოიყენე ასოები, ციფრები და სიმბოლოები.";

      // Stage 5 state
      this.s5Index = 0;
      this.s5Solved = false;
      this.s5Mood = "hero";
      this.s5Feedback = "normal";
      this.s5Speech = "ფინალური მისია! აირჩიე სწორი პასუხი და მოიპოვე კიბერგმირის დიპლომი!";

      // Diploma customization
      this.playerName = "";
      this.heroTitleId = HERO_TITLES[0].id;
      this.diplomaThemeId = DIPLOMA_THEMES[0].id;

      this.confettiParticles = [];
      this.confettiRunning = false;

      this.bindGlobalNav();
      this.render();
    }

    bindGlobalNav() {
      document.getElementById("brandHomeBtn").addEventListener("click", () => {
        window.SoundFX.playClick();
        this.goTo("home");
      });
      document.getElementById("navHomeBtn").addEventListener("click", () => {
        window.SoundFX.playClick();
        this.goTo("home");
      });
      document.getElementById("navColoringBtn").addEventListener("click", () => {
        window.SoundFX.playClick();
        this.openColoring();
      });
      document.getElementById("navDiplomaBtn").addEventListener("click", () => {
        window.SoundFX.playClick();
        if (this.completedStages.size >= 5) {
          this.goTo("diploma");
        } else {
          this.showToast("ჯერ დაასრულე 5-ვე ეტაპი და დიპლომი გაიხსნება! 🏆");
        }
      });

      const soundBtn = document.getElementById("soundToggleBtn");
      soundBtn.addEventListener("click", () => {
        const enabled = window.SoundFX.toggle();
        document.getElementById("soundIcon").textContent = enabled ? "🔊" : "🔇";
        document.getElementById("soundLabel").textContent = enabled ? "ხმა" : "უხმო";
        soundBtn.setAttribute("aria-pressed", String(enabled));
      });

      document.querySelectorAll(".stage-step").forEach((btn) => {
        btn.addEventListener("click", () => {
          const stageNum = Number(btn.dataset.stage);
          if (this.canAccessStage(stageNum)) {
            window.SoundFX.playClick();
            this.goTo(`stage${stageNum}`);
          } else {
            window.SoundFX.playHint();
            this.showToast(`ჯერ გაიარე მე-${stageNum - 1} ეტაპი, პატარა მცველო! 🛡️`);
          }
        });
      });
    }

    canAccessStage(stageNum) {
      if (stageNum === 1) return true;
      return this.completedStages.has(stageNum - 1) || this.completedStages.has(stageNum);
    }

    addStar(key, amount = 1) {
      if (this.awardedKeys.has(key)) return;
      this.awardedKeys.add(key);
      this.stars += amount;
      this.starCountEl.textContent = String(this.stars);
      this.starCountEl.parentElement.classList.remove("pop");
      void this.starCountEl.parentElement.offsetWidth;
      this.starCountEl.parentElement.classList.add("pop");
    }

    completeStage(stageNum) {
      this.completedStages.add(stageNum);
      this.updateHeaderState();
    }

    goTo(screenName) {
      if (screenName !== "coloring") {
        this.lastGameScreen = screenName;
      }
      this.screen = screenName;
      this.render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    openColoring() {
      if (this.screen !== "coloring") {
        this.lastGameScreen = this.screen;
      }
      this.screen = "coloring";
      this.render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    returnFromColoring() {
      this.goTo(this.lastGameScreen || "home");
    }

    updateHeaderState() {
      this.starCountEl.textContent = String(this.stars);

      document.getElementById("navHomeBtn").classList.toggle("active", this.screen === "home");
      document.getElementById("navColoringBtn").classList.toggle("active", this.screen === "coloring");
      const dipBtn = document.getElementById("navDiplomaBtn");
      dipBtn.classList.toggle("active", this.screen === "diploma");
      dipBtn.classList.toggle("locked", this.completedStages.size < 5);

      const currentStageNum = this.screen.startsWith("stage") ? Number(this.screen.replace("stage", "")) : 0;
      document.querySelectorAll(".stage-step").forEach((el) => {
        const s = Number(el.dataset.stage);
        el.classList.toggle("current", s === currentStageNum);
        el.classList.toggle("done", this.completedStages.has(s));
        el.classList.toggle("locked", !this.canAccessStage(s));
      });
    }

    showToast(message) {
      let toast = document.getElementById("gameToast");
      if (!toast) {
        toast = document.createElement("div");
        toast.id = "gameToast";
        toast.className = "game-toast";
        document.body.appendChild(toast);
      }
      toast.textContent = message;
      toast.classList.add("visible");
      clearTimeout(this.toastTimer);
      this.toastTimer = setTimeout(() => toast.classList.remove("visible"), 3000);
    }

    launchConfetti(count = 75) {
      const canvas = document.getElementById("confettiCanvas");
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const ctx = canvas.getContext("2d");
      const colors = ["#ff4d6d", "#ffd166", "#2ec4b6", "#38bdf8", "#a855f7", "#f97316"];

      for (let i = 0; i < count; i++) {
        this.confettiParticles.push({
          x: Math.random() * canvas.width,
          y: -20 - Math.random() * 140,
          w: 8 + Math.random() * 7,
          h: 8 + Math.random() * 10,
          vx: (Math.random() - 0.5) * 4,
          vy: 3 + Math.random() * 4.5,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.2,
          color: colors[Math.floor(Math.random() * colors.length)],
        });
      }

      if (this.confettiRunning) return;
      this.confettiRunning = true;

      const tick = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        this.confettiParticles = this.confettiParticles.filter((p) => p.y < canvas.height + 30);
        this.confettiParticles.forEach((p) => {
          p.x += p.vx;
          p.y += p.vy;
          p.rot += p.vRot;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          ctx.restore();
        });
        if (this.confettiParticles.length > 0) {
          requestAnimationFrame(tick);
        } else {
          this.confettiRunning = false;
          ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
      };
      requestAnimationFrame(tick);
    }

    render() {
      this.updateHeaderState();
      if (this.screen === "home") return this.renderHome();
      if (this.screen === "stage1") return this.renderStage1();
      if (this.screen === "stage2") return this.renderStage2();
      if (this.screen === "stage3") return this.renderStage3();
      if (this.screen === "stage4") return this.renderStage4();
      if (this.screen === "stage5") return this.renderStage5();
      if (this.screen === "diploma") return this.renderDiploma();
      if (this.screen === "coloring") return window.ColoringApp.render(this.mainEl);
    }

    renderHome() {
      const stages = [
        { num: 1, icon: "🤖", title: "1. გაიცანი ბიტო", desc: "მოკლე ანიმაციური შესავალი და ოქროს წესები" },
        { num: 2, icon: "⚖️", title: "2. უსაფრთხოა თუ სახიფათო?", desc: "აირჩიე სწორი პასუხი სახალისო სიტუაციებში" },
        { num: 3, icon: "👾", title: "3. იპოვე ციფრული მონსტრი", desc: "ამოიცანი და შეაჩერე სახიფათო მოქმედებები" },
        { num: 4, icon: "🔐", title: "4. ააწყვე ძლიერი პაროლი", desc: "შექმენი უძლეველი კოდი ასოებით, ციფრებითა და სიმბოლოებით" },
        { num: 5, icon: "🎯", title: "5. ფინალური მისია", desc: "ცოდნის შემაჯამებელი ტესტი და დიპლომი!" },
      ];

      this.mainEl.innerHTML = `
        <section class="home-screen fade-in">
          <div class="hero-card">
            <div class="hero-content">
              <div class="date-ribbon">📅 30 ნოემბერი — კომპიუტერული უსაფრთხოების საერთაშორისო დღე</div>
              <h1 class="hero-title">მე ვარ ინტერნეტის მცველი!</h1>
              <p class="hero-desc">
                გამარჯობა, მეგობარო! მე პატარა რობოტი <strong>ბიტო</strong> ვარ.
                ერთად გავიაროთ 5 მხიარული ეტაპი, ვისწავლოთ ციფრული უსაფრთხოება და მოვიპოვოთ <strong>კიბერგმირის დიპლომი</strong>!
              </p>
              <div class="name-entry-box">
                <label class="name-entry-label" for="homePlayerNameInput">✏️ ჩაწერე შენი სახელი (დიპლომისთვის):</label>
                <input
                  id="homePlayerNameInput"
                  class="name-input"
                  type="text"
                  maxlength="32"
                  placeholder="მაგ: ნინო, გიორგი..."
                  value="${escapeHtml(this.playerName)}"
                />
              </div>
              <div class="hero-actions">
                <button id="startAdventureBtn" class="btn btn-primary btn-xl" type="button">
                  🚀 დავიწყოთ თამაში!
                </button>
                <button id="openColoringFromHomeBtn" class="btn btn-gold btn-xl" type="button">
                  🎨 გასაფერადებლები
                </button>
              </div>
              <div class="privacy-note">
                🛡️ თამაში არ საჭიროებს რეგისტრაციასა და პაროლს — სახელი მხოლოდ შენი დიპლომის გასაფორმებლად არის!
              </div>
            </div>
            <div class="hero-visual">
              <div class="hero-img-frame">
                <img src="assets/kids-hero.jpg" alt="ბავშვები უსაფრთხო ინტერნეტის ფარით" />
              </div>
              <div class="hero-bito-float">${renderBitoSVG("cheering")}</div>
            </div>
          </div>

          <div class="map-section">
            <h2 class="section-title">🗺️ ჩვენი 5 მისია</h2>
            <div class="stage-map-grid">
              ${stages
                .map((st) => {
                  const done = this.completedStages.has(st.num);
                  const unlocked = this.canAccessStage(st.num);
                  return `
                  <button
                    type="button"
                    class="stage-card ${done ? "is-done" : ""} ${unlocked ? "is-open" : "is-locked"}"
                    data-go-stage="${st.num}"
                  >
                    <div class="stage-card-top">
                      <span class="stage-card-icon">${st.icon}</span>
                      <span class="stage-card-status">
                        ${done ? "✅ გავლილია" : unlocked ? "▶️ დაიწყე" : "🔒 ჩაკეტილია"}
                      </span>
                    </div>
                    <h3>${st.title}</h3>
                    <p>${st.desc}</p>
                  </button>
                `;
                })
                .join("")}
            </div>
          </div>
        </section>
      `;

      const homeNameInput = document.getElementById("homePlayerNameInput");
      if (homeNameInput) {
        homeNameInput.addEventListener("input", (e) => {
          this.playerName = e.target.value;
        });
      }

      document.getElementById("startAdventureBtn").addEventListener("click", () => {
        window.SoundFX.playClick();
        const nextStage = [1, 2, 3, 4, 5].find((n) => !this.completedStages.has(n)) || 1;
        this.goTo(`stage${nextStage}`);
      });

      document.getElementById("openColoringFromHomeBtn").addEventListener("click", () => {
        window.SoundFX.playClick();
        this.openColoring();
      });

      this.mainEl.querySelectorAll("[data-go-stage]").forEach((card) => {
        card.addEventListener("click", () => {
          const num = Number(card.dataset.goStage);
          if (this.canAccessStage(num)) {
            window.SoundFX.playClick();
            this.goTo(`stage${num}`);
          } else {
            window.SoundFX.playHint();
            this.showToast(`ჯერ წინა ეტაპი დაასრულე! ბიტო გელოდება მე-${num - 1} ეტაპზე 🤖`);
          }
        });
      });
    }

    /* ================= STAGE 1: გაიცანი ბიტო ================= */
    renderStage1() {
      const slide = INTRO_SLIDES[this.s1Index];
      const isLast = this.s1Index === INTRO_SLIDES.length - 1;

      this.mainEl.innerHTML = `
        <section class="stage-screen fade-in">
          <div class="stage-banner">
            <span class="stage-tag">ეტაპი 1 / 5 • ანიმაციური შესავალი</span>
            <h2>🤖 გაიცანი ბიტო</h2>
          </div>

          <div class="intro-card">
            <div class="intro-media">
              <img src="${slide.image}" alt="${slide.imageAlt}" class="story-image" />
              <div class="intro-dots">
                ${INTRO_SLIDES.map(
                  (_, idx) => `<span class="dot ${idx === this.s1Index ? "active" : ""}"></span>`
                ).join("")}
              </div>
            </div>
            <div class="intro-body">
              <span class="badge-pill">${slide.badge}</span>
              <h3>${slide.title}</h3>
              <p class="story-text">${slide.text}</p>
              <div class="tip-box">
                <span>💡</span>
                <span>${slide.tip}</span>
              </div>
              <div class="intro-controls">
                ${
                  this.s1Index > 0
                    ? `<button id="s1PrevBtn" class="btn btn-soft" type="button">⬅️ უკან</button>`
                    : `<span></span>`
                }
                <button id="s1NextBtn" class="btn btn-primary btn-lg" type="button">
                  ${isLast ? "მე-2 ეტაპზე გადასვლა ➡️" : "შემდეგი ➡️"}
                </button>
              </div>
            </div>
          </div>

          ${renderBitoCompanion(slide.mood, slide.text, "normal")}
        </section>
      `;

      const prevBtn = document.getElementById("s1PrevBtn");
      if (prevBtn) {
        prevBtn.addEventListener("click", () => {
          window.SoundFX.playClick();
          this.s1Index--;
          this.renderStage1();
        });
      }

      document.getElementById("s1NextBtn").addEventListener("click", () => {
        if (!isLast) {
          window.SoundFX.playClick();
          this.s1Index++;
          this.renderStage1();
        } else {
          window.SoundFX.playSuccess();
          this.addStar("stage1_done", 2);
          this.completeStage(1);
          this.launchConfetti(40);
          this.goTo("stage2");
        }
      });
    }

    /* ================= STAGE 2: უსაფრთხოა თუ სახიფათო? ================= */
    renderStage2() {
      const q = STAGE2_QUESTIONS[this.s2Index];
      const isLast = this.s2Index === STAGE2_QUESTIONS.length - 1;

      this.mainEl.innerHTML = `
        <section class="stage-screen fade-in">
          <div class="stage-banner">
            <span class="stage-tag">ეტაპი 2 / 5 • კითხვა ${this.s2Index + 1} / ${STAGE2_QUESTIONS.length}</span>
            <h2>⚖️ უსაფრთხოა თუ სახიფათო?</h2>
          </div>

          ${renderBitoCompanion(this.s2Mood, this.s2Speech, this.s2Feedback)}

          <div class="question-card">
            <div class="question-visual">
              <img src="${q.sceneImage}" alt="სიტუაციის ილუსტრაცია" />
              <div class="question-emoji-badge">${q.icon}</div>
            </div>
            <div class="question-content">
              <p class="question-text">${q.situation}</p>

              <div class="binary-choices">
                <button
                  id="choiceSafeBtn"
                  type="button"
                  class="choice-big choice-safe ${this.s2Solved && q.safeIsCorrect ? "is-correct" : ""}"
                  ${this.s2Solved ? "disabled" : ""}
                >
                  <span class="choice-icon">✅</span>
                  <span class="choice-label">უსაფრთხოა!</span>
                </button>
                <button
                  id="choiceDangerBtn"
                  type="button"
                  class="choice-big choice-danger ${this.s2Solved && !q.safeIsCorrect ? "is-correct" : ""}"
                  ${this.s2Solved ? "disabled" : ""}
                >
                  <span class="choice-icon">⚠️</span>
                  <span class="choice-label">სახიფათოა!</span>
                </button>
              </div>

              ${
                this.s2Solved
                  ? `
                <div class="next-row fade-in">
                  <button id="s2NextBtn" type="button" class="btn btn-primary btn-lg">
                    ${isLast ? "მე-3 ეტაპზე გადასვლა: ციფრული მონსტრი ➡️" : "შემდეგი კითხვა ➡️"}
                  </button>
                </div>
              `
                  : ""
              }
            </div>
          </div>
        </section>
      `;

      const handlePick = (pickedSafe, btnEl) => {
        if (this.s2Solved) return;
        const isCorrect = pickedSafe === q.safeIsCorrect;
        if (isCorrect) {
          window.SoundFX.playSuccess();
          this.s2Solved = true;
          this.s2Mood = "cheering";
          this.s2Feedback = "success";
          this.s2Speech = `${randomPraise()} ${q.praise}`;
          this.addStar(q.id, 1);
          this.renderStage2();
        } else {
          window.SoundFX.playHint();
          btnEl.classList.add("shake-wrong");
          this.s2Mood = "hint";
          this.s2Feedback = "hint";
          this.s2Speech = `💡 მინიშნება: ${q.hint} აბა, სცადე მეორე პასუხი!`;
          setTimeout(() => {
            if (this.screen === "stage2") this.renderStage2();
          }, 320);
        }
      };

      const safeBtn = document.getElementById("choiceSafeBtn");
      const dangerBtn = document.getElementById("choiceDangerBtn");
      safeBtn.addEventListener("click", () => handlePick(true, safeBtn));
      dangerBtn.addEventListener("click", () => handlePick(false, dangerBtn));

      const nextBtn = document.getElementById("s2NextBtn");
      if (nextBtn) {
        nextBtn.addEventListener("click", () => {
          window.SoundFX.playClick();
          if (!isLast) {
            this.s2Index++;
            this.s2Solved = false;
            this.s2Mood = "happy";
            this.s2Feedback = "normal";
            this.s2Speech = "კიდევ ერთი ამბავი! აბა, უსაფრთხოა თუ სახიფათო?";
            this.renderStage2();
          } else {
            this.completeStage(2);
            this.launchConfetti(50);
            this.goTo("stage3");
          }
        });
      }
    }

    /* ================= STAGE 3: იპოვე ციფრული მონსტრი ================= */
    renderStage3() {
      const round = STAGE3_ROUNDS[this.s3Index];
      const roundSolved = this.s3CaughtIds.size >= round.targetCount;
      const isLast = this.s3Index === STAGE3_ROUNDS.length - 1;

      this.mainEl.innerHTML = `
        <section class="stage-screen fade-in">
          <div class="stage-banner">
            <span class="stage-tag">ეტაპი 3 / 5 • ${round.title}</span>
            <h2>👾 იპოვე ციფრული მონსტრი</h2>
          </div>

          ${renderBitoCompanion(this.s3Mood, this.s3Speech, this.s3Feedback)}

          <div class="monster-arena">
            <div class="monster-brief">
              <img src="${round.monsterImg}" alt="ციფრული მონსტრი" class="monster-thumb" />
              <div>
                <p class="monster-instruction">${round.instruction}</p>
                <div class="monster-counter">
                  დაჭერილი მონსტრები: <strong>${this.s3CaughtIds.size} / ${round.targetCount}</strong>
                </div>
              </div>
            </div>

            <div class="monster-cards-grid ${round.cards.length === 4 ? "grid-4" : "grid-3"}">
              ${round.cards
                .map((card) => {
                  const caught = this.s3CaughtIds.has(card.id);
                  return `
                  <button
                    type="button"
                    class="action-hunt-card ${caught ? "monster-caught" : ""}"
                    data-card-id="${card.id}"
                    ${caught || roundSolved ? "disabled" : ""}
                  >
                    <div class="hunt-emoji">${caught ? "🛡️💥" : card.emoji}</div>
                    <div class="hunt-text">${card.text}</div>
                    <div class="hunt-footer">
                      ${
                        caught
                          ? `<span class="caught-badge">👾 მონსტრი დაბლოკილია!</span>`
                          : `<span class="tap-hint">დააწკაპუნე, თუ სახიფათოა</span>`
                      }
                    </div>
                  </button>
                `;
                })
                .join("")}
            </div>

            ${
              roundSolved
                ? `
              <div class="next-row fade-in">
                <button id="s3NextBtn" type="button" class="btn btn-primary btn-lg">
                  ${isLast ? "მე-4 ეტაპზე გადასვლა: ძლიერი პაროლი ➡️" : "შემდეგი რაუნდი ➡️"}
                </button>
              </div>
            `
                : ""
            }
          </div>
        </section>
      `;

      this.mainEl.querySelectorAll(".action-hunt-card").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (roundSolved) return;
          const card = round.cards.find((c) => c.id === btn.dataset.cardId);
          if (!card || this.s3CaughtIds.has(card.id)) return;

          if (card.isMonster) {
            window.SoundFX.playMonsterZap();
            this.s3CaughtIds.add(card.id);
            this.addStar(`s3_${card.id}`, 1);
            this.s3Mood = "cheering";
            this.s3Feedback = "success";
            const remaining = round.targetCount - this.s3CaughtIds.size;
            this.s3Speech =
              remaining > 0
                ? `${card.caughtMsg} კიდევ ${remaining} მონსტრი დარჩა, იპოვე!`
                : `${randomPraise()} ${card.caughtMsg}`;
            this.renderStage3();
          } else {
            window.SoundFX.playHint();
            btn.classList.add("shake-wrong");
            this.s3Mood = "hint";
            this.s3Feedback = "hint";
            this.s3Speech = `💡 მინიშნება: ${card.hint}`;
            setTimeout(() => {
              if (this.screen === "stage3") this.renderStage3();
            }, 320);
          }
        });
      });

      const nextBtn = document.getElementById("s3NextBtn");
      if (nextBtn) {
        nextBtn.addEventListener("click", () => {
          window.SoundFX.playClick();
          if (!isLast) {
            this.s3Index++;
            this.s3CaughtIds = new Set();
            this.s3Mood = "thinking";
            this.s3Feedback = "normal";
            this.s3Speech = "ყურადღებით დააკვირდი! სად იმალება შემდეგი ციფრული მონსტრი?";
            this.renderStage3();
          } else {
            this.completeStage(3);
            this.launchConfetti(55);
            this.goTo("stage4");
          }
        });
      }
    }

    /* ================= STAGE 4: ააწყვე ძლიერი პაროლი ================= */
    evaluatePassword() {
      const code = this.pwChars.join("");
      const hasMinLen = code.length >= 6;
      const hasLetter = /[A-Za-z]/.test(code);
      const hasNumber = /[0-9]/.test(code);
      const hasSymbol = /[!@#$*?+&]/.test(code);
      const score = [hasMinLen, hasLetter, hasNumber, hasSymbol].filter(Boolean).length;
      return { code, hasMinLen, hasLetter, hasNumber, hasSymbol, score, isStrong: score === 4 };
    }

    renderStage4() {
      const stats = this.evaluatePassword();
      const strengthLabel =
        stats.score <= 1 ? "სუსტი 😟" : stats.score <= 3 ? "თითქმის მზადაა 🟡" : "სუპერ ძლიერი! 🛡️";
      const strengthPct = (stats.score / 4) * 100;

      this.mainEl.innerHTML = `
        <section class="stage-screen fade-in">
          <div class="stage-banner">
            <span class="stage-tag">ეტაპი 4 / 5 • საიდუმლო სეიფი</span>
            <h2>🔐 ააწყვე ძლიერი პაროლი</h2>
          </div>

          ${renderBitoCompanion(this.s4Mood, this.s4Speech, this.s4Feedback)}

          <div class="password-studio">
            <div class="pw-top-banner">
              <img src="assets/password-world.jpg" alt="ძლიერი პაროლის ილუსტრაცია" class="pw-hero-img" />
              <div class="pw-notice">
                <strong>თამაშის დავალება:</strong> დააწკაპუნე ღილაკებზე და ააწყვე ჯადოსნური კოდი ბიტოს სეიფისთვის!
                <span class="pw-safe-reminder">⚠️ შენი ნამდვილი პაროლი არასდროს გამოიყენო!</span>
              </div>
            </div>

            <div class="pw-display-box">
              <div class="pw-tiles-preview" aria-label="აწყობილი პაროლი">
                ${
                  this.pwChars.length === 0
                    ? `<span class="pw-placeholder">დააჭირე ასოებს, ციფრებსა და სიმბოლოებს...</span>`
                    : this.pwChars
                        .map((ch) => {
                          const cls = /[0-9]/.test(ch) ? "tile-num" : /[A-Za-z]/.test(ch) ? "tile-let" : "tile-sym";
                          return `<span class="pw-picked-tile ${cls}">${ch}</span>`;
                        })
                        .join("")
                }
              </div>
              <div class="pw-edit-btns">
                <button id="pwBackspaceBtn" class="btn btn-soft" type="button" ${this.pwChars.length === 0 || this.s4Solved ? "disabled" : ""}>⌫ წაშლა</button>
                <button id="pwClearBtn" class="btn btn-soft" type="button" ${this.pwChars.length === 0 || this.s4Solved ? "disabled" : ""}>🔄 თავიდან</button>
              </div>
            </div>

            <div class="pw-meter-card">
              <div class="pw-meter-head">
                <span>პაროლის ძალა: <strong>${strengthLabel}</strong></span>
                <span>სიმბოლოები: <strong>${stats.code.length} / 12</strong></span>
              </div>
              <div class="pw-bar-bg">
                <div class="pw-bar-fill score-${stats.score}" style="width: ${strengthPct}%"></div>
              </div>
              <ul class="pw-checklist">
                <li class="${stats.hasMinLen ? "ok" : ""}">${stats.hasMinLen ? "✅" : "⬜"} სულ მცირე 6 ნიშანი</li>
                <li class="${stats.hasLetter ? "ok" : ""}">${stats.hasLetter ? "✅" : "⬜"} ასოები (მაგ: A, K, e)</li>
                <li class="${stats.hasNumber ? "ok" : ""}">${stats.hasNumber ? "✅" : "⬜"} ციფრები (მაგ: 7, 3)</li>
                <li class="${stats.hasSymbol ? "ok" : ""}">${stats.hasSymbol ? "✅" : "⬜"} სიმბოლოები (მაგ: !, #, *)</li>
              </ul>
            </div>

            <div class="pw-trays">
              <div class="pw-tray tray-letters">
                <h3>🔤 ლათინური ასოები</h3>
                <div class="tile-grid">
                  ${PW_LETTERS.map((ch) => `<button type="button" class="pw-tile tile-let" data-add="${ch}" ${this.s4Solved ? "disabled" : ""}>${ch}</button>`).join("")}
                </div>
              </div>
              <div class="pw-tray tray-numbers">
                <h3>🔢 ციფრები</h3>
                <div class="tile-grid">
                  ${PW_NUMBERS.map((ch) => `<button type="button" class="pw-tile tile-num" data-add="${ch}" ${this.s4Solved ? "disabled" : ""}>${ch}</button>`).join("")}
                </div>
              </div>
              <div class="pw-tray tray-symbols">
                <h3>✨ სიმბოლოები</h3>
                <div class="tile-grid">
                  ${PW_SYMBOLS.map((ch) => `<button type="button" class="pw-tile tile-sym" data-add="${ch}" ${this.s4Solved ? "disabled" : ""}>${ch}</button>`).join("")}
                </div>
              </div>
            </div>

            <div class="pw-submit-row">
              ${
                !this.s4Solved
                  ? `<button id="pwCheckBtn" class="btn btn-primary btn-xl" type="button">🔐 შევამოწმოთ ძალა!</button>`
                  : `<button id="s4NextBtn" class="btn btn-primary btn-xl fade-in" type="button">ფინალურ მისიაზე გადასვლა ➡️</button>`
              }
            </div>
          </div>
        </section>
      `;

      this.mainEl.querySelectorAll("[data-add]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (this.s4Solved) return;
          if (this.pwChars.length >= 12) {
            window.SoundFX.playHint();
            this.showToast("12 ნიშანი უკვე საკმარისია! შეამოწმე პაროლი 🔐");
            return;
          }
          window.SoundFX.playClick();
          this.pwChars.push(btn.dataset.add);
          this.renderStage4();
        });
      });

      document.getElementById("pwBackspaceBtn").addEventListener("click", () => {
        window.SoundFX.playClick();
        this.pwChars.pop();
        this.renderStage4();
      });

      document.getElementById("pwClearBtn").addEventListener("click", () => {
        window.SoundFX.playClick();
        this.pwChars = [];
        this.s4Mood = "happy";
        this.s4Feedback = "normal";
        this.s4Speech = "თავიდან ვცადოთ! აირჩიე ასოები, ციფრები და სიმბოლოები.";
        this.renderStage4();
      });

      const checkBtn = document.getElementById("pwCheckBtn");
      if (checkBtn) {
        checkBtn.addEventListener("click", () => {
          const res = this.evaluatePassword();
          if (res.isStrong) {
            window.SoundFX.playSuccess();
            this.s4Solved = true;
            this.s4Mood = "cheering";
            this.s4Feedback = "success";
            this.s4Speech = `${randomPraise()} შენ შექმენი ძლიერი პაროლი (${res.code})! ბიტოს სეიფი საიმედოდ ჩაიკეტა!`;
            this.addStar("stage4_pw", 3);
            this.completeStage(4);
            this.launchConfetti(60);
            this.renderStage4();
          } else {
            window.SoundFX.playHint();
            const missing = [];
            if (!res.hasMinLen) missing.push("სულ მცირე 6 ნიშანი (დაამატე კიდევ)");
            if (!res.hasLetter) missing.push("ასო (მაგ: A ან K)");
            if (!res.hasNumber) missing.push("ციფრი (მაგ: 7 ან 3)");
            if (!res.hasSymbol) missing.push("სიმბოლო (მაგ: ! ან #)");
            this.s4Mood = "hint";
            this.s4Feedback = "hint";
            this.s4Speech = `💡 მინიშნება: პაროლს ჯერ აკლია: ${missing.join(", ")}. დაამატე და კიდევ სცადე!`;
            this.renderStage4();
          }
          const bitoEl = this.mainEl.querySelector(".bito-companion");
          if (bitoEl && window.innerWidth <= 768) {
            bitoEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
          }
        });
      }

      const nextBtn = document.getElementById("s4NextBtn");
      if (nextBtn) {
        nextBtn.addEventListener("click", () => {
          window.SoundFX.playClick();
          this.goTo("stage5");
        });
      }
    }

    /* ================= STAGE 5: ფინალური მისია ================= */
    renderStage5() {
      const q = STAGE5_QUIZ[this.s5Index];
      const isLast = this.s5Index === STAGE5_QUIZ.length - 1;

      this.mainEl.innerHTML = `
        <section class="stage-screen fade-in">
          <div class="stage-banner">
            <span class="stage-tag">ეტაპი 5 / 5 • კითხვა ${this.s5Index + 1} / ${STAGE5_QUIZ.length}</span>
            <h2>🎯 ფინალური მისია</h2>
          </div>

          ${renderBitoCompanion(this.s5Mood, this.s5Speech, this.s5Feedback)}

          <div class="quiz-card">
            <h3 class="quiz-question">${q.question}</h3>
            <div class="quiz-options">
              ${q.options
                .map(
                  (opt, idx) => `
                <button
                  type="button"
                  class="quiz-option-btn ${this.s5Solved && opt.correct ? "is-correct" : ""}"
                  data-opt="${idx}"
                  ${this.s5Solved ? "disabled" : ""}
                >
                  <span class="opt-letter">${["ა", "ბ", "გ"][idx]}</span>
                  <span class="opt-text">${opt.text}</span>
                </button>
              `
                )
                .join("")}
            </div>

            ${
              this.s5Solved
                ? `
              <div class="next-row fade-in">
                <button id="s5NextBtn" type="button" class="btn btn-gold btn-xl">
                  ${isLast ? "🏆 მიიღე კიბერგმირის დიპლომი!" : "შემდეგი კითხვა ➡️"}
                </button>
              </div>
            `
                : ""
            }
          </div>
        </section>
      `;

      this.mainEl.querySelectorAll(".quiz-option-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (this.s5Solved) return;
          const idx = Number(btn.dataset.opt);
          const opt = q.options[idx];
          if (opt.correct) {
            window.SoundFX.playSuccess();
            this.s5Solved = true;
            this.s5Mood = "cheering";
            this.s5Feedback = "success";
            this.s5Speech = `${randomPraise()} ${q.praise}`;
            this.addStar(`s5_${this.s5Index}`, 1);
            if (isLast) {
              this.completeStage(5);
              window.SoundFX.playFanfare();
              this.launchConfetti(90);
            }
            this.renderStage5();
          } else {
            window.SoundFX.playHint();
            btn.classList.add("shake-wrong");
            this.s5Mood = "hint";
            this.s5Feedback = "hint";
            this.s5Speech = `💡 მინიშნება: ${q.hint} აბა, სცადე სხვა პასუხი!`;
            setTimeout(() => {
              if (this.screen === "stage5") this.renderStage5();
            }, 320);
          }
        });
      });

      const nextBtn = document.getElementById("s5NextBtn");
      if (nextBtn) {
        nextBtn.addEventListener("click", () => {
          window.SoundFX.playClick();
          if (!isLast) {
            this.s5Index++;
            this.s5Solved = false;
            this.s5Mood = "hero";
            this.s5Feedback = "normal";
            this.s5Speech = "ძალიან კარგად მიდიხარ! აბა შემდეგი კითხვა:";
            this.renderStage5();
          } else {
            this.goTo("diploma");
          }
        });
      }
    }

    /* ================= DIPLOMA: კიბერგმირის დიპლომი ================= */
    renderDiploma() {
      const hero = HERO_TITLES.find((h) => h.id === this.heroTitleId) || HERO_TITLES[0];
      const theme = DIPLOMA_THEMES.find((t) => t.id === this.diplomaThemeId) || DIPLOMA_THEMES[0];
      const trimmedName = this.playerName.trim();
      const recipientText = trimmedName ? `${hero.icon} ${trimmedName}` : `${hero.icon} ${hero.label}`;

      this.mainEl.innerHTML = `
        <section class="diploma-screen fade-in">
          <div class="section-header-card no-print">
            <div>
              <span class="badge-pill">🏆 გილოცავ! ყველა ეტაპი გავლილია!</span>
              <h1 class="page-title">კიბერგმირის დიპლომი</h1>
              <p class="page-subtitle">
                ჩაწერე შენი სახელი, აირჩიე გმირის ემბლემა და დიპლომის ფერი, შემდეგ კი შეინახე ან დაბეჭდე!
              </p>
            </div>
          </div>

          <div class="diploma-customizer no-print">
            <div class="custom-group">
              <h3>✏️ ჩაწერე შენი სახელი დიპლომისთვის:</h3>
              <input
                id="diplomaNameInput"
                class="name-input"
                type="text"
                maxlength="32"
                placeholder="მაგ: ნინო, გიორგი..."
                value="${escapeHtml(this.playerName)}"
              />
            </div>

            <div class="custom-group">
              <h3>🦸 აირჩიე გმირის წოდება:</h3>
              <div class="chip-row">
                ${HERO_TITLES.map(
                  (h) => `
                  <button type="button" class="custom-chip ${h.id === this.heroTitleId ? "active" : ""}" data-hero="${h.id}">
                    <span>${h.icon}</span><span>${h.label}</span>
                  </button>
                `
                ).join("")}
              </div>
            </div>

            <div class="custom-group">
              <h3>🎨 დიპლომის ფერი:</h3>
              <div class="chip-row">
                ${DIPLOMA_THEMES.map(
                  (t) => `
                  <button type="button" class="custom-chip ${t.id === this.diplomaThemeId ? "active" : ""}" data-theme="${t.id}">
                    <span class="theme-dot" style="background:${t.border}"></span><span>${t.name}</span>
                  </button>
                `
                ).join("")}
              </div>
            </div>
          </div>

          <div class="diploma-card print-area" style="--dip-border:${theme.border}; --dip-bg:${theme.bg}; --dip-accent:${theme.accent};">
            <div class="diploma-inner">
              <div class="diploma-top-row">
                <span class="diploma-seal">🛡️</span>
                <div>
                  <div class="diploma-date">30 ნოემბერი • კომპიუტერული უსაფრთხოების საერთაშორისო დღე</div>
                  <h2 class="diploma-heading">კიბერგმირის დიპლომი</h2>
                </div>
                <span class="diploma-seal">🏆</span>
              </div>

              <div class="diploma-center">
                <div class="diploma-art">
                  <img src="assets/diploma-kid.jpg" alt="კიბერგმირი მოსწავლე" />
                </div>
                <div class="diploma-award-text">
                  <p class="award-intro">ეს საპატიო დიპლომი გადაეცემა პატარა ინტერნეტის მცველს:</p>
                  <div id="diplomaRecipientDisplay" class="award-hero-name">${escapeHtml(recipientText)}</div>
                  <div id="diplomaHeroSub" class="award-hero-sub" style="display:${trimmedName ? "block" : "none"};">
                    წოდება: ${hero.label}
                  </div>
                  <p class="award-desc">
                    რომელმაც წარმატებით დაასრულა თამაშის <strong>„მე ვარ ინტერნეტის მცველი!“</strong> 5-ვე ეტაპი,
                    იცის ძლიერი პაროლის შექმნა, ცნობს ციფრულ მონსტრებს და იცავს უსაფრთხო ინტერნეტის წესებს!
                  </p>
                  <div class="award-stats">
                    <span>⭐ შეგროვებული ვარსკვლავები: <strong>${this.stars}</strong></span>
                    <span>🤖 მთავარი მრჩეველი: <strong>რობოტი ბიტო</strong></span>
                  </div>
                </div>
              </div>

              <div class="diploma-teacher-row">
                <div class="diploma-teacher-block">
                  <span class="teacher-label">👩‍🏫 მასწავლებელი:</span>
                  <span class="teacher-name">სოფიო შენგელია</span>
                </div>
              </div>

              <div class="diploma-footer-row">
                <div class="diploma-bito-stamp">
                  <div class="stamp-circle">🤖 ბიტოს ბეჭედი • 100% დაცულია</div>
                </div>
                <div class="diploma-stars-row">⭐⭐⭐⭐⭐</div>
              </div>
            </div>
          </div>

          <div class="diploma-actions no-print">
            <button id="downloadDiplomaBtn" class="btn btn-primary btn-lg" type="button">💾 დიპლომის ჩამოტვირთვა (PNG)</button>
            <button id="printDiplomaBtn" class="btn btn-gold btn-lg" type="button">🖨️ დიპლომის დაბეჭდვა</button>
            <button id="goColoringFromDiplomaBtn" class="btn btn-secondary btn-lg" type="button">🎨 გასაფერადებლებზე გადასვლა</button>
            <button id="replayGameBtn" class="btn btn-soft btn-lg" type="button">🔄 თამაშის თავიდან თამაში</button>
          </div>
        </section>
      `;

      const dipNameInput = document.getElementById("diplomaNameInput");
      if (dipNameInput) {
        dipNameInput.addEventListener("input", (e) => {
          this.playerName = e.target.value;
          const clean = this.playerName.trim();
          const disp = document.getElementById("diplomaRecipientDisplay");
          const sub = document.getElementById("diplomaHeroSub");
          if (disp) {
            disp.textContent = clean ? `${hero.icon} ${clean}` : `${hero.icon} ${hero.label}`;
          }
          if (sub) {
            sub.style.display = clean ? "block" : "none";
          }
        });
      }

      this.mainEl.querySelectorAll("[data-hero]").forEach((btn) => {
        btn.addEventListener("click", () => {
          window.SoundFX.playClick();
          this.heroTitleId = btn.dataset.hero;
          this.renderDiploma();
        });
      });

      this.mainEl.querySelectorAll("[data-theme]").forEach((btn) => {
        btn.addEventListener("click", () => {
          window.SoundFX.playClick();
          this.diplomaThemeId = btn.dataset.theme;
          this.renderDiploma();
        });
      });

      document.getElementById("printDiplomaBtn").addEventListener("click", () => {
        window.SoundFX.playClick();
        window.print();
      });

      document.getElementById("downloadDiplomaBtn").addEventListener("click", () => {
        window.SoundFX.playSuccess();
        this.exportDiplomaPNG(hero, theme);
      });

      document.getElementById("goColoringFromDiplomaBtn").addEventListener("click", () => {
        window.SoundFX.playClick();
        this.openColoring();
      });

      document.getElementById("replayGameBtn").addEventListener("click", () => {
        window.SoundFX.playClick();
        this.resetGame();
      });
    }

    resetGame() {
      this.stars = 0;
      this.completedStages = new Set();
      this.awardedKeys = new Set();
      this.s1Index = 0;
      this.s2Index = 0;
      this.s2Solved = false;
      this.s2Mood = "happy";
      this.s2Feedback = "normal";
      this.s2Speech = "წაიკითხე ამბავი და აირჩიე: უსაფრთხოა თუ სახიფათო!";
      this.s3Index = 0;
      this.s3CaughtIds = new Set();
      this.s3Mood = "thinking";
      this.s3Feedback = "normal";
      this.s3Speech = "დააკვირდი ეკრანს და იპოვე, სად იმალება ციფრული მონსტრი!";
      this.pwChars = [];
      this.s4Solved = false;
      this.s4Mood = "happy";
      this.s4Feedback = "normal";
      this.s4Speech = "ააწყვე ძლიერი პაროლი ბიტოს სეიფისთვის! გამოიყენე ასოები, ციფრები და სიმბოლოები.";
      this.s5Index = 0;
      this.s5Solved = false;
      this.s5Mood = "hero";
      this.s5Feedback = "normal";
      this.s5Speech = "ფინალური მისია! აირჩიე სწორი პასუხი და მოიპოვე კიბერგმირის დიპლომი!";
      this.goTo("home");
    }

    /**
     * Draws PNG diploma on Canvas — offline-safe, no external fonts needed at export time.
     * Georgian text is embedded via code-points so no encoding issues arise.
     */
    exportDiplomaPNG(hero, theme) {
      const canvas = document.createElement("canvas");
      canvas.width = 1400;
      canvas.height = 980;
      const ctx = canvas.getContext("2d");

      ctx.fillStyle = theme.bg;
      ctx.fillRect(0, 0, 1400, 980);

      ctx.strokeStyle = theme.border;
      ctx.lineWidth = 22;
      ctx.strokeRect(28, 28, 1344, 924);
      ctx.strokeStyle = "#fbbf24";
      ctx.lineWidth = 6;
      ctx.setLineDash([18, 10]);
      ctx.strokeRect(56, 56, 1288, 868);
      ctx.setLineDash([]);

      ctx.textAlign = "center";

      ctx.fillStyle = theme.accent;
      ctx.font = "bold 27px 'Noto Sans Georgian', sans-serif";
      ctx.fillText("30 \u10dc\u10dd\u10d4\u10db\u10d1\u10d4\u10e0\u10d8 \u2022 \u10d9\u10dd\u10db\u10de\u10d8\u10e3\u10e2\u10d4\u10e0\u10e3\u10da\u10d8 \u10e3\u10e1\u10d0\u10e4\u10e0\u10d7\u10ee\u10dd\u10d4\u10d1\u10d8\u10e1 \u10e1\u10d0\u10d4\u10e0\u10d7\u10d0\u10e8\u10dd\u10e0\u10d8\u10e1\u10dd \u10d3\u10e6\u10d4", 700, 128);

      ctx.fillStyle = "#0f172a";
      ctx.font = "900 58px 'Noto Sans Georgian', sans-serif";
      ctx.fillText("\u10d9\u10d8\u10d1\u10d4\u10e0\u10d2\u10db\u10d8\u10e0\u10d8\u10e1 \u10d3\u10d8\u10de\u10da\u10dd\u10db\u10d8", 700, 212);

      ctx.fillStyle = "#334155";
      ctx.font = "600 28px 'Noto Sans Georgian', sans-serif";
      ctx.fillText("\u10d4\u10e1 \u10e1\u10d0\u10de\u10d0\u10e2\u10d8\u10dd \u10d3\u10d8\u10de\u10da\u10dd\u10db\u10d8 \u10d2\u10d0\u10d3\u10d0\u10d4\u10ea\u10d4\u10db\u10d0 \u10de\u10d0\u10e2\u10d0\u10e0\u10d0 \u10d8\u10dc\u10e2\u10d4\u10e0\u10dc\u10d4\u10e2\u10d8\u10e1 \u10db\u10ea\u10d5\u10d4\u10da\u10e1:", 700, 294);

      // Recipient pill
      ctx.fillStyle = "#ffffff";
      ctx.strokeStyle = theme.border;
      ctx.lineWidth = 6;
      const rx = 300, ry = 328, rw = 800, rh = 108, rr = 36;
      ctx.beginPath();
      ctx.moveTo(rx + rr, ry);
      ctx.arcTo(rx + rw, ry, rx + rw, ry + rh, rr);
      ctx.arcTo(rx + rw, ry + rh, rx, ry + rh, rr);
      ctx.arcTo(rx, ry + rh, rx, ry, rr);
      ctx.arcTo(rx, ry, rx + rw, ry, rr);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      const cleanName = this.playerName.trim();
      ctx.fillStyle = theme.accent;
      ctx.font = "900 46px 'Noto Sans Georgian', sans-serif";
      ctx.fillText((cleanName ? hero.icon + " " + cleanName : hero.icon + " " + hero.label), 700, 400);

      let yOff = 460;
      if (cleanName) {
        ctx.fillStyle = "#475569";
        ctx.font = "700 23px 'Noto Sans Georgian', sans-serif";
        ctx.fillText("\u10ec\u10dd\u10d3\u10d4\u10d1\u10d0: " + hero.label, 700, yOff);
        yOff += 48;
      }

      ctx.fillStyle = "#1e293b";
      ctx.font = "600 26px 'Noto Sans Georgian', sans-serif";
      ctx.fillText("\u10ec\u10d0\u10e0\u10db\u10d0\u10e2\u10d4\u10d1\u10d8\u10d7 \u10d3\u10d0\u10d0\u10e1\u10e0\u10e3\u10da\u10d0 \u10d7\u10d0\u10db\u10d0\u10e8\u10d8\u10e1 5-\u10d5\u10d4 \u10d4\u10e2\u10d0\u10de\u10d8,", 700, yOff + 10);
      ctx.fillText("\u10d8\u10ea\u10d8\u10e1 \u10eb\u10da\u10d8\u10d4\u10e0\u10d8 \u10de\u10d0\u10e0\u10dd\u10da\u10d8\u10e1 \u10e8\u10d4\u10e5\u10db\u10dc\u10d0, \u10ea\u10dc\u10dd\u10d1\u10e1 \u10ea\u10d8\u10e4\u10e0\u10e3\u10da \u10db\u10dd\u10dc\u10e1\u10e2\u10e0\u10d4\u10d1\u10e1", 700, yOff + 56);
      ctx.fillText("\u10d3\u10d0 \u10d8\u10ea\u10d0\u10d5\u10e1 \u10e3\u10e1\u10d0\u10e4\u10e0\u10d7\u10ee\u10dd \u10d8\u10dc\u10e2\u10d4\u10e0\u10dc\u10d4\u10e2\u10d8\u10e1 \u10ec\u10d4\u10e1\u10d4\u10d1\u10e1!", 700, yOff + 102);

      // Teacher
      ctx.fillStyle = "#1e293b";
      ctx.font = "bold 29px 'Noto Sans Georgian', sans-serif";
      ctx.fillText("\u10db\u10d0\u10e1\u10ec\u10d0\u10d5\u10da\u10d4\u10d1\u10d4\u10da\u10d8: \u10e1\u10dd\u10e4\u10d8\u10dd \u10e8\u10d4\u10dc\u10d2\u10d4\u10da\u10d8\u10d0", 700, yOff + 160);

      // Stars
      ctx.fillStyle = "#f59e0b";
      ctx.font = "bold 40px sans-serif";
      ctx.fillText("\u2B50 \u2B50 \u2B50 \u2B50 \u2B50", 700, yOff + 220);

      ctx.fillStyle = "#0f172a";
      ctx.font = "bold 24px 'Noto Sans Georgian', sans-serif";
      ctx.fillText("\u10e8\u10d4\u10d2\u10e0\u10dd\u10d5\u10d4\u10d1\u10e3\u10da\u10d8 \u10d5\u10d0\u10e0\u10e1\u10d9\u10d5\u10da\u10d0\u10d5\u10d4\u10d1\u10d8: " + this.stars + "   \u2022   \u10db\u10e0\u10e9\u10d4\u10d5\u10d4\u10da\u10d8: \u10e0\u10dd\u10d1\u10dd\u10e2\u10d8 \u10d1\u10d8\u10e2\u10dd", 700, yOff + 266);

      ctx.fillStyle = theme.accent;
      ctx.font = "bold 20px 'Noto Sans Georgian', sans-serif";
      ctx.fillText("30 \u10dc\u10dd\u10d4\u10db\u10d1\u10d4\u10e0\u10d8 \u2014 \u10d9\u10dd\u10db\u10de\u10d8\u10e3\u10e2\u10d4\u10e0\u10e3\u10da\u10d8 \u10e3\u10e1\u10d0\u10e4\u10e0\u10d7\u10ee\u10dd\u10d4\u10d1\u10d8\u10e1 \u10e1\u10d0\u10d4\u10e0\u10d7\u10d0\u10e8\u10dd\u10e0\u10d8\u10e1\u10dd \u10d3\u10e6\u10d4 \u2022 100% \u10d3\u10d0\u10ea\u10e3\u10da\u10d8\u10d0", 700, yOff + 304);

      const url = canvas.toDataURL("image/png");
      const a = document.createElement("a");
      a.href = url;
      a.download = "kibergmiris-diplomi.png";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
  }

  window.CyberGame = new CyberGuardianGame();
})();
