const grammarData = [
  {
    id: 1,
    sentence: "The method that the researcher developed, which has been widely adopted by scientists around the world, represents a significant breakthrough in the treatment of this disease.",
    translation: "这位研究员开发的方法已被全世界的科学家广泛采用，它代表了该疾病治疗领域的一项重大突破。",
    structure: "主句 + 定语从句 + 非限制性定语从句",
    analysis: [
      { label: "主句", text: "The method represents a significant breakthrough in the treatment of this disease.", detail: "核心主干：主语 The method，谓语 represents，宾语 a significant breakthrough。in the treatment of this disease 是介词短语作后置定语修饰 breakthrough。" },
      { label: "定语从句（限制性）", text: "that the researcher developed", detail: "由 that 引导的限制性定语从句，修饰 The method。that 在从句中作 developed 的宾语，说明是该研究员开发的方法。" },
      { label: "定语从句（非限制性）", text: "which has been widely adopted by scientists around the world", detail: "由 which 引导的非限制性定语从句，用逗号与主句隔开。which 指代 the method，补充说明该方法已被全球科学家广泛采用这一事实。非限制性定语从句不能省略，否则句子信息不完整。" },
    ],
    difficulty: "CET-4",
  },
  {
    id: 2,
    sentence: "What makes this discovery particularly remarkable is that it was achieved by a team of undergraduate students who had no prior research experience.",
    translation: "使这一发现格外引人注目的是，它是由一群没有任何研究经验的本科生团队取得的。",
    structure: "主语从句 + 表语从句 + 定语从句",
    analysis: [
      { label: "主语从句", text: "What makes this discovery particularly remarkable", detail: "What 引导的名词性从句作整个句子的主语。What = the thing that，在从句中作 makes 的主语。makes 是谓语，this discovery 是宾语，particularly remarkable 是宾补。" },
      { label: "主句系动词", text: "is", detail: "系动词，连接主语从句和表语从句。整个主句结构为：主语从句 + is + 表语从句。" },
      { label: "表语从句", text: "that it was achieved by a team of undergraduate students", detail: "that 引导的表语从句，补充说明主语的具体内容。it 指代 this discovery，was achieved 是被动语态，by... 引出动作的执行者。" },
      { label: "定语从句", text: "who had no prior research experience", detail: "who 引导的定语从句，修饰 undergraduate students。强调这些学生之前没有任何研究经验，形成对比：无经验却做出了重大发现。" },
    ],
    difficulty: "CET-6",
  },
  {
    id: 3,
    sentence: "Although the initial cost of renewable energy infrastructure remains relatively high, governments worldwide are increasingly recognizing that the long-term benefits far outweigh the short-term expenses.",
    translation: "尽管可再生能源基础设施的初始成本仍然较高，但世界各国政府越来越认识到长远收益远远超过短期支出。",
    structure: "让步状语从句 + 主句 + 宾语从句",
    analysis: [
      { label: "让步状语从句", text: "Although the initial cost of renewable energy infrastructure remains relatively high", detail: "Although 引导让步状语从句，表示\"尽管……\"。主语 the initial cost，系动词 remains，表语 relatively high。of renewable energy infrastructure 是介词短语修饰 cost。" },
      { label: "主句", text: "governments worldwide are increasingly recognizing", detail: "主句的主语是 governments worldwide（世界各国政府），谓语 are recognizing（现在进行时表示渐进变化），increasingly 是副词修饰 recognizing。" },
      { label: "宾语从句", text: "that the long-term benefits far outweigh the short-term expenses", detail: "that 引导的宾语从句作 recognizing 的宾语。far outweigh 意为\"远远超过\"，强调长期收益远超短期支出。the long-term benefits 与 the short-term expenses 形成鲜明对比。" },
    ],
    difficulty: "CET-4",
  },
  {
    id: 4,
    sentence: "It was not until the professor pointed out the fundamental flaw in our reasoning that we realized how superficial our analysis had been.",
    translation: "直到教授指出了我们推理中的根本性缺陷，我们才意识到我们的分析有多么肤浅。",
    structure: "强调句型 (It was...that...) + 宾语从句",
    analysis: [
      { label: "强调句型", text: "It was not until...that we realized...", detail: "\"It was...that...\" 是英语中常用的强调句型。这里强调的是时间状语 \"not until the professor pointed out...\"。not until 表示\"直到……才\"，翻译时注意语序转换。" },
      { label: "时间状语从句", text: "not until the professor pointed out the fundamental flaw in our reasoning", detail: "not until 引导时间状语，被强调句型包裹。the fundamental flaw（根本性缺陷）是pointed out的宾语，in our reasoning 修饰 flaw。此句暗示分析中存在根本性的逻辑问题。" },
      { label: "宾语从句", text: "how superficial our analysis had been", detail: "how 引导的宾语从句，作 realized 的宾语。had been 是过去完成时，表示\"在过去意识到之前就已经存在的状态\"。superficial 意为\"肤浅的、表面的\"。" },
    ],
    difficulty: "CET-6",
  },
  {
    id: 5,
    sentence: "The professor suggested that we focus on the underlying principles rather than memorizing formulas, because understanding the logic behind each concept would enable us to solve any related problem.",
    translation: "教授建议我们专注于基本原理而不是死记公式，因为理解每个概念背后的逻辑将使我们能够解决任何相关问题。",
    structure: "宾语从句（虚拟语气）+ 原因状语从句",
    analysis: [
      { label: "主句", text: "The professor suggested", detail: "谓语 suggest 表示\"建议\"，其后的宾语从句需要用虚拟语气（should + 动词原形，should 可省略）。" },
      { label: "宾语从句（虚拟语气）", text: "that we focus on the underlying principles rather than memorizing formulas", detail: "focus 前省略了 should，这是 suggest 要求虚拟语气的用法。rather than 表示对比选择，\"宁愿……也不……\"，强调理解原理优于死记硬背。" },
      { label: "原因状语从句", text: "because understanding the logic behind each concept would enable us to solve any related problem", detail: "because 引导原因状语从句，解释为什么教授建议\"理解原理\"。主语是动名词短语 understanding the logic...，谓语 would enable，宾语 us，补语 to solve...。" },
    ],
    difficulty: "CET-4",
  },
  {
    id: 6,
    sentence: "Whether artificial intelligence will eventually surpass human intelligence is a question that has sparked intense debate among scholars, technology experts, and philosophers alike.",
    translation: "人工智能是否最终会超越人类智能，是一个在学者、技术专家和哲学家之间引发了激烈争论的问题。",
    structure: "主语从句 + 定语从句",
    analysis: [
      { label: "主语从句", text: "Whether artificial intelligence will eventually surpass human intelligence", detail: "Whether 引导的主语从句，Whether 在此表示\"是否\"（引导名词性从句），而非\"不管\"（引导状语从句）。will surpass 使用一般将来时，eventually 暗示这是一个长期问题。" },
      { label: "主句谓语", text: "is a question", detail: "系表结构。主语是整个 Whether 从句（单数概念），故用 is。" },
      { label: "定语从句", text: "that has sparked intense debate among scholars, technology experts, and philosophers alike", detail: "that 引导的定语从句修饰 question。has sparked 使用现在完成时，表示争论从过去开始一直持续到现在。among...alike 表示\"在……之中都\"，强调广泛性。" },
    ],
    difficulty: "CET-6",
  },
];

export default grammarData;

export function getRandomGrammar(excludeIds = []) {
  const available = grammarData.filter((g) => !excludeIds.includes(g.id));
  if (available.length === 0) return grammarData[0];
  return available[Math.floor(Math.random() * available.length)];
}
