export type Metric = { value: string; label: string; note?: string }

export type ProjectInfo = {
  name: string
  kind: string
  role: string
  highlight: string
  href: string
  secondary: string
  action: string
  question: string
  summary: string
  tags: string[]
  category: 'product' | 'research'
  metrics?: Metric[]
}

export const projects: Record<'zhiju' | 'codemate' | 'producer-consumer' | 'gaze', ProjectInfo> = {
  zhiju: {
    name: '知据',
    kind: 'AI 文献研究工作台',
    role: '独立负责需求分析、产品设计、原型开发与 AI 效果评测',
    highlight: '跨文献证据核对',
    href: '/work/zhiju/',
    secondary: '/work/zhiju/prd/',
    action: '阅读 PRD',
    question: '读到新论文，笔记里的哪些结论需要更新？',
    summary: '做视觉大模型研究时，我经常要翻回几篇论文，核对它们的实验条件。知据会标出新论文可能影响的结论，并排展示新旧证据，方便我判断该补充引文，还是修订结论。',
    tags: ['用户调研', '原文回查', '30 组模拟案例'],
    category: 'product',
    metrics: [
      { value: '83.3%', label: '影响识别精确率', note: '20 / 24 条建议' },
      { value: '80.0%', label: '影响识别召回率', note: '20 / 25 条标准答案' },
      { value: '81.6%', label: '影响识别 F1', note: '30 组模拟案例' },
    ],
  },
  codemate: {
    name: 'CodeMate',
    kind: 'AI 编程需求验收助手',
    role: '独立负责产品定义、交互设计、原型开发与评测设计',
    highlight: '多轮修复与复验',
    href: '/work/codemate/',
    secondary: '/work/codemate/prd/',
    action: '阅读 PRD',
    question: '用同一份清单验收 AI 的多轮代码修改',
    summary: 'AI 连续改了几轮代码，验收时既要核对最初的需求，也要检查原有功能还能不能用。CodeMate 把每项要求、相关代码和历次实测结果放在一起，方便产品经理和独立开发者逐项复验。',
    tags: ['需求拆解', '变更范围分析', '人工复验'],
    category: 'product',
    metrics: [
      { value: '22 轮', label: '离线评测', note: '20 个案例' },
      { value: '18/22', label: '改动范围判断正确', note: '模型辅助分析' },
      { value: '22/22', label: '关联到代码证据', note: '按评测轮次统计' },
    ],
  },
  'producer-consumer': {
    name: '生产者消费者',
    kind: '操作系统交互教学',
    role: '团队负责人 · 项目规划、交互设计与微课制作',
    highlight: '2024 计算机设计大赛 · 省二等奖',
    href: '/work/producer-consumer/',
    secondary: '/work/producer-consumer/video/',
    action: '观看微课',
    question: '缓冲区满了，生产者为什么必须等待？',
    summary: '学生可以调整缓冲区容量，分别启动生产和消费。对照队列变化和运行记录，观察生产者何时停下、什么时候能继续写入。',
    tags: ['交互式教学', '复杂概念可视化', '团队协作'],
    category: 'research',
  },
  gaze: {
    name: 'GAZE',
    kind: '多模态大模型研究',
    role: '研究工作参与者 · 视觉 Token 选择与效果评估',
    highlight: 'ACM MM 2026 · CCF-A',
    href: '/research/gaze/',
    secondary: '/media/GAZE.pdf',
    action: '论文 PDF',
    question: '压缩视觉 Token 时，怎样保留画面边缘的线索？',
    summary: '研究 focal 与 spatial 两类 Token 的协同选择，在降低推理成本的同时保留关键区域与全图上下文，并通过效果、保留率和延迟观察取舍。',
    tags: ['多模态大模型', '视觉 Token 优化', '推理成本评估'],
    category: 'research',
  },
}

export type Project = keyof typeof projects
export type Product = 'zhiju' | 'codemate'
export const order = Object.keys(projects) as Project[]
export const number = (index: number) => String(index + 1).padStart(2, '0')

export type Shot = { src: string; title: string; detail: string }
export const shot = (file: string, title: string, detail: string, format: 'png' | 'jpg' = 'png'): Shot => ({
  src: `/media/${file}.${format}`, title, detail,
})

