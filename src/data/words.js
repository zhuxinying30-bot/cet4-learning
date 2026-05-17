const words = [
  // ── 高频词汇 (High Frequency) ──
  { id: 1, word: "abandon", phonetic: "/əˈbændən/", meaning: "v. 放弃；抛弃", example: "They had to abandon the plan due to bad weather.", exampleCn: "由于天气恶劣，他们不得不放弃计划。", category: "high" },
  { id: 2, word: "ability", phonetic: "/əˈbɪləti/", meaning: "n. 能力；才能", example: "She has the ability to learn languages quickly.", exampleCn: "她有快速学习语言的能力。", category: "high" },
  { id: 3, word: "access", phonetic: "/ˈækses/", meaning: "n. 进入；通道 v. 访问", example: "Students have free access to the online library.", exampleCn: "学生可以免费访问在线图书馆。", category: "high" },
  { id: 4, word: "achieve", phonetic: "/əˈtʃiːv/", meaning: "v. 达到；实现", example: "She worked hard to achieve her dreams.", exampleCn: "她努力工作以实现她的梦想。", category: "high" },
  { id: 5, word: "acquire", phonetic: "/əˈkwaɪər/", meaning: "v. 获得；学到", example: "It takes time to acquire a new skill.", exampleCn: "掌握一项新技能需要时间。", category: "high" },
  { id: 6, word: "adapt", phonetic: "/əˈdæpt/", meaning: "v. 适应；改编", example: "You need to adapt to the new environment quickly.", exampleCn: "你需要快速适应新环境。", category: "high" },
  { id: 7, word: "afford", phonetic: "/əˈfɔːrd/", meaning: "v. 负担得起；提供", example: "I can't afford to buy a new car right now.", exampleCn: "我现在买不起新车。", category: "high" },
  { id: 8, word: "announce", phonetic: "/əˈnaʊns/", meaning: "v. 宣布；通告", example: "The company announced its new product line today.", exampleCn: "公司今天宣布了新产品线。", category: "high" },
  { id: 9, word: "approach", phonetic: "/əˈproʊtʃ/", meaning: "v./n. 接近；方法", example: "We need a new approach to solve this problem.", exampleCn: "我们需要一个新方法来解决这个问题。", category: "high" },
  { id: 10, word: "benefit", phonetic: "/ˈbenɪfɪt/", meaning: "n. 利益 v. 受益", example: "Regular exercise has many health benefits.", exampleCn: "定期锻炼有很多健康益处。", category: "high" },
  { id: 11, word: "challenge", phonetic: "/ˈtʃælɪndʒ/", meaning: "n. 挑战 v. 质疑", example: "Learning a new language is a big challenge.", exampleCn: "学习一门新语言是一个很大的挑战。", category: "high" },
  { id: 12, word: "communicate", phonetic: "/kəˈmjuːnɪkeɪt/", meaning: "v. 交流；沟通", example: "We communicate with our overseas team via video calls.", exampleCn: "我们通过视频通话与海外团队沟通。", category: "high" },
  { id: 13, word: "concentrate", phonetic: "/ˈkɑːnsntreɪt/", meaning: "v. 集中；专注", example: "I can't concentrate with all this noise.", exampleCn: "这么多噪音我没法集中注意力。", category: "high" },
  { id: 14, word: "confident", phonetic: "/ˈkɑːnfɪdənt/", meaning: "adj. 自信的", example: "She felt confident about passing the exam.", exampleCn: "她对通过考试充满信心。", category: "high" },
  { id: 15, word: "contribute", phonetic: "/kənˈtrɪbjuːt/", meaning: "v. 贡献；捐献", example: "Everyone should contribute to the team effort.", exampleCn: "每个人都应该为团队努力做出贡献。", category: "high" },
  { id: 16, word: "convince", phonetic: "/kənˈvɪns/", meaning: "v. 说服；使确信", example: "He tried to convince me to change my mind.", exampleCn: "他试图说服我改变主意。", category: "high" },
  { id: 17, word: "decline", phonetic: "/dɪˈklaɪn/", meaning: "v. 下降；拒绝", example: "The number of smokers has declined in recent years.", exampleCn: "近年来吸烟者数量有所下降。", category: "high" },
  { id: 18, word: "demonstrate", phonetic: "/ˈdemənstreɪt/", meaning: "v. 展示；证明", example: "The experiment demonstrates the theory clearly.", exampleCn: "这个实验清楚地证明了该理论。", category: "high" },
  { id: 19, word: "determine", phonetic: "/dɪˈtɜːrmɪn/", meaning: "v. 决定；确定", example: "Your attitude will determine your success.", exampleCn: "你的态度将决定你的成功。", category: "high" },
  { id: 20, word: "essential", phonetic: "/ɪˈsenʃl/", meaning: "adj. 必要的；本质的", example: "Water is essential for all living things.", exampleCn: "水对所有生物都是必需的。", category: "high" },
  { id: 41, word: "establish", phonetic: "/ɪˈstæblɪʃ/", meaning: "v. 建立；设立", example: "The company was established in 1995.", exampleCn: "这家公司成立于1995年。", category: "high" },
  { id: 42, word: "evidence", phonetic: "/ˈevɪdəns/", meaning: "n. 证据；迹象", example: "There is no evidence to support this claim.", exampleCn: "没有证据支持这一说法。", category: "high" },
  { id: 43, word: "expand", phonetic: "/ɪkˈspænd/", meaning: "v. 扩展；膨胀", example: "The company plans to expand into Asian markets.", exampleCn: "公司计划拓展亚洲市场。", category: "high" },
  { id: 44, word: "financial", phonetic: "/faɪˈnænʃl/", meaning: "adj. 金融的；财务的", example: "She is responsible for financial planning.", exampleCn: "她负责财务规划。", category: "high" },
  { id: 45, word: "global", phonetic: "/ˈɡloʊbl/", meaning: "adj. 全球的", example: "Climate change is a global issue.", exampleCn: "气候变化是一个全球性问题。", category: "high" },
  { id: 46, word: "identify", phonetic: "/aɪˈdentɪfaɪ/", meaning: "v. 识别；确认", example: "Scientists have identified a new species of frog.", exampleCn: "科学家发现了一种新的青蛙物种。", category: "high" },
  { id: 47, word: "impact", phonetic: "/ˈɪmpækt/", meaning: "n./v. 影响；冲击", example: "The new policy had a significant impact on the economy.", exampleCn: "新政策对经济产生了重大影响。", category: "high" },
  { id: 48, word: "individual", phonetic: "/ˌɪndɪˈvɪdʒuəl/", meaning: "n. 个人 adj. 个别的", example: "Each individual has unique strengths and weaknesses.", exampleCn: "每个人都有独特的优势和劣势。", category: "high" },
  { id: 49, word: "investment", phonetic: "/ɪnˈvestmənt/", meaning: "n. 投资", example: "Education is an investment in your future.", exampleCn: "教育是对你未来的投资。", category: "high" },
  { id: 50, word: "opportunity", phonetic: "/ˌɑːpərˈtuːnəti/", meaning: "n. 机会；时机", example: "This internship is a great opportunity for students.", exampleCn: "这个实习机会对学生来说非常宝贵。", category: "high" },
  { id: 51, word: "participate", phonetic: "/pɑːrˈtɪsɪpeɪt/", meaning: "v. 参加；参与", example: "All students are encouraged to participate in the discussion.", exampleCn: "鼓励所有学生参与讨论。", category: "high" },
  { id: 52, word: "reliable", phonetic: "/rɪˈlaɪəbl/", meaning: "adj. 可靠的；可信赖的", example: "We need a reliable source of information.", exampleCn: "我们需要可靠的信息来源。", category: "high" },
  { id: 53, word: "significant", phonetic: "/sɪɡˈnɪfɪkənt/", meaning: "adj. 重要的；显著的", example: "There has been a significant improvement in test scores.", exampleCn: "考试成绩有了显著提高。", category: "high" },
  { id: 54, word: "strategy", phonetic: "/ˈstrætədʒi/", meaning: "n. 策略；战略", example: "We need a new marketing strategy.", exampleCn: "我们需要一个新的营销策略。", category: "high" },
  { id: 55, word: "tradition", phonetic: "/trəˈdɪʃn/", meaning: "n. 传统；惯例", example: "It's a family tradition to have dinner together every Sunday.", exampleCn: "每周日一起吃晚饭是家里的传统。", category: "high" },
  { id: 56, word: "temporary", phonetic: "/ˈtempəreri/", meaning: "adj. 暂时的；临时的", example: "This is only a temporary solution.", exampleCn: "这只是暂时的解决方案。", category: "high" },
  { id: 57, word: "volunteer", phonetic: "/ˌvɑːlənˈtɪr/", meaning: "n./v. 志愿者；自愿做", example: "Many people volunteer to help after natural disasters.", exampleCn: "自然灾害后许多人自愿帮忙。", category: "high" },
  { id: 58, word: "widespread", phonetic: "/ˈwaɪdspred/", meaning: "adj. 广泛的；普遍的", example: "The disease has become widespread in the region.", exampleCn: "该疾病在该地区已广泛传播。", category: "high" },
  // ── 核心词汇 (Core) ──
  { id: 21, word: "abstract", phonetic: "/ˈæbstrækt/", meaning: "adj. 抽象的 n. 摘要", example: "The concept of love is abstract and hard to define.", exampleCn: "爱的概念是抽象的，难以定义。", category: "core" },
  { id: 22, word: "abundant", phonetic: "/əˈbʌndənt/", meaning: "adj. 丰富的；充裕的", example: "The region is abundant in natural resources.", exampleCn: "该地区自然资源丰富。", category: "core" },
  { id: 23, word: "accompany", phonetic: "/əˈkʌmpəni/", meaning: "v. 陪伴；伴随", example: "Will you accompany me to the concert tonight?", exampleCn: "你今晚能陪我去音乐会吗？", category: "core" },
  { id: 24, word: "accomplish", phonetic: "/əˈkɑːmplɪʃ/", meaning: "v. 完成；实现", example: "We accomplished our goal ahead of schedule.", exampleCn: "我们提前完成了目标。", category: "core" },
  { id: 25, word: "accurate", phonetic: "/ˈækjərət/", meaning: "adj. 准确的；精确的", example: "The weather forecast turned out to be accurate.", exampleCn: "天气预报结果是准确的。", category: "core" },
  { id: 26, word: "acknowledge", phonetic: "/əkˈnɑːlɪdʒ/", meaning: "v. 承认；确认", example: "He acknowledged his mistake and apologized.", exampleCn: "他承认了自己的错误并道歉。", category: "core" },
  { id: 27, word: "adequate", phonetic: "/ˈædɪkwət/", meaning: "adj. 足够的；适当的", example: "Make sure you get adequate sleep before the exam.", exampleCn: "考试前确保你有充足的睡眠。", category: "core" },
  { id: 28, word: "anticipate", phonetic: "/ænˈtɪsɪpeɪt/", meaning: "v. 预期；期望", example: "We anticipate a large crowd at the event.", exampleCn: "我们预计活动现场会有大量人群。", category: "core" },
  { id: 29, word: "appreciate", phonetic: "/əˈpriːʃieɪt/", meaning: "v. 感激；欣赏", example: "I really appreciate your help with this project.", exampleCn: "我真的很感谢你在这个项目上的帮助。", category: "core" },
  { id: 30, word: "appropriate", phonetic: "/əˈproʊpriət/", meaning: "adj. 适当的；合适的", example: "Please wear appropriate clothing for the interview.", exampleCn: "面试时请穿着合适的服装。", category: "core" },
  { id: 31, word: "circumstance", phonetic: "/ˈsɜːrkəmstæns/", meaning: "n. 环境；情况", example: "Under no circumstances should you give up.", exampleCn: "在任何情况下都不应该放弃。", category: "core" },
  { id: 32, word: "comprehensive", phonetic: "/ˌkɑːmprɪˈhensɪv/", meaning: "adj. 全面的；综合的", example: "We need a comprehensive review of the system.", exampleCn: "我们需要对系统进行全面审查。", category: "core" },
  { id: 33, word: "consequence", phonetic: "/ˈkɑːnsɪkwens/", meaning: "n. 后果；结果", example: "Every action has its consequences.", exampleCn: "每个行动都有其后果。", category: "core" },
  { id: 34, word: "controversial", phonetic: "/ˌkɑːntrəˈvɜːrʃl/", meaning: "adj. 有争议的", example: "The new policy is highly controversial.", exampleCn: "新政策引发了很大争议。", category: "core" },
  { id: 35, word: "distinguish", phonetic: "/dɪˈstɪŋɡwɪʃ/", meaning: "v. 区分；辨别", example: "Can you distinguish between the two colors?", exampleCn: "你能区分这两种颜色吗？", category: "core" },
  { id: 36, word: "elaborate", phonetic: "/ɪˈlæbərət/", meaning: "adj./v. 详尽的；详细阐述", example: "Could you elaborate on your proposal?", exampleCn: "你能详细阐述一下你的提议吗？", category: "core" },
  { id: 37, word: "enthusiasm", phonetic: "/ɪnˈθuːziæzəm/", meaning: "n. 热情；热忱", example: "She showed great enthusiasm for learning English.", exampleCn: "她对学习英语表现出极大的热情。", category: "core" },
  { id: 38, word: "fundamental", phonetic: "/ˌfʌndəˈmentl/", meaning: "adj. 基本的；根本的", example: "This is a fundamental principle of physics.", exampleCn: "这是物理学的基本原理。", category: "core" },
  { id: 39, word: "inevitable", phonetic: "/ɪnˈevɪtəbl/", meaning: "adj. 不可避免的", example: "Change is an inevitable part of life.", exampleCn: "变化是生活中不可避免的一部分。", category: "core" },
  { id: 40, word: "phenomenon", phonetic: "/fəˈnɑːmɪnən/", meaning: "n. 现象", example: "The aurora is a beautiful natural phenomenon.", exampleCn: "极光是一种美丽的自然现象。", category: "core" },
  { id: 59, word: "perspective", phonetic: "/pərˈspektɪv/", meaning: "n. 观点；视角", example: "Try to see the problem from a different perspective.", exampleCn: "尝试从不同的角度看问题。", category: "core" },
  { id: 60, word: "negotiate", phonetic: "/nɪˈɡoʊʃieɪt/", meaning: "v. 谈判；协商", example: "The two companies are negotiating a merger.", exampleCn: "两家公司正在谈判合并事宜。", category: "core" },
  { id: 61, word: "domestic", phonetic: "/dəˈmestɪk/", meaning: "adj. 国内的；家庭的", example: "The government focuses on both domestic and foreign affairs.", exampleCn: "政府同时关注国内外事务。", category: "core" },
  { id: 62, word: "interpret", phonetic: "/ɪnˈtɜːrprɪt/", meaning: "v. 解释；口译", example: "How do you interpret this poem?", exampleCn: "你如何解读这首诗？", category: "core" },
  { id: 63, word: "inherit", phonetic: "/ɪnˈherɪt/", meaning: "v. 继承；遗传", example: "She inherited a large fortune from her grandfather.", exampleCn: "她从祖父那里继承了一大笔财产。", category: "core" },
  { id: 64, word: "justify", phonetic: "/ˈdʒʌstɪfaɪ/", meaning: "v. 证明…正当；为…辩护", example: "How can you justify such behavior?", exampleCn: "你如何为这样的行为辩解？", category: "core" },
  { id: 65, word: "maintain", phonetic: "/meɪnˈteɪn/", meaning: "v. 维持；维修", example: "It's important to maintain good relationships with colleagues.", exampleCn: "维持良好的同事关系很重要。", category: "core" },
  { id: 66, word: "overcome", phonetic: "/ˌoʊvərˈkʌm/", meaning: "v. 克服；战胜", example: "She managed to overcome her fear of public speaking.", exampleCn: "她成功克服了公开演讲的恐惧。", category: "core" },
  { id: 67, word: "potential", phonetic: "/pəˈtenʃl/", meaning: "adj./n. 潜在的；潜力", example: "This young athlete has great potential.", exampleCn: "这位年轻运动员潜力巨大。", category: "core" },
  { id: 68, word: "pursue", phonetic: "/pərˈsuː/", meaning: "v. 追求；追赶", example: "He decided to pursue a career in medicine.", exampleCn: "他决定从事医学事业。", category: "core" },
  { id: 69, word: "sufficient", phonetic: "/səˈfɪʃnt/", meaning: "adj. 足够的；充分的", example: "We don't have sufficient evidence to prove it.", exampleCn: "我们没有足够证据证明这一点。", category: "core" },
  { id: 70, word: "ultimate", phonetic: "/ˈʌltɪmət/", meaning: "adj. 最终的；根本的", example: "The ultimate goal is to improve customer satisfaction.", exampleCn: "最终目标是提高客户满意度。", category: "core" },
  { id: 71, word: "vulnerable", phonetic: "/ˈvʌlnərəbl/", meaning: "adj. 脆弱的；易受伤的", example: "Children are the most vulnerable group in society.", exampleCn: "儿童是社会上最脆弱的群体。", category: "core" },
  { id: 72, word: "attain", phonetic: "/əˈteɪn/", meaning: "v. 达到；获得", example: "Few people attain their dreams without hard work.", exampleCn: "很少有人能不努力就实现梦想。", category: "core" },
  { id: 73, word: "constitute", phonetic: "/ˈkɑːnstɪtuːt/", meaning: "v. 构成；组成", example: "Women constitute about 50% of the workforce.", exampleCn: "女性约占劳动力的50%。", category: "core" },
  { id: 74, word: "diminish", phonetic: "/dɪˈmɪnɪʃ/", meaning: "v. 减少；缩小", example: "The pain will gradually diminish over time.", exampleCn: "疼痛会随着时间逐渐减轻。", category: "core" },
  { id: 75, word: "eliminate", phonetic: "/ɪˈlɪmɪneɪt/", meaning: "v. 消除；淘汰", example: "We must eliminate all sources of error.", exampleCn: "我们必须消除所有错误来源。", category: "core" },
  { id: 76, word: "flourish", phonetic: "/ˈflɜːrɪʃ/", meaning: "v. 繁荣；兴旺", example: "Small businesses are flourishing in this area.", exampleCn: "小企业在这个地区蓬勃发展。", category: "core" },
];

export default words;

// Track recently used words to avoid repetition
const recentUsed = new Set();
const RECENT_WINDOW = 30;

function markUsed(wordId) {
  recentUsed.add(wordId);
  if (recentUsed.size > RECENT_WINDOW) {
    const first = recentUsed.values().next().value;
    recentUsed.delete(first);
  }
}

function poolPick(pool) {
  // Prefer words not in recentUsed
  const fresh = pool.filter((w) => !recentUsed.has(w.id));
  const candidates = fresh.length > 0 ? fresh : pool;
  return candidates[Math.floor(Math.random() * candidates.length)];
}

export function getRandomWord(category = "high", excludeIds = []) {
  const pool = words.filter((w) => w.category === category && !excludeIds.includes(w.id));
  let picked;
  if (pool.length > 0) {
    picked = poolPick(pool);
  } else {
    const crossPool = words.filter((w) => !excludeIds.includes(w.id));
    if (crossPool.length > 0) {
      picked = poolPick(crossPool);
    } else {
      picked = words[Math.floor(Math.random() * words.length)];
    }
  }
  markUsed(picked.id);
  return picked;
}

export function getWordsByCategory(category) {
  return words.filter((w) => w.category === category);
}
