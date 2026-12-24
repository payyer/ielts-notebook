// Source: teacher's Google Sheet — LIST 1 (LESSON 1-2)
import presentSimple from '../exercises/present-simple.js';
import presentContinuous from '../exercises/present-continuous.js';

export default {
  id: 'list-1',
  order: 1,
  title: 'List 1: Communication',
  description: 'Lessons 1–2 · Present simple & Present continuous',

  vocabulary: [
    { word: 'verbal communication', type: 'n phr', ipa: '/ˈvɜːbl kəˌmjuːnɪˈkeɪʃn/', meaning: 'giao tiếp bằng lời nói', example: 'Verbal communication is essential in a job interview.' },
    { word: 'non-verbal communication', type: 'n phr', ipa: '/ˌnɒn ˈvɜːbl kəˌmjuːnɪˈkeɪʃn/', meaning: 'giao tiếp phi ngôn ngữ', example: 'Non-verbal communication, such as gestures, says a lot about a person.' },
    { word: 'body language', type: 'n phr', ipa: '/ˈbɒdi ˌlæŋɡwɪdʒ/', meaning: 'ngôn ngữ cơ thể', example: 'Her body language showed that she was nervous.' },
    { word: 'facial expression', type: 'n phr', ipa: '/ˌfeɪʃl ɪkˈspreʃn/', meaning: 'biểu cảm khuôn mặt', example: 'You can often tell how people feel from their facial expressions.' },
    { word: 'gesture', type: 'n', ipa: '/ˈdʒestʃə(r)/', meaning: 'cử chỉ', example: 'He made a friendly gesture to welcome us.' },
    { word: 'posture', type: 'n', ipa: '/ˈpɒstʃə(r)/', meaning: 'tư thế', example: 'Good posture makes you look more confident.' },
    { word: 'eye contact', type: 'n phr', ipa: '/ˈaɪ ˌkɒntækt/', meaning: 'giao tiếp bằng ánh mắt', example: 'Keeping eye contact shows that you are listening.' },
    { word: 'written communication', type: 'n phr', ipa: '/ˌrɪtn kəˌmjuːnɪˈkeɪʃn/', meaning: 'giao tiếp bằng văn bản', example: 'Email is the most common form of written communication at work.' },
    { word: 'digital communication', type: 'n phr', ipa: '/ˌdɪdʒɪtl kəˌmjuːnɪˈkeɪʃn/', meaning: 'giao tiếp kỹ thuật số', example: 'Digital communication lets us talk to people all over the world.' },
    { word: 'face-to-face communication', type: 'n phr', ipa: '/ˌfeɪs tə ˈfeɪs kəˌmjuːnɪˈkeɪʃn/', meaning: 'giao tiếp trực tiếp', example: 'I prefer face-to-face communication because it feels more personal.' },
    { word: 'social media platforms', type: 'n phr', ipa: '/ˌsəʊʃl ˈmiːdiə ˈplætfɔːmz/', meaning: 'các nền tảng mạng xã hội', example: 'Young people spend hours on social media platforms every day.' },
    { word: 'online meeting platforms', type: 'n phr', meaning: 'các nền tảng họp trực tuyến', note: 'e.g. Google Meet, Zoom', example: 'Many companies use online meeting platforms for remote work.' },
    { word: 'messaging apps', type: 'n phr', meaning: 'các ứng dụng nhắn tin', note: 'e.g. Zalo, Messenger', example: 'I usually chat with my family on messaging apps.' },
    {
      word: 'e-commerce platforms / online shopping platforms',
      type: 'n phr',
      meaning: 'các nền tảng mua sắm trực tuyến',
      note: 'e.g. Shopee, TikTok Shop',
      accept: ['e-commerce platforms', 'online shopping platforms'],
      example: 'Online shopping platforms make it easy to compare prices.',
    },
    { word: 'communication barrier', type: 'n phr', ipa: '/kəˌmjuːnɪˈkeɪʃn ˈbæriə(r)/', meaning: 'rào cản giao tiếp', example: 'Cultural differences can create communication barriers.' },
    { word: 'language barrier', type: 'n phr', ipa: '/ˈlæŋɡwɪdʒ ˌbæriə(r)/', meaning: 'rào cản ngôn ngữ', example: 'The language barrier made it hard for him to make friends abroad.' },
    { word: 'express ideas', type: 'v phr', ipa: '/ɪkˈspres aɪˈdɪəz/', meaning: 'diễn đạt ý tưởng', example: 'Reading widely helps you express ideas more clearly.' },
    { word: 'convey a message', type: 'v phr', ipa: '/kənˈveɪ ə ˈmesɪdʒ/', meaning: 'truyền tải thông điệp', example: 'A good advert conveys a message in just a few seconds.' },
    { word: 'misunderstand each other', type: 'v phr', ipa: '/ˌmɪsʌndəˈstænd/', meaning: 'hiểu lầm nhau', example: 'People sometimes misunderstand each other when they text instead of talking.' },
    { word: 'keep in touch with s.o', type: 'v phr', meaning: 'giữ liên lạc', accept: ['keep in touch with someone', 'keep in touch with sb', 'keep in touch'], example: 'I keep in touch with my old classmates through Facebook.' },
    { word: 'lose touch with s.o', type: 'v phr', meaning: 'mất liên lạc', accept: ['lose touch with someone', 'lose touch with sb', 'lose touch'], example: 'I lost touch with many friends after I moved to a new city.' },
    { word: 'interact', type: 'v', ipa: '/ˌɪntərˈækt/', meaning: 'tương tác', example: 'Children learn by interacting with others.' },
    { word: 'communicate effectively', type: 'v phr', ipa: '/kəˈmjuːnɪkeɪt ɪˈfektɪvli/', meaning: 'giao tiếp hiệu quả', example: 'Leaders need to communicate effectively with their team.' },
    { word: 'lack communication skills', type: 'v phr', ipa: '/læk kəˌmjuːnɪˈkeɪʃn skɪlz/', meaning: 'thiếu kỹ năng giao tiếp', example: 'Some graduates lack communication skills, so they struggle in interviews.' },
    { word: 'get on well with s.o', type: 'v phr', meaning: 'hòa hợp với ai', accept: ['get on well with someone', 'get on well with sb', 'get on well with'], example: 'I get on well with all my colleagues.' },
    { word: 'be on the same wavelength', type: 'idiom', meaning: 'cùng tần số / tâm đầu ý hợp', example: 'I get along well with my best friend because we’re always on the same wavelength.' },
    { word: 'break the ice', type: 'idiom', meaning: '"phá băng" / phá vỡ sự ngượng ngùng', example: 'He told a joke to break the ice at the beginning of the meeting.' },
    { word: 'speak one’s mind', type: 'idiom', meaning: 'nói thẳng / nghĩ gì nói nấy', accept: ["speak one's mind", 'speak your mind'], example: 'He is an honest man; he always speaks his mind.' },
  ],

  grammar: [
    {
      id: 'present-simple',
      title: 'Present simple',
      summary: 'Sự thật, thói quen, sở thích/trạng thái và lịch trình cố định.',
      forms: [
        { label: 'Động từ to be: am / is / are', lines: ['(+) S + am/is/are + O', '(–) S + am/is/are + not + O', '(?) Am/Is/Are + S + O?'] },
        { label: 'Động từ thường', lines: ['(+) S + V(s/es) + O', '(–) S + don’t/doesn’t + V + O', '(?) Do/Does + S + V + O?'] },
      ],
      uses: [
        { text: 'Sự thật và chân lý hiển nhiên', example: 'The Sun **rises** in the east.' },
        { text: 'Thói quen hoặc hành động lặp đi lặp lại ở hiện tại', example: 'He usually **gets** up at 5 o’clock.' },
        { text: 'Sở thích, trạng thái hoặc đặc điểm ở hiện tại', example: 'My cousin **doesn’t like** collecting stamps.' },
        { text: 'Lịch trình, thời gian biểu cố định', example: 'The train **leaves** at 7 p.m.' },
      ],
      signalWords: [
        'Trạng từ tần suất: always, usually, often, sometimes, seldom, rarely, never',
        'every day / week / month / year (mỗi ngày / tuần / tháng / năm)',
        'once / twice a week (một / hai lần một tuần)',
        'on Mondays, at weekends ... (vào các ngày thứ Hai, vào cuối tuần ...)',
      ],
      notes: [
        'He / She / It + V-**s/es**: talk → talks, watch → watches, study → studies, have → **has**.',
        'Sau **do/does/don’t/doesn’t** dùng động từ nguyên mẫu: Does she **like** ...? (không phải likes)',
        'Trạng từ tần suất đứng **trước** động từ thường nhưng **sau** be: She **often** texts me. / She **is often** late.',
      ],
      commonMistakes: [
        { wrong: 'He always **speak** his mind.', right: 'He always **speaks** his mind.', why: 'he / she / it → thêm -s/-es.' },
        { wrong: 'She **doesn’t likes** phone calls.', right: 'She **doesn’t like** phone calls.', why: 'Sau doesn’t dùng động từ nguyên mẫu.' },
        { wrong: 'He **always is** late.', right: 'He **is always** late.', why: 'Trạng từ tần suất đứng sau be.' },
      ],
      exercises: presentSimple,
    },
    {
      id: 'present-continuous',
      title: 'Present continuous',
      summary: 'Hành động đang diễn ra **ngay lúc nói / quanh thời điểm hiện tại**, và kế hoạch tương lai **đã sắp xếp**.',
      forms: [
        { lines: ['(+) S + am/is/are + V-ing + O', '(–) S + am/is/are + not + V-ing + O', '(?) Am/Is/Are + S + V-ing + O?'] },
      ],
      uses: [
        { text: 'Hành động đang diễn ra ngay tại thời điểm nói', example: 'He **is doing** his homework now.' },
        { text: 'Hành động diễn ra quanh thời điểm hiện tại, không nhất thiết đúng lúc nói', example: 'I **am reading** an interesting book these days.' },
        { text: 'Kế hoạch đã sắp xếp trong tương lai gần', example: 'We **are meeting** our teacher tomorrow.' },
      ],
      signalWords: [
        'now, right now, at the moment, at present, currently (bây giờ, ngay bây giờ, lúc này, hiện tại)',
        'today / this week / these days (hôm nay / tuần này / dạo này)',
        'Look! / Listen! (Nhìn kìa! / Nghe kìa!)',
      ],
      notes: [
        'Động từ chỉ trạng thái (like, love, hate, know, want, understand, believe, need) thường **không** dùng ở thì tiếp diễn: I **know** (không phải am knowing).',
        'Chính tả: make → mak**ing**, sit → sit**ting**, lie → l**ying**.',
        'Hiện tại đơn = thói quen/sự thật; Hiện tại tiếp diễn = đang xảy ra/tạm thời: She usually **emails** me, but today she **is calling** me.',
      ],
      commonMistakes: [
        { wrong: 'I **am knowing** what you mean.', right: 'I **know** what you mean.', why: '"know" là động từ chỉ trạng thái.' },
        { wrong: 'Look! The baby **sleeps**.', right: 'Look! The baby **is sleeping**.', why: '"Look!" → đang xảy ra ngay lúc này.' },
        { wrong: 'She **working** from home this week.', right: 'She **is working** from home this week.', why: 'Đừng quên am/is/are.' },
      ],
      exercises: presentContinuous,
    },
  ],
};