export const zhiju = [
  shot('zhiju/fa4153e0e397834eedb6f2dc00520c5b', '新文献影响分析', '对照新论文的原文证据，逐条审核已有研究认识的更新建议。'),
  shot('zhiju/3ca4e204336fa99240afedc64133e38d', '文献库与论文详情', '从详情栏打开原文，或直接针对当前论文提问。'),
  shot('zhiju/20a82bb3e0ac684a4533ff558ac79cd1', 'PDF 阅读与批注', '将带页码的原文摘录加入笔记，方便后续核验。'),
  shot('zhiju/8d4bb02dcb8f43f6dcaf2180fe12cf0b', '跨文献问答', '围绕同一个问题，查看不同论文给出的回答和引用。'),
  shot('zhiju/d09baa03c8c7bf7c43c68372ac947a22', '文献对比矩阵', '逐列比较研究问题、核心方法、指标与局限，回查每个判断的原文依据。'),
  shot('zhiju/5dbce4d7bd5b3e16fb922fe9bed25f8b', '研究专题', '按研究问题归集相关文献、证据与已有判断。'),
  shot('zhiju/ade5eecdcdbd1c04506194eceb4d3677', '专题详情', '集中查看待核查的证据、待验证的问题和新文献带来的变化。'),
  shot('zhiju/a1de6b12a8d5d1dcac59e1eee208cccb', '研究笔记', '保留自己的分类方式，同时关联参考文献。'),
  shot('zhiju/404a354f00499184d99e12f5de49e0d1', '选区编辑', '只对选中段落提出改写建议，确认后才替换。'),
]

export const codemate = [
  shot('code/f1b13f728d275b995820b72bf12db51e', '验收工作台', '集中查看验收标准、代码证据、风险提示与历史记录。'),
  shot('code/f36bab61770d8868b2ebf58d11f1af5f', '创建任务 · 浅色模式', '选择本地项目，记录需要验收的原始需求。'),
  shot('code/c64fbd56e32c8b05fefd0d24059e491e', '创建任务 · 深色模式', '确认代码比较起点，明确本次要检查的变更范围。'),
  shot('code/3ceaa203a6503743ddb1474bccf19751', '验收清单草稿', '将自然语言需求拆解为可以逐项检查的验收条目。'),
  shot('code/1d86bd2d74491b3505f80a68bb5c23df', '验收标准确认', '补充边界和原有行为检查项，确认后锁定本轮验收依据。'),
  shot('code/1348f5125ad0d3423e9b442fe1bd4055', '变更影响分析', '查看疑似越界文件、关联功能和对应的判断依据。'),
  shot('code/1bd3cf55e71f8a4963349c3c2ced9f0e', '修复建议与复验', '根据失败项整理修复建议，并对照不同轮次的验收结果。'),
  shot('code/d1cf5254b425d6e03c49174c197fb36b', '历史验收记录', '按任务回看各轮验收结论、问题记录和处理状态。'),
  shot('code/33074329dfbc1731cf7fa60fe01a1ef7', '项目记忆', '区分待审批内容与已批准记忆，支持后续任务复用。'),
]

export const gaze = [
  shot('gaze/figure-1', '相同预算下的回答对比', '在 10% 视觉 Token 预算下，不同选择策略留下的视觉线索不同，模型回答也随之变化。'),
  shot('gaze/figure-2', '关键区域与全图覆盖的协同选择', '先评估视觉区域重要性，再结合 focal 与 spatial 两类 Token 做选择，减少重复信息。'),
  shot('gaze/figure-4', '不同选择策略留下的信息分布', '对比 30% 和 15% 保留率，加入边界框监督与冗余约束后，关键区域更集中，画面覆盖也更完整。'),
  shot('gaze/figure-3', '10% 预算下的 Prefill 延迟', 'Qwen2.5-VL-7B-Instruct 单次 Prefill 总耗时从 335.12 ms 降至 186.48 ms。'),
]

export const lesson = [
  { src: '/media/producer-consumer/manual-initial-state.jpg', title: '初始化共享缓冲区', detail: '先设置缓冲区容量，再观察生产者队列、共享缓冲区和两个消费者的初始状态。' },
  { src: '/media/producer-consumer/manual-queue-ready.jpg', title: '生成待生产队列', detail: '随机队列生成后，产品进入生产队列，等待生产者逐个写入缓冲区。' },
  { src: '/media/producer-consumer/manual-consumers-running.jpg', title: '观察生产与消费', detail: '生产者持续填充缓冲区，两个消费者并行取用产品并累计各自的消费结果。' },
  { src: '/media/producer-consumer/manual-operation-log.jpg', title: '查看运行记录', detail: '逐条回看生产、消费和任务完成信息，核对并发过程中的执行顺序。' },
]

