const readingData = [
  {
    id: 1,
    title: "The Rise of Remote Work",
    category: "careful",
    difficulty: "CET-4",
    passage: `The COVID-19 pandemic fundamentally changed the way people work. Before 2020, only a small percentage of employees worked from home on a regular basis. However, when lockdowns forced businesses to close their offices, millions of workers had to adapt to remote work almost overnight.

At first, many companies struggled with the transition. Managers worried that productivity would drop if they couldn't see their employees in person. Technical issues, such as poor internet connections and lack of proper equipment, also created challenges. However, as time went on, both employers and employees discovered unexpected benefits.

Studies have shown that remote workers are often more productive than their office-based colleagues. Without long commutes and office distractions, many people find they can focus better and complete tasks more efficiently. Companies have also realized that they can save significant amounts of money on office rent and utilities.

Nevertheless, remote work is not without its drawbacks. Many workers report feeling isolated and lonely when they don't see colleagues in person. The boundary between work and personal life can become blurred, leading to longer working hours and increased stress. Some managers still believe that creativity and teamwork suffer when people cannot meet face to face.

Looking ahead, most experts predict a hybrid model will become the norm. Employees will split their time between working from home and coming into the office for meetings and collaboration. This approach aims to combine the flexibility of remote work with the social and creative benefits of in-person interaction.`,
    questions: [
      {
        id: "r1q1",
        question: "What was the initial reaction of many companies to remote work?",
        options: ["They immediately embraced it", "They worried about productivity loss", "They fired most of their employees", "They moved to smaller offices"],
        answer: 1,
        explanation: "文章第二段第一句明确提到：'At first, many companies struggled with the transition. Managers worried that productivity would drop...' 即管理者担心生产力下降，故选B。",
      },
      {
        id: "r1q2",
        question: "According to studies mentioned in the passage, remote workers tend to be ______.",
        options: ["less happy than office workers", "more productive than office workers", "less skilled than office workers", "more stressed than office workers"],
        answer: 1,
        explanation: "文章第三段第一句指出：'Studies have shown that remote workers are often more productive than their office-based colleagues.' 研究表明远程工作者通常比办公室同事更高效，故选B。",
      },
      {
        id: "r1q3",
        question: "Which of the following is mentioned as a disadvantage of remote work?",
        options: ["Higher office rent", "Longer commutes", "Feeling of isolation", "Lower salaries"],
        answer: 2,
        explanation: "文章第四段提到：'Many workers report feeling isolated and lonely...' 许多远程工作者感到孤独，这是文中明确指出的缺点，故选C。",
      },
      {
        id: "r1q4",
        question: "What do most experts predict for the future of work?",
        options: ["Everyone will return to offices", "All companies will go fully remote", "A hybrid model will become common", "Offices will be completely eliminated"],
        answer: 2,
        explanation: "最后一段开头：'Looking ahead, most experts predict a hybrid model will become the norm.' 专家预测混合模式将成为常态，故选C。",
      },
    ],
  },
  {
    id: 2,
    title: "The Power of Habit Formation",
    category: "careful",
    difficulty: "CET-4",
    passage: `Why do some people seem to achieve their goals effortlessly while others struggle? The answer may lie in the science of habit formation. According to researchers, approximately 40% of our daily actions are not conscious decisions but habits — automatic behaviors that we perform without thinking.

Habits are formed through a three-step process that scientists call the "habit loop." First, there is a cue — a trigger that tells your brain to go into automatic mode. This could be a specific time of day, a location, an emotional state, or the company of certain people. Second, there is the routine — the behavior itself, which can be physical, mental, or emotional. Finally, there is a reward — something that your brain likes and that helps it remember the habit loop for the future.

Understanding this loop is the key to changing bad habits and building good ones. To create a new habit, experts recommend starting small. Instead of trying to exercise for an hour every day, begin with just five minutes. The important thing is to establish the cue and reward consistently. Once the habit loop is formed, you can gradually increase the difficulty.

Breaking bad habits requires a different approach. Research suggests that it is more effective to replace a bad habit with a good one than to simply try to stop the bad behavior. For example, if you want to stop snacking on junk food, you might replace it with eating fruit when you feel the urge. You keep the same cue and reward, but change the routine.

On average, it takes about 66 days for a new behavior to become automatic. However, this varies greatly depending on the person and the complexity of the habit. Simple habits like drinking a glass of water after breakfast can form in just a few weeks, while more challenging ones like going to the gym may take several months.`,
    questions: [
      {
        id: "r2q1",
        question: "What percentage of daily actions are habits according to researchers?",
        options: ["About 20%", "About 40%", "About 60%", "About 80%"],
        answer: 1,
        explanation: "文章第一段提到：'approximately 40% of our daily actions are not conscious decisions but habits'，约40%的日常行为是习惯，故选B。",
      },
      {
        id: "r2q2",
        question: "What are the three components of the 'habit loop'?",
        options: ["Plan, action, result", "Cue, routine, reward", "Goal, effort, success", "Think, do, rest"],
        answer: 1,
        explanation: "第二段详细阐述了habit loop的三个步骤：cue（触发）、routine（行为本身）、reward（奖励），即提示→惯例→奖励，故选B。",
      },
      {
        id: "r2q3",
        question: "What is the recommended approach for breaking a bad habit?",
        options: ["Stop all behaviors immediately", "Punish yourself for doing it", "Replace it with a good habit", "Avoid all cues completely"],
        answer: 2,
        explanation: "第四段明确建议：'it is more effective to replace a bad habit with a good one...' 用好的习惯替代坏习惯会更有效，故选C。",
      },
      {
        id: "r2q4",
        question: "How long does it typically take for a new behavior to become automatic?",
        options: ["About 21 days", "About 30 days", "About 66 days", "About 100 days"],
        answer: 2,
        explanation: "最后一段第一句：'On average, it takes about 66 days for a new behavior to become automatic.' 新行为平均需要约66天才能变得自动化，故选C。",
      },
    ],
  },
  {
    id: 3,
    title: "Ocean Plastic Pollution",
    category: "careful",
    difficulty: "CET-4",
    passage: `Every year, approximately 8 million tons of plastic waste enters the world's oceans. This is equivalent to dumping a garbage truck full of plastic into the sea every minute. Scientists warn that if current trends continue, there could be more plastic than fish in the ocean by 2050.

The problem begins on land. Most ocean plastic comes from countries with poor waste management systems. Rain and wind carry plastic waste from streets and landfills into rivers, which eventually flow into the sea. Once in the ocean, plastic can travel thousands of kilometers, carried by ocean currents to even the most remote corners of the planet.

The impact on marine life is devastating. Sea turtles mistake plastic bags for jellyfish, their natural prey. Seabirds feed plastic pieces to their chicks, causing starvation. Whales and dolphins become entangled in abandoned fishing nets. Microplastics — tiny particles created when larger plastic items break down — have been found in everything from plankton to fish to the salt on our dinner tables.

Several solutions are being developed to address this crisis. Some companies are creating biodegradable alternatives to traditional plastics. Engineers have designed floating barriers that collect plastic from rivers before it reaches the ocean. Beach cleanup programs organized by volunteers have removed millions of kilograms of waste from coastlines around the world.

However, experts agree that the most effective solution is to reduce plastic production and consumption at the source. Many countries have already banned single-use plastics such as straws and shopping bags. Consumers are increasingly choosing reusable products over disposable ones. These individual actions, when multiplied by millions of people, can make a significant difference.`,
    questions: [
      {
        id: "r3q1",
        question: "How much plastic enters the oceans each year?",
        options: ["About 1 million tons", "About 8 million tons", "About 20 million tons", "About 50 million tons"],
        answer: 1,
        explanation: "文章首句：'Every year, approximately 8 million tons of plastic waste enters the world's oceans.' 每年约800万吨塑料流入海洋，故选B。",
      },
      {
        id: "r3q2",
        question: "How does most ocean plastic originate?",
        options: ["From ships dumping waste at sea", "From land through rivers", "From offshore oil platforms", "From underwater volcanoes"],
        answer: 1,
        explanation: "第二段说明：'Most ocean plastic comes from countries with poor waste management systems... Rain and wind carry plastic waste... into rivers, which eventually flow into the sea.' 塑料从陆地经河流入海，故选B。",
      },
      {
        id: "r3q3",
        question: "What are microplastics?",
        options: ["Plastic items smaller than 1mm", "Tiny particles from broken-down plastic", "Plastic bags designed to dissolve", "Plastic made from microorganisms"],
        answer: 1,
        explanation: "第三段定义：'Microplastics — tiny particles created when larger plastic items break down'，微塑料是大塑料分解后形成的微小颗粒，故选B。",
      },
      {
        id: "r3q4",
        question: "What do experts consider the most effective solution to ocean plastic?",
        options: ["Building more recycling plants", "Reducing plastic production at the source", "Cleaning beaches more often", "Developing plastic-eating bacteria"],
        answer: 1,
        explanation: "最后一段首句：'the most effective solution is to reduce plastic production and consumption at the source.' 最有效的办法是从源头减少塑料生产，故选B。",
      },
    ],
  },
  {
    id: 4,
    title: "Why We Sleep",
    category: "quick",
    difficulty: "CET-4",
    passage: `Sleep is one of the most fundamental activities of human life, yet scientists still don't fully understand why we need it. What we do know is that sleep is essential for our physical and mental health. Adults who regularly get less than seven hours of sleep per night have a higher risk of heart disease, diabetes, and depression.

During sleep, the brain performs critical maintenance tasks. It consolidates memories from the day, transferring important information from short-term to long-term storage. The brain also clears out toxic waste products that accumulate during waking hours. This cleaning process may explain why a good night's sleep helps us think more clearly and creatively.

Sleep occurs in cycles of approximately 90 minutes, alternating between non-REM (Rapid Eye Movement) and REM sleep. During non-REM sleep, the body repairs tissues and strengthens the immune system. REM sleep, when most dreaming occurs, is crucial for emotional regulation and creative problem-solving. Each stage plays a different but equally important role in keeping us healthy.

Modern lifestyles have made quality sleep increasingly difficult to achieve. The blue light emitted by smartphones and computers suppresses melatonin, the hormone that signals our bodies to sleep. Irregular work schedules, caffeine consumption, and the constant availability of entertainment all contribute to what researchers call a "sleep deprivation epidemic."

Improving sleep quality doesn't necessarily require medication. Simple changes like maintaining a consistent sleep schedule, keeping the bedroom cool and dark, and avoiding screens for an hour before bed can significantly improve sleep. Regular exercise and limiting caffeine after midday also help. The key is to treat sleep not as a luxury but as a biological necessity.`,
    questions: [
      {
        id: "r4q1",
        question: "This passage is primarily about ______.",
        options: ["The history of sleep research", "The importance and mechanisms of sleep", "How to cure insomnia with medication", "Different types of sleep disorders"],
        answer: 1,
        explanation: "全文主旨题。文章从睡眠的重要性、大脑在睡眠中的工作机制、睡眠周期，到现代生活中睡眠问题的解决方案，核心是讲睡眠的重要性和机制，故选B。",
      },
      {
        id: "r4q2",
        question: "What does the brain do during sleep?",
        options: ["It completely shuts down", "It consolidates memories and clears waste", "It only produces dreams", "It stops all electrical activity"],
        answer: 1,
        explanation: "第二段明确说明：'It consolidates memories... transferring important information from short-term to long-term storage. The brain also clears out toxic waste products...' 大脑在睡眠中巩固记忆并清除废物，故选B。",
      },
      {
        id: "r4q3",
        question: "How does blue light from screens affect sleep?",
        options: ["It increases melatonin production", "It suppresses melatonin production", "It has no effect on sleep", "It makes people dream more"],
        answer: 1,
        explanation: "第四段提到：'The blue light emitted by smartphones and computers suppresses melatonin...' 蓝光抑制褪黑激素分泌，褪黑激素是告诉身体该睡觉的激素，故选B。",
      },
    ],
  },
  {
    id: 5,
    title: "The Sharing Economy",
    category: "quick",
    difficulty: "CET-4",
    passage: `The sharing economy has transformed how people access goods and services. Companies like Uber and Airbnb have become household names by allowing individuals to share their cars and homes with strangers for a fee. This model, also known as collaborative consumption, has grown from a niche concept into a global industry worth hundreds of billions of dollars.

The appeal of the sharing economy is clear. For consumers, it often means lower prices and greater convenience. Instead of owning a car that sits unused 95% of the time, people can simply request a ride when they need one. For providers, it creates new income opportunities. Homeowners can earn extra money by renting out spare rooms, and drivers can make a living using their own vehicles.

However, the rapid growth of these platforms has raised significant concerns. Traditional businesses argue that sharing economy companies operate with unfair advantages because they don't follow the same regulations. Hotels must meet strict safety standards that Airbnb hosts may ignore. Taxi drivers must obtain expensive licenses that Uber drivers don't need. This has led to legal battles in cities around the world.

There are also questions about worker protection. Most sharing economy workers are classified as independent contractors rather than employees, which means they don't receive benefits such as health insurance, paid sick leave, or retirement plans. Critics argue that this arrangement exploits workers while allowing companies to avoid their responsibilities.

Despite these challenges, the sharing economy continues to evolve. Some cities have created new regulations specifically designed for these platforms. Several companies have begun offering limited benefits to their workers. The debate about how to balance innovation with fairness will likely continue for years to come.`,
    questions: [
      {
        id: "r5q1",
        question: "What is the sharing economy also known as?",
        options: ["Digital marketplace", "Collaborative consumption", "Peer-to-peer lending", "Gig employment"],
        answer: 1,
        explanation: "第一段指出：'This model, also known as collaborative consumption...' 共享经济也称为协作消费，故选B。",
      },
      {
        id: "r5q2",
        question: "What is a major concern about sharing economy platforms?",
        options: ["They charge too much for services", "They don't follow the same regulations as traditional businesses", "They provide too many worker benefits", "They only operate in large cities"],
        answer: 1,
        explanation: "第三段提到：'Traditional businesses argue that sharing economy companies operate with unfair advantages because they don't follow the same regulations.' 共享经济平台不遵守与老牌企业相同的规则，故选B。",
      },
      {
        id: "r5q3",
        question: "How are most sharing economy workers classified?",
        options: ["Full-time employees", "Independent contractors", "Government workers", "Union members"],
        answer: 1,
        explanation: "最后一段说明：'Most sharing economy workers are classified as independent contractors rather than employees...' 他们被归类为独立承包商而非员工，故选B。",
      },
    ],
  },
];

export default readingData;

export function getReadingByCategory(category) {
  const pool = readingData.filter((r) => r.category === category);
  if (pool.length === 0) return readingData[0];
  return pool[Math.floor(Math.random() * pool.length)];
}

export function getReadingById(id) {
  return readingData.find((r) => r.id === id);
}

export function getReadingQuestionById(qid) {
  // qid format: "r{passageId}q{questionIdx}" e.g. "r1q2"
  const match = qid.match(/^r(\d+)q(\d+)$/);
  if (!match) return null;
  const passageId = parseInt(match[1]);
  const qIdx = parseInt(match[2]) - 1;
  const passage = readingData.find((r) => r.id === passageId);
  if (!passage || !passage.questions[qIdx]) return null;
  return { passage, question: passage.questions[qIdx] };
}
