// Har xarakterning birinchi gapi: suhbat ichida xarakter almashganda va «Ovozini eshitish» bosilganda o'quvchi tilida aytiladi.
// Tayyor matn — AI so'rovi ketmaydi. Murojaat xarakterga mos (server/personas.ts bilan bir xil).
import type { CharacterId, ExplainLang } from './characters';
import { rolePhrases } from './role-phrases';

/** Maqsad tildagi bitta ibora: tekshirilgan ro'yxatdan. */
const TARGET: Record<CharacterId, () => string> = {
  classic: () => rolePhrases().hello.t,
  strict: () => rolePhrases().interviewQ.t,
  examiner: () => rolePhrases().examQ.t,
};

const LINES: Record<CharacterId, Record<ExplainLang, string>> = {
  classic: {
    uz: "Men do'stona ustozingizman. Bemalol gapiring, xatoni birga tuzatamiz.",
    en: "I'm your friendly tutor. Speak freely, we'll fix mistakes together.",
    ru: 'Я ваш дружелюбный наставник. Говорите свободно, ошибки исправим вместе.',
    tr: 'Ben cana yakın öğretmeninizim. Rahatça konuşun, hataları birlikte düzeltiriz.',
    kk: 'Мен сіздің мейірімді ұстазыңызбын. Еркін сөйлеңіз, қатені бірге түзетеміз.',
    ky: 'Мен сиздин боорукер устатыңызмын. Эркин сүйлөңүз, катаны чогуу оңдойбуз.',
    tg: 'Ман устоди меҳрубони шумоям. Озод гап занед, хаторо якҷоя ислоҳ мекунем.',
    ko: '저는 다정한 선생님이에요. 편하게 말해요, 틀린 건 같이 고쳐요.',
    ja: 'やさしい先生です。気楽に話してください。間違いは一緒に直しましょう。',
    zh: '我是你亲切的老师。放心说，错了我们一起改。',
    hi: 'मैं आपका मिलनसार शिक्षक हूँ। खुलकर बोलिए, ग़लतियाँ हम साथ में ठीक करेंगे।',
    id: 'Saya tutor Anda yang ramah. Bicara saja dengan santai, kesalahan kita perbaiki bersama.',
  },
  strict: {
    uz: "Men talabchan ustozman. Javoblaringiz to'liq gap bilan bo'lsin.",
    en: 'I am the demanding tutor. Full sentences only, please.',
    ru: 'Я требовательный наставник. Отвечайте полными предложениями.',
    tr: 'Ben titiz öğretmeninizim. Lütfen tam cümlelerle yanıt verin.',
    kk: 'Мен талапшыл ұстазбын. Толық сөйлеммен жауап беріңіз.',
    ky: 'Мен талапкер устатмын. Толук сүйлөм менен жооп бериңиз.',
    tg: 'Ман устоди серталаб ҳастам. Бо ҷумлаҳои пурра ҷавоб диҳед.',
    ko: '저는 엄격한 선생님입니다. 완전한 문장으로 답해 주세요.',
    ja: '厳しい先生です。完全な文で答えてください。',
    zh: '我是严格的老师。请用完整的句子回答。',
    hi: 'मैं सख़्त शिक्षक हूँ। कृपया पूरे वाक्यों में उत्तर दीजिए।',
    id: 'Saya tutor yang tegas. Jawablah dengan kalimat lengkap.',
  },
  examiner: {
    uz: 'Imtihonni boshlaymiz. Savolga javob bering, keyin baho aytaman.',
    en: "Let's begin the exam. Answer the question, then I'll give you a mark.",
    ru: 'Начинаем экзамен. Ответьте на вопрос, затем я назову оценку.',
    tr: 'Sınava başlıyoruz. Soruyu yanıtlayın, ardından notunuzu söyleyeceğim.',
    kk: 'Емтиханды бастаймыз. Сұраққа жауап беріңіз, содан кейін бағаңызды айтамын.',
    ky: 'Экзаменди баштайбыз. Суроого жооп бериңиз, анан бааңызды айтам.',
    tg: 'Имтиҳонро оғоз мекунем. Ба савол ҷавоб диҳед, баъд баҳоро мегӯям.',
    ko: '시험을 시작하겠습니다. 질문에 답하시면 점수를 말씀드리겠습니다.',
    ja: '試験を始めます。質問に答えてください。そのあと評価をお伝えします。',
    zh: '考试开始。请回答问题，然后我会给出评分。',
    hi: 'परीक्षा शुरू करते हैं। प्रश्न का उत्तर दीजिए, फिर मैं अंक बताऊँगा।',
    id: 'Kita mulai ujiannya. Jawab pertanyaannya, lalu saya sampaikan nilainya.',
  },
};

/** O'quvchi tilidagi tayyor gap va maqsad tildagi bitta ibora. */
export const personaLine = (c: CharacterId, lang: ExplainLang): string => `${LINES[c][lang]} [fr]${TARGET[c]()}[/fr]`;
