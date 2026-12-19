// "At the café / restaurant" — a small English topic with its own lesson (notes) and a mixed test.
// Its main subject is "الإنجليزي", so importing it "as is" adds it as a new topic there.

const notes = `1) Can I get…? ⭐
ده أكتر تعبير أنصحك تستخدمه في الكافيهات والمطاعم — طبيعي وشبابي.
• Can I get a coffee, please?
ممكن واحد قهوة، لو سمحت؟
• Can I get an iced Spanish latte?
ممكن واحد آيس سبانش لاتيه؟
💡 قبل iced بنقول an مش a، لأن iced بتبدأ بصوت حرف متحرك.

2) I'll go with…
تعبير شبابي وطبيعي جدًا لما تختار بين كذا حاجة.
• I'll go with the Spanish latte.
هختار السبانش لاتيه.
• I think I'll go with this one.
أعتقد هختار ده.`

const q = (type, text, extra) => ({ category: 'cafe', type, lang: 'en', text, ...extra })

export default {
  name: 'الإنجليزي — في الكافيه والمطعم',
  categories: [
    { key: 'en', name: 'الإنجليزي', icon: '🇬🇧', color: 'sky', parent: null },
    { key: 'cafe', name: 'في الكافيه والمطعم', icon: '☕', color: 'amber', parent: 'en', notes },
  ],
  questions: [
    q('text', 'اكتب بالإنجليزي: «ممكن واحد قهوة، لو سمحت؟»', {
      answer_text: 'Can I get a coffee, please?', accepted: ['Can I have a coffee, please?'],
      explanation: 'Can I get…? أطبع وأشهر طريقة تطلب بيها في الكافيه. وplease في الآخر بتخليها مؤدبة.',
    }),
    q('text', 'اكتب بالإنجليزي: «ممكن واحد آيس سبانش لاتيه؟»', {
      answer_text: 'Can I get an iced Spanish latte?', accepted: ['Can I get an iced Spanish latte, please?'],
      explanation: 'an قبل iced لأنها بتبدأ بصوت حرف متحرك (i).',
    }),
    q('text', 'اكتب بالإنجليزي: «هختار السبانش لاتيه.»', {
      answer_text: "I'll go with the Spanish latte.", accepted: ['I will go with the Spanish latte.'],
      explanation: "I'll go with… = هختار… — بتقولها لما تحسم اختيارك بين كذا حاجة.",
    }),
    q('text', 'اكتب بالإنجليزي: «أعتقد هختار ده.»', {
      answer_text: "I think I'll go with this one.",
      explanation: 'this one = ده (من غير ما تكرر اسم الحاجة).',
    }),
    q('text', 'كمّل الجملة بكلمة واحدة: “Can I ___ an iced Spanish latte?”', {
      answer_text: 'get', explanation: 'Can I get…? = ممكن آخد / ممكن واحد…',
    }),
    q('text', 'كمّل بكلمتين: “I think I’ll ___ ___ this one.”', {
      answer_text: 'go with', explanation: 'go with = يختار / يمشي مع اختيار معين.',
    }),
    q('text', 'كمّل بـ a أو an: “Can I get ___ iced Spanish latte?”', {
      answer_text: 'an', explanation: 'an قبل الكلمات اللي بتبدأ بصوت متحرك: an iced latte, an espresso. وa قبل الساكن: a coffee, a latte.',
    }),
    q('mcq', 'انت في كافيه وعايز تطلب قهوة بطريقة طبيعية ومؤدبة. تقول إيه؟', {
      options: ['Can I get a coffee, please?', 'Give me coffee.', 'I want coffee now.', 'Bring me one coffee.'], answer: 0,
      explanation: 'Give me / I want مش غلط في القواعد، لكنها بتبان حادة. Can I get…, please? هي الأطبع.',
    }),
    q('mcq', 'الكاشير قالك: “Latte or cappuccino?” وانت اخترت اللاتيه. أنسب رد:', {
      options: ["I'll go with the latte.", 'I go the latte.', "I'll choose to latte.", "I'm go with the latte."], answer: 0,
      explanation: "I'll go with + الحاجة اللي اخترتها.",
    }),
    q('truefalse', '“Can I get…?” مناسبة للطلب في الكافيهات والمطاعم.', {
      options: ['صح', 'غلط'], answer: 0, lang: 'ar',
      explanation: 'صح — وهي أكتر تعبير طبيعي وشبابي تستخدمه وانت بتطلب.',
    }),
    q('writing', 'اكتب حوار قصير في كافيه: تطلب مشروب، والكاشير يسألك عن الحجم، وتختار.', {
      keywords: ['Can I get', "I'll go with"],
      answer_text: `Barista: Hi! What can I get for you?
Me: Hi! Can I get an iced Spanish latte, please?
Barista: Sure. Medium or large?
Me: Hmm, I think I'll go with the medium one.
Barista: Anything else?
Me: That's it, thanks!`,
      explanation: 'استخدم التعبيرين: Can I get…? للطلب، وI’ll go with… للاختيار.',
    }),
  ],
}
