const listeningData = {
  beginner: [
    {
      id: "b1",
      title: "A Day in the Park",
      difficulty: "初级",
      sentences: [
        "Last Sunday, I went to the park near my home.",
        "The weather was perfect, with blue skies and warm sunshine.",
        "Many families were there, enjoying their weekend together.",
        "Children were playing on the grass while their parents watched.",
        "I sat on a bench and read my favorite book for two hours.",
        "It was such a relaxing and peaceful afternoon.",
      ],
      sentencesCn: [
        "上周日，我去了家附近的公园。",
        "天气非常好，蓝天白云，阳光温暖。",
        "许多家庭都在那里，一起享受周末时光。",
        "孩子们在草地上玩耍，父母在一旁看着。",
        "我坐在长椅上，读了两个小时最喜欢的书。",
        "这是一个如此放松和平静的下午。",
      ],
      vocab: [
        { word: "perfect", meaning: "完美的" },
        { word: "sunshine", meaning: "阳光" },
        { word: "bench", meaning: "长椅" },
        { word: "relaxing", meaning: "令人放松的" },
        { word: "peaceful", meaning: "平静的" },
      ],
      phrases: [
        { phrase: "near my home", meaning: "在我家附近" },
        { phrase: "such a relaxing afternoon", meaning: "如此放松的一个下午" },
      ],
      questions: [
        {
          question: "What was the weather like that day?",
          options: ["Rainy and cold", "Perfect with blue skies", "Cloudy with strong wind", "Snowy and freezing"],
          answer: 1,
          explanation: "原文提到 'The weather was perfect, with blue skies and warm sunshine'，说明天气非常好。",
        },
        {
          question: "Where did the speaker sit in the park?",
          options: ["On the grass", "On a bench", "Under a tree", "Near the lake"],
          answer: 1,
          explanation: "原文提到 'I sat on a bench'，说话者坐在长椅上。",
        },
        {
          question: "How long did the speaker read in the park?",
          options: ["Half an hour", "One hour", "Two hours", "The whole afternoon"],
          answer: 2,
          explanation: "原文提到 'read my favorite book for two hours'，读了两个小时书。",
        },
      ],
    },
    {
      id: "b2",
      title: "My Morning Routine",
      difficulty: "初级",
      sentences: [
        "Every morning, I wake up at six thirty.",
        "The first thing I do is drink a glass of warm water.",
        "Then I go for a short jog around my neighborhood.",
        "After that, I take a shower and prepare breakfast.",
        "I usually have bread, eggs, and a cup of milk.",
        "By eight o'clock, I am ready to start my day.",
      ],
      sentencesCn: [
        "每天早上，我六点半起床。",
        "我做的第一件事是喝一杯温水。",
        "然后我在小区里跑一小段步。",
        "之后我洗个澡，准备早餐。",
        "我通常吃面包、鸡蛋和一杯牛奶。",
        "到八点的时候，我已经准备好开始新的一天了。",
      ],
      vocab: [
        { word: "routine", meaning: "日常习惯" },
        { word: "neighborhood", meaning: "社区" },
        { word: "prepare", meaning: "准备" },
      ],
      phrases: [
        { phrase: "the first thing I do", meaning: "我做的第一件事" },
        { phrase: "by eight o'clock", meaning: "到八点为止" },
      ],
      questions: [
        {
          question: "What time does the speaker wake up?",
          options: ["Six o'clock", "Six thirty", "Seven o'clock", "Seven thirty"],
          answer: 1,
          explanation: "原文开头提到 'I wake up at six thirty'，六点半起床。",
        },
        {
          question: "What does the speaker do first after waking up?",
          options: ["Go jogging", "Take a shower", "Drink warm water", "Prepare breakfast"],
          answer: 2,
          explanation: "原文说 'The first thing I do is drink a glass of warm water'，第一件事是喝温水。",
        },
        {
          question: "What does the speaker usually eat for breakfast?",
          options: ["Rice and vegetables", "Bread, eggs, and milk", "Fruit and yogurt", "Noodles and soup"],
          answer: 1,
          explanation: "原文提到 'I usually have bread, eggs, and a cup of milk'。",
        },
      ],
    },
  ],
  intermediate: [
    {
      id: "m1",
      title: "The Story of a Small Business",
      difficulty: "中级",
      sentences: [
        "Three years ago, Sarah started a small bakery in her hometown.",
        "At first, she only sold bread and simple cakes to her neighbors.",
        "However, her delicious recipes quickly attracted more and more customers.",
        "Within six months, the small bakery became the most popular one in town.",
        "Sarah decided to expand her business by hiring two assistants.",
        "She also started offering coffee and breakfast sandwiches.",
        "Today, her bakery serves over two hundred customers every single day.",
        "Sarah believes that passion and hard work are the secrets to success.",
      ],
      sentencesCn: [
        "三年前，Sarah 在她的家乡开了一家小面包店。",
        "起初，她只卖面包和简单的蛋糕给邻居们。",
        "然而，她的美味食谱很快吸引了越来越多的顾客。",
        "六个月内，这家小面包店就成了镇上最受欢迎的店。",
        "Sarah 决定扩大业务，雇了两名助手。",
        "她开始供应咖啡和早餐三明治。",
        "如今，她的面包店每天服务超过两百名顾客。",
        "Sarah 相信，热情和努力工作是成功的秘诀。",
      ],
      vocab: [
        { word: "bakery", meaning: "面包店" },
        { word: "attract", meaning: "吸引" },
        { word: "expand", meaning: "扩展" },
        { word: "assistant", meaning: "助手" },
        { word: "passion", meaning: "热情" },
      ],
      phrases: [
        { phrase: "at first", meaning: "起初" },
        { phrase: "within six months", meaning: "在六个月内" },
        { phrase: "more and more", meaning: "越来越多的" },
      ],
      questions: [
        {
          question: "What kind of business did Sarah start?",
          options: ["A coffee shop", "A bakery", "A bookshop", "A restaurant"],
          answer: 1,
          explanation: "原文开头提到 'Sarah started a small bakery'，她开了一家面包店。",
        },
        {
          question: "How long did it take for the bakery to become the most popular in town?",
          options: ["Three months", "Six months", "One year", "Two years"],
          answer: 1,
          explanation: "原文提到 'Within six months, the small bakery became the most popular one in town'。",
        },
        {
          question: "What does Sarah believe is the key to success?",
          options: ["Luck and timing", "Money and investment", "Passion and hard work", "Location and price"],
          answer: 2,
          explanation: "原文最后说 'Sarah believes that passion and hard work are the secrets to success'。",
        },
      ],
    },
    {
      id: "m2",
      title: "Climate Change and Our Future",
      difficulty: "中级",
      sentences: [
        "Climate change is one of the greatest challenges facing humanity today.",
        "Scientists have warned that global temperatures are rising at an alarming rate.",
        "This warming is mainly caused by the burning of fossil fuels.",
        "The effects include rising sea levels and more extreme weather events.",
        "Many countries are now working together to reduce carbon emissions.",
        "Switching to renewable energy sources like solar and wind power is crucial.",
        "Every individual can also contribute by making small changes in their daily lives.",
      ],
      sentencesCn: [
        "气候变化是当今人类面临的最大挑战之一。",
        "科学家警告说，全球气温正以惊人的速度上升。",
        "这种变暖主要是由化石燃料的燃烧引起的。",
        "其影响包括海平面上升和更极端的天气事件。",
        "许多国家正在共同努力减少碳排放。",
        "转向太阳能和风能等可再生能源至关重要。",
        "每个人也可以通过改变日常生活中的小事来做出贡献。",
      ],
      vocab: [
        { word: "climate", meaning: "气候" },
        { word: "humanity", meaning: "人类" },
        { word: "fossil fuels", meaning: "化石燃料" },
        { word: "emissions", meaning: "排放" },
        { word: "renewable", meaning: "可再生的" },
        { word: "crucial", meaning: "至关重要的" },
      ],
      phrases: [
        { phrase: "one of the greatest challenges", meaning: "最大的挑战之一" },
        { phrase: "at an alarming rate", meaning: "以惊人的速度" },
        { phrase: "work together", meaning: "共同努力" },
      ],
      questions: [
        {
          question: "What is mainly causing global warming according to the passage?",
          options: ["Volcanic eruptions", "The burning of fossil fuels", "Deforestation", "Ocean pollution"],
          answer: 1,
          explanation: "原文提到 'This warming is mainly caused by the burning of fossil fuels'。",
        },
        {
          question: "Which renewable energy sources are mentioned?",
          options: ["Nuclear and hydro power", "Solar and wind power", "Coal and natural gas", "Geothermal and biomass"],
          answer: 1,
          explanation: "原文提到 'renewable energy sources like solar and wind power'，即太阳能和风能。",
        },
        {
          question: "What can individuals do about climate change?",
          options: ["Move to other planets", "Make small changes in daily life", "Stop using electricity", "Ignore the problem"],
          answer: 1,
          explanation: "原文说 'Every individual can also contribute by making small changes in their daily lives'。",
        },
      ],
    },
  ],
  advanced: [
    {
      id: "a1",
      title: "The Philosophy of Happiness",
      difficulty: "高级",
      sentences: [
        "Throughout history, philosophers have debated the true nature of happiness.",
        "Some argue that happiness comes from material wealth and personal achievements.",
        "Others believe that genuine happiness is found in meaningful relationships.",
        "Modern psychology research suggests that both perspectives contain some truth.",
        "Studies show that once basic needs are met, additional wealth contributes little to well-being.",
        "What truly matters is having a sense of purpose and strong social connections.",
        "Interestingly, people who focus on helping others tend to report higher levels of life satisfaction.",
        "Perhaps the secret to happiness lies not in pursuing it directly, but in living a life of contribution.",
      ],
      sentencesCn: [
        "纵观历史，哲学家们一直在争论幸福的真正本质。",
        "有人认为幸福来自于物质财富和个人成就。",
        "另一些人则相信，真正的幸福存在于有意义的人际关系中。",
        "现代心理学研究表明，这两种观点都有一定的道理。",
        "研究表明，一旦基本需求得到满足，额外的财富对幸福感的贡献很小。",
        "真正重要的是拥有目标感和强大的社交关系。",
        "有趣的是，专注于帮助他人的人往往报告更高的生活满意度。",
        "也许幸福的秘诀不在于直接追求它，而在于过一种有所贡献的生活。",
      ],
      vocab: [
        { word: "philosopher", meaning: "哲学家" },
        { word: "genuine", meaning: "真正的" },
        { word: "perspective", meaning: "观点" },
        { word: "well-being", meaning: "幸福感" },
        { word: "satisfaction", meaning: "满足感" },
        { word: "contribution", meaning: "贡献" },
      ],
      phrases: [
        { phrase: "throughout history", meaning: "纵观历史" },
        { phrase: "basic needs are met", meaning: "基本需求得到满足" },
        { phrase: "a sense of purpose", meaning: "目标感" },
      ],
      questions: [
        {
          question: "What do some people believe happiness comes from?",
          options: ["Good health and long life", "Material wealth and achievements", "Travel and adventure", "Fame and popularity"],
          answer: 1,
          explanation: "原文提到 'Some argue that happiness comes from material wealth and personal achievements'。",
        },
        {
          question: "What does modern psychology research suggest?",
          options: ["Money is the only source of happiness", "Happiness is impossible to study", "Both perspectives contain some truth", "Relationships don't affect happiness"],
          answer: 2,
          explanation: "原文说 'Modern psychology research suggests that both perspectives contain some truth'。",
        },
        {
          question: "What do people who focus on helping others tend to report?",
          options: ["Lower income levels", "Higher life satisfaction", "More stress and anxiety", "Less free time"],
          answer: 1,
          explanation: "原文提到 'people who focus on helping others tend to report higher levels of life satisfaction'。",
        },
      ],
    },
  ],
};

export default listeningData;

export function getListeningData(difficulty) {
  const levelMap = { beginner: "初级", intermediate: "中级", advanced: "高级" };
  const pool = listeningData[difficulty] || listeningData.intermediate;
  return pool[Math.floor(Math.random() * pool.length)];
}
