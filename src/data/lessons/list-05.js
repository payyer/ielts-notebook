// Source: teacher's Google Sheet — LIST 5 (LESSON 11-12)
import mustHaveToCan from '../exercises/must-have-to-can.js';

export default {
  id: 'list-5',
  order: 5,
  title: 'List 5: Study & Work',
  description: 'Lessons 11–12 · Must / have to / can',

  vocabulary: [
    { word: 'academic performance', type: 'n phr', ipa: '/ˌækəˈdemɪk pəˈfɔːməns/', meaning: 'kết quả học tập', example: 'Students must work hard to improve their academic performance.' },
    { word: 'tuition fees', type: 'n phr', ipa: '/tjuˈɪʃn fiːz/', meaning: 'học phí', example: 'In the UK, international students have to pay high tuition fees.' },
    { word: 'meet a deadline', type: 'v phr', ipa: '/miːt ə ˈdedlaɪn/', meaning: 'hoàn thành đúng hạn', example: 'I have to meet a deadline, so I can’t go out tonight.' },
    { word: 'major', type: 'n', ipa: '/ˈmeɪdʒə(r)/', meaning: 'chuyên ngành', example: 'My major is business administration.' },
    { word: 'qualification', type: 'n', ipa: '/ˌkwɒlɪfɪˈkeɪʃn/', meaning: 'bằng cấp', example: 'You must have a teaching qualification to work at this school.' },
    { word: 'learn by heart', type: 'idiom', meaning: 'học thuộc lòng', example: 'We have to learn these irregular verbs by heart.' },
    { word: 'hit the books', type: 'idiom', meaning: 'học chăm / lao vào học', example: 'I usually hit the books a week before my final exams.' },
    { word: 'pass with flying colours', type: 'idiom', meaning: 'đậu với điểm số cao', accept: ['pass with flying colors'], example: 'She passed the exam with flying colours.' },
    { word: 'salary', type: 'n', ipa: '/ˈsæləri/', meaning: 'lương', example: 'Doctors can earn a high salary in this country.' },
    { word: 'income', type: 'n', ipa: '/ˈɪnkʌm/', meaning: 'thu nhập', example: 'Freelancers don’t have a fixed monthly income.' },
    { word: 'colleague', type: 'n', ipa: '/ˈkɒliːɡ/', meaning: 'đồng nghiệp', example: 'My colleagues can help me when I have too much work.' },
    { word: 'working environment', type: 'n phr', ipa: '/ˈwɜːkɪŋ ɪnˌvaɪrənmənt/', meaning: 'môi trường làm việc', example: 'A friendly working environment is more important to me than a high salary.' },
    { word: 'full-time job', type: 'n phr', ipa: '/ˌfʊl ˈtaɪm dʒɒb/', meaning: 'công việc toàn thời gian', example: 'She has a full-time job, so she can only study at weekends.' },
    { word: 'part-time job', type: 'n phr', ipa: '/ˌpɑːt ˈtaɪm dʒɒb/', meaning: 'công việc bán thời gian', example: 'Many students have part-time jobs to pay their tuition fees.' },
    { word: 'freelance work', type: 'n phr', ipa: '/ˈfriːlɑːns wɜːk/', meaning: 'công việc tự do', example: 'With freelance work, you don’t have to go to an office.' },
    { word: 'work-life balance', type: 'n phr', ipa: '/ˌwɜːk ˈlaɪf ˌbæləns/', meaning: 'cân bằng công việc và cuộc sống', example: 'A good work-life balance can reduce stress.' },
    { word: 'career path', type: 'n phr', ipa: '/kəˈrɪə pɑːθ/', meaning: 'lộ trình nghề nghiệp', example: 'You must think carefully before you choose a career path.' },
    { word: 'apply for a job', type: 'v phr', meaning: 'nộp đơn xin việc', example: 'You have to send a CV when you apply for a job.' },
    { word: 'earn a decent salary', type: 'v phr', ipa: '/ɜːn ə ˈdiːsnt ˈsæləri/', meaning: 'kiếm mức lương khá tốt/ đủ sống', note: 'decent /ˈdiː.sənt/', example: 'Engineers can earn a decent salary in big cities.' },
    { word: 'work under pressure', type: 'v phr', ipa: '/wɜːk ˈʌndə ˈpreʃə(r)/', meaning: 'làm việc dưới áp lực', example: 'Nurses often have to work under pressure.' },
    { word: 'make ends meet', type: 'idiom', meaning: 'kiếm đủ sống', example: 'When I was a university student, I worked part-time to make ends meet.' },
    { word: 'a nine-to-five job', type: 'n phr', meaning: 'công việc giờ hành chính', accept: ['nine-to-five job', 'a 9-to-5 job', '9-to-5 job'], example: 'I don’t want a nine-to-five job; I prefer freelance work.' },
    { word: 'busy as a bee', type: 'idiom', meaning: 'bận rộn', accept: ['as busy as a bee'], example: 'I’m as busy as a bee this week.' },
    {
      word: 'be up to my ears in/with',
      type: 'idiom',
      meaning: 'rất bận / bận ngập đầu',
      note: 'Usually: be up to my / your ears in something',
      accept: ['be up to my ears in', 'up to my ears in', 'be up to my ears', "be up to one's ears in"],
      example: 'I can’t hang out tonight. I’m up to my ears in assignments.',
    },
    { word: 'broaden my horizons', type: 'idiom', ipa: '/ˈbrɔːdn maɪ həˈraɪznz/', meaning: 'mở rộng tầm nhìn, hiểu biết, trải nghiệm', accept: ["broaden one's horizons", 'broaden your horizons'], example: 'I want to travel more to broaden my horizons.' },
  ],

  grammar: [
    {
      id: 'must-have-to-can',
      title: 'Must / have to / can',
      summary: '**must** / **have to** = bắt buộc · **mustn’t** = không được phép · **don’t have to** = không cần thiết · **can** = khả năng, sự cho phép, khả năng xảy ra.',
      forms: [
        { label: 'Must', lines: ['(+) S + must + V', '(–) S + must not (mustn’t) + V', '(?) Must + S + V?'] },
        { label: 'Have to', lines: ['(+) S + have/has to + V', '(–) S + don’t/doesn’t have to + V', '(?) Do/Does + S + have to + V?'] },
        { label: 'Can', lines: ['(+) S + can + V', '(–) S + cannot/can’t + V', '(?) Can + S + V?'] },
      ],
      uses: [
        { text: '**must**: nghĩa vụ mạnh, thường xuất phát từ ý muốn của người nói', example: 'I **must finish** my homework tonight.' },
        { text: '**must**: quy tắc, quy định hoặc yêu cầu', example: 'Students **must wear** uniforms at school.' },
        { text: '⚠️ **mustn’t** = không được phép / bị cấm', example: 'You **mustn’t use** your phone during the exam.' },
        { text: '**have to**: nghĩa vụ do quy định, hoàn cảnh hoặc yếu tố bên ngoài', example: 'I **have to wear** a uniform because it is a school rule.' },
        { text: '⚠️ **don’t / doesn’t have to** = không cần thiết (không bắt buộc)', example: 'You **don’t have to bring** any food.' },
        { text: '**can**: khả năng (có thể làm được)', example: 'Tom **can speak** English very well.' },
        { text: '**can**: xin phép hoặc cho phép', example: '**Can** I **use** your phone?' },
        { text: '**can**: điều có khả năng xảy ra', example: 'It **can be** very cold here in winter.' },
      ],
      notes: [
        'Sau must / have to / can luôn dùng **động từ nguyên mẫu**: must **go** (không phải must to go / must goes).',
        '**must** và **can** không đổi dạng: she **must**, he **can** (không có musts / cans). **have to** thì đổi: he **has to**.',
        'Thêm một ví dụ với have to: She **has to take** the bus because she doesn’t have a car.',
        '**mustn’t** ≠ **don’t have to**: You mustn’t pay = bị cấm trả tiền · You don’t have to pay = miễn phí / không cần trả.',
      ],
      commonMistakes: [
        { wrong: 'She **must to** finish her essay.', right: 'She **must** finish her essay.', why: 'must + động từ nguyên mẫu, không có "to".' },
        { wrong: 'He **cans** speak French.', right: 'He **can** speak French.', why: 'can không bao giờ thêm -s.' },
        { wrong: 'It’s a holiday, so you **mustn’t** go to work.', right: 'It’s a holiday, so you **don’t have to** go to work.', why: 'Không cần thiết → don’t have to. mustn’t nghĩa là bị cấm.' },
      ],
      exercises: mustHaveToCan,
    },
  ],
};
