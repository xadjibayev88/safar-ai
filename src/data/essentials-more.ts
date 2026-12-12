// «Zarur iboralar» — qo'shimcha mavzular (2026-12-12). Sxema essentials.ts bilan bir xil.
// Matnlar o'zimizniki; yapon iboralarida o'qilishi (romaji) ham bor.
import type { TargetLang } from '../langs';

type Line = readonly [string, string?];
type Topic = { id: string; title: string; icon: string; uz: readonly string[]; lines: Record<TargetLang, readonly Line[]> };

export const ESSENTIALS_MORE: readonly Topic[] = [
  {
    id: 'meet',
    title: 'Tanishuv',
    icon: '👋',
    uz: ['Mening ismim Aziz.', "Men O'zbekistondanman.", 'Men bu yerda ishlayman.', 'Sekinroq gapiring, iltimos.', 'Qaytaring, iltimos.', 'Tushunmadim.'],
    lines: {
      de: [['Ich heiße Aziz.'], ['Ich komme aus Usbekistan.'], ['Ich arbeite hier.'], ['Bitte sprechen Sie langsamer.'], ['Bitte wiederholen Sie.'], ['Ich habe das nicht verstanden.']],
      en: [['My name is Aziz.'], ["I'm from Uzbekistan."], ['I work here.'], ['Please speak more slowly.'], ['Could you repeat that, please?'], ["I didn't understand."]],
      fr: [["Je m'appelle Aziz."], ["Je viens d'Ouzbékistan."], ['Je travaille ici.'], ['Parlez plus lentement, s\'il vous plaît.'], ["Répétez, s'il vous plaît."], ["Je n'ai pas compris."]],
      ru: [['Меня зовут Азиз.'], ['Я из Узбекистана.'], ['Я здесь работаю.'], ['Говорите медленнее, пожалуйста.'], ['Повторите, пожалуйста.'], ['Я не понял.']],
      ja: [['アジズと申します。', 'ajizu to mōshimasu'], ['ウズベキスタンから来ました。', 'uzubekisutan kara kimashita'], ['ここで働いています。', 'koko de hataraite imasu'], ['もう少しゆっくり話してください。', 'mō sukoshi yukkuri hanashite kudasai'], ['もう一度お願いします。', 'mō ichido onegai shimasu'], ['わかりませんでした。', 'wakarimasen deshita']],
      pl: [['Mam na imię Aziz.'], ['Jestem z Uzbekistanu.'], ['Pracuję tutaj.'], ['Proszę mówić wolniej.'], ['Proszę powtórzyć.'], ['Nie zrozumiałem.']],
    },
  },
  {
    id: 'shop',
    title: "Do'konda",
    icon: '🛒',
    uz: ['Bu qancha turadi?', 'Kartadan to\'lasam bo\'ladimi?', 'Menga chek kerak.', 'Sumka kerak emas.', 'Non qayerda?', 'Buni qaytarmoqchiman.'],
    lines: {
      de: [['Wie viel kostet das?'], ['Kann ich mit Karte zahlen?'], ['Ich brauche den Kassenbon.'], ['Ich brauche keine Tüte.'], ['Wo ist das Brot?'], ['Ich möchte das zurückgeben.']],
      en: [['How much is this?'], ['Can I pay by card?'], ['I need the receipt.'], ["I don't need a bag."], ['Where is the bread?'], ["I'd like to return this."]],
      fr: [['Combien ça coûte ?'], ['Je peux payer par carte ?'], ["J'ai besoin du ticket de caisse."], ["Je n'ai pas besoin de sac."], ['Où est le pain ?'], ['Je voudrais rendre ceci.']],
      ru: [['Сколько это стоит?'], ['Можно оплатить картой?'], ['Мне нужен чек.'], ['Пакет не нужен.'], ['Где хлеб?'], ['Я хочу это вернуть.']],
      ja: [['これはいくらですか。', 'kore wa ikura desu ka'], ['カードで払えますか。', 'kādo de haraemasu ka'], ['レシートをください。', 'reshīto o kudasai'], ['袋はいりません。', 'fukuro wa irimasen'], ['パンはどこですか。', 'pan wa doko desu ka'], ['これを返品したいです。', 'kore o henpin shitai desu']],
      pl: [['Ile to kosztuje?'], ['Czy mogę zapłacić kartą?'], ['Poproszę paragon.'], ['Nie potrzebuję torby.'], ['Gdzie jest chleb?'], ['Chcę to zwrócić.']],
    },
  },
  {
    id: 'pharmacy',
    title: 'Dorixonada',
    icon: '💊',
    uz: ["Boshim og'riyapti, dori kerak.", 'Bu dorini retseptsiz olsa bo\'ladimi?', 'Kuniga necha marta ichaman?', 'Ovqatdan oldin yoki keyinmi?', 'Menda retsept bor.', 'Yaqin atrofda dorixona bormi?'],
    lines: {
      de: [['Ich habe Kopfschmerzen und brauche ein Medikament.'], ['Bekomme ich das ohne Rezept?'], ['Wie oft am Tag soll ich es nehmen?'], ['Vor oder nach dem Essen?'], ['Ich habe ein Rezept.'], ['Gibt es hier in der Nähe eine Apotheke?']],
      en: [['I have a headache and need some medicine.'], ['Can I get this without a prescription?'], ['How many times a day should I take it?'], ['Before or after meals?'], ['I have a prescription.'], ['Is there a pharmacy nearby?']],
      fr: [["J'ai mal à la tête, il me faut un médicament."], ['Je peux l\'avoir sans ordonnance ?'], ['Combien de fois par jour ?'], ['Avant ou après le repas ?'], ["J'ai une ordonnance."], ['Il y a une pharmacie près d\'ici ?']],
      ru: [['У меня болит голова, нужно лекарство.'], ['Это можно купить без рецепта?'], ['Сколько раз в день принимать?'], ['До еды или после?'], ['У меня есть рецепт.'], ['Здесь рядом есть аптека?']],
      ja: [['頭が痛いので、薬がほしいです。', 'atama ga itai node, kusuri ga hoshii desu'], ['処方箋なしで買えますか。', 'shohōsen nashi de kaemasu ka'], ['一日何回飲みますか。', 'ichinichi nankai nomimasu ka'], ['食前ですか、食後ですか。', 'shokuzen desu ka, shokugo desu ka'], ['処方箋があります。', 'shohōsen ga arimasu'], ['近くに薬局はありますか。', 'chikaku ni yakkyoku wa arimasu ka']],
      pl: [['Boli mnie głowa, potrzebuję leku.'], ['Czy mogę to kupić bez recepty?'], ['Ile razy dziennie mam to brać?'], ['Przed jedzeniem czy po?'], ['Mam receptę.'], ['Czy w pobliżu jest apteka?']],
    },
  },
  {
    id: 'transport',
    title: 'Transport',
    icon: '🚌',
    uz: ['Vokzalga qanday boraman?', 'Bitta chipta, iltimos.', 'Bu avtobus markazga boradimi?', 'Qaysi bekatda tushishim kerak?', 'Taksi chaqirib bera olasizmi?', 'Poyezd qachon jo\'naydi?'],
    lines: {
      de: [['Wie komme ich zum Bahnhof?'], ['Eine Fahrkarte, bitte.'], ['Fährt dieser Bus ins Zentrum?'], ['An welcher Haltestelle muss ich aussteigen?'], ['Können Sie mir ein Taxi rufen?'], ['Wann fährt der Zug ab?']],
      en: [['How do I get to the station?'], ['One ticket, please.'], ['Does this bus go to the centre?'], ['Which stop do I get off at?'], ['Could you call me a taxi?'], ['When does the train leave?']],
      fr: [['Comment aller à la gare ?'], ["Un billet, s'il vous plaît."], ['Ce bus va au centre ?'], ['À quel arrêt je dois descendre ?'], ['Vous pouvez m\'appeler un taxi ?'], ['Le train part à quelle heure ?']],
      ru: [['Как доехать до вокзала?'], ['Один билет, пожалуйста.'], ['Этот автобус идёт в центр?'], ['На какой остановке мне выходить?'], ['Можете вызвать мне такси?'], ['Когда отправляется поезд?']],
      ja: [['駅までどうやって行きますか。', 'eki made dō yatte ikimasu ka'], ['切符を一枚ください。', 'kippu o ichimai kudasai'], ['このバスは中心部に行きますか。', 'kono basu wa chūshinbu ni ikimasu ka'], ['どのバス停で降りればいいですか。', 'dono basutei de orireba ii desu ka'], ['タクシーを呼んでもらえますか。', 'takushī o yonde moraemasu ka'], ['電車は何時に出ますか。', 'densha wa nanji ni demasu ka']],
      pl: [['Jak dojechać na dworzec?'], ['Poproszę jeden bilet.'], ['Czy ten autobus jedzie do centrum?'], ['Na którym przystanku mam wysiąść?'], ['Czy może pan zamówić mi taksówkę?'], ['Kiedy odjeżdża pociąg?']],
    },
  },
  {
    id: 'office',
    title: 'Davlat idorasida',
    icon: '🏛️',
    uz: ['Men qabulga yozilmoqchiman.', 'Qaysi hujjatlar kerak?', 'Bu shaklni to\'ldirishga yordam bera olasizmi?', 'Navbat qayerda olinadi?', 'Javob qachon tayyor bo\'ladi?', 'Menga bu haqda yozma tasdiq kerak.'],
    lines: {
      de: [['Ich möchte einen Termin vereinbaren.'], ['Welche Unterlagen brauche ich?'], ['Können Sie mir beim Ausfüllen helfen?'], ['Wo bekomme ich eine Wartenummer?'], ['Wann ist die Antwort fertig?'], ['Ich brauche eine schriftliche Bestätigung.']],
      en: [["I'd like to book an appointment."], ['Which documents do I need?'], ['Could you help me fill in this form?'], ['Where do I get a queue number?'], ['When will the answer be ready?'], ['I need a written confirmation.']],
      fr: [['Je voudrais prendre rendez-vous.'], ['Quels documents faut-il ?'], ['Vous pouvez m\'aider à remplir ce formulaire ?'], ['Où prend-on un ticket ?'], ['Quand la réponse sera-t-elle prête ?'], ["J'ai besoin d'une confirmation écrite."]],
      ru: [['Я хочу записаться на приём.'], ['Какие документы нужны?'], ['Помогите, пожалуйста, заполнить форму.'], ['Где взять талон в очередь?'], ['Когда будет готов ответ?'], ['Мне нужно письменное подтверждение.']],
      ja: [['予約をしたいです。', 'yoyaku o shitai desu'], ['どんな書類が必要ですか。', 'donna shorui ga hitsuyō desu ka'], ['この用紙の記入を手伝ってもらえますか。', 'kono yōshi no kinyū o tetsudatte moraemasu ka'], ['番号札はどこで取りますか。', 'bangōfuda wa doko de torimasu ka'], ['結果はいつ出ますか。', 'kekka wa itsu demasu ka'], ['書面で確認をいただけますか。', 'shomen de kakunin o itadakemasu ka']],
      pl: [['Chciałbym umówić wizytę.'], ['Jakie dokumenty są potrzebne?'], ['Czy pomoże mi pan wypełnić formularz?'], ['Gdzie pobrać numerek?'], ['Kiedy będzie odpowiedź?'], ['Potrzebuję pisemnego potwierdzenia.']],
    },
  },
  {
    id: 'safety',
    title: 'Ishda xavfsizlik',
    icon: '🦺',
    uz: ['Bu xavfli emasmi?', 'Menga himoya kiyimi kerak.', 'Men jarohat oldim.', 'Bu mashinani qanday ishlatishni bilmayman.', "Birinchi yordam qutisi qayerda?", "Bugun haddan tashqari ko'p ishladim."],
    lines: {
      de: [['Ist das nicht gefährlich?'], ['Ich brauche Schutzkleidung.'], ['Ich habe mich verletzt.'], ['Ich weiß nicht, wie man diese Maschine bedient.'], ['Wo ist der Verbandskasten?'], ['Ich habe heute viel zu lange gearbeitet.']],
      en: [["Isn't this dangerous?"], ['I need protective clothing.'], ["I've hurt myself."], ["I don't know how to use this machine."], ['Where is the first-aid kit?'], ["I've worked far too long today."]],
      fr: [["Ce n'est pas dangereux ?"], ["J'ai besoin de vêtements de protection."], ['Je me suis blessé.'], ['Je ne sais pas utiliser cette machine.'], ['Où est la trousse de secours ?'], ["J'ai beaucoup trop travaillé aujourd'hui."]],
      ru: [['Это не опасно?'], ['Мне нужна спецодежда.'], ['Я получил травму.'], ['Я не знаю, как работать на этом станке.'], ['Где аптечка?'], ['Сегодня я работал слишком долго.']],
      ja: [['これは危なくないですか。', 'kore wa abunakunai desu ka'], ['防護服が必要です。', 'bōgofuku ga hitsuyō desu'], ['けがをしました。', 'kega o shimashita'], ['この機械の使い方がわかりません。', 'kono kikai no tsukaikata ga wakarimasen'], ['救急箱はどこですか。', 'kyūkyūbako wa doko desu ka'], ['今日は働きすぎました。', 'kyō wa hatarakisugimashita']],
      pl: [['Czy to nie jest niebezpieczne?'], ['Potrzebuję odzieży ochronnej.'], ['Zraniłem się.'], ['Nie wiem, jak obsługiwać tę maszynę.'], ['Gdzie jest apteczka?'], ['Dziś pracowałem o wiele za długo.']],
    },
  },
  {
    id: 'school',
    title: 'Bola va maktab',
    icon: '🎒',
    uz: ['Farzandimni maktabga yozdirmoqchiman.', "Bog'chada joy bormi?", "Farzandim kasal, bugun kelmaydi.", "O'qituvchi bilan gaplashsam bo'ladimi?", 'Darslar soat nechada tugaydi?', "Farzandimga til kursi bormi?"],
    lines: {
      de: [['Ich möchte mein Kind in der Schule anmelden.'], ['Gibt es einen Kitaplatz?'], ['Mein Kind ist krank und kommt heute nicht.'], ['Kann ich mit der Lehrerin sprechen?'], ['Wann ist der Unterricht zu Ende?'], ['Gibt es einen Sprachkurs für mein Kind?']],
      en: [["I'd like to enrol my child in school."], ['Is there a place at the nursery?'], ["My child is ill and won't come today."], ['Can I speak to the teacher?'], ['What time do lessons finish?'], ['Is there a language course for my child?']],
      fr: [['Je voudrais inscrire mon enfant à l\'école.'], ['Y a-t-il une place en crèche ?'], ['Mon enfant est malade, il ne viendra pas aujourd\'hui.'], ['Je peux parler à l\'enseignant ?'], ['À quelle heure finissent les cours ?'], ['Y a-t-il un cours de langue pour mon enfant ?']],
      ru: [['Я хочу записать ребёнка в школу.'], ['В детском саду есть место?'], ['Мой ребёнок болеет, сегодня не придёт.'], ['Можно поговорить с учителем?'], ['Во сколько заканчиваются уроки?'], ['Есть языковые курсы для ребёнка?']],
      ja: [['子どもを学校に入学させたいです。', 'kodomo o gakkō ni nyūgaku sasetai desu'], ['保育園に空きはありますか。', 'hoikuen ni aki wa arimasu ka'], ['子どもが病気なので今日は休みます。', 'kodomo ga byōki na node kyō wa yasumimasu'], ['先生とお話しできますか。', 'sensei to ohanashi dekimasu ka'], ['授業は何時に終わりますか。', 'jugyō wa nanji ni owarimasu ka'], ['子ども向けの日本語教室はありますか。', 'kodomo muke no nihongo kyōshitsu wa arimasu ka']],
      pl: [['Chcę zapisać dziecko do szkoły.'], ['Czy jest miejsce w przedszkolu?'], ['Moje dziecko jest chore i dziś nie przyjdzie.'], ['Czy mogę porozmawiać z nauczycielem?'], ['O której kończą się lekcje?'], ['Czy jest kurs języka dla mojego dziecka?']],
    },
  },
  {
    id: 'phone',
    title: 'Telefon va internet',
    icon: '📱',
    uz: ['Menga SIM-karta kerak.', 'Oylik tarif qancha?', 'Wi-Fi paroli qanday?', 'Telefonimni zaryad qilsam bo\'ladimi?', 'Internet ishlamayapti.', 'Raqamingizni yozib bering.'],
    lines: {
      de: [['Ich brauche eine SIM-Karte.'], ['Wie viel kostet der Monatstarif?'], ['Wie ist das WLAN-Passwort?'], ['Darf ich mein Handy aufladen?'], ['Das Internet funktioniert nicht.'], ['Schreiben Sie mir bitte Ihre Nummer auf.']],
      en: [['I need a SIM card.'], ['How much is the monthly plan?'], ["What's the Wi-Fi password?"], ['Can I charge my phone?'], ["The internet isn't working."], ['Please write down your number for me.']],
      fr: [["J'ai besoin d'une carte SIM."], ['Combien coûte le forfait mensuel ?'], ['Quel est le mot de passe du Wi-Fi ?'], ['Je peux charger mon téléphone ?'], ['Internet ne marche pas.'], ['Écrivez-moi votre numéro, s\'il vous plaît.']],
      ru: [['Мне нужна SIM-карта.'], ['Сколько стоит месячный тариф?'], ['Какой пароль от Wi-Fi?'], ['Можно зарядить телефон?'], ['Интернет не работает.'], ['Запишите мне, пожалуйста, ваш номер.']],
      ja: [['SIMカードがほしいです。', 'shimu kādo ga hoshii desu'], ['月額プランはいくらですか。', 'getsugaku puran wa ikura desu ka'], ['Wi-Fiのパスワードは何ですか。', 'waifai no pasuwādo wa nan desu ka'], ['スマホを充電してもいいですか。', 'sumaho o jūden shite mo ii desu ka'], ['インターネットがつながりません。', 'intānetto ga tsunagarimasen'], ['電話番号を書いてもらえますか。', 'denwa bangō o kaite moraemasu ka']],
      pl: [['Potrzebuję karty SIM.'], ['Ile kosztuje abonament miesięczny?'], ['Jakie jest hasło do Wi-Fi?'], ['Czy mogę naładować telefon?'], ['Internet nie działa.'], ['Proszę zapisać mi swój numer.']],
    },
  },
];
