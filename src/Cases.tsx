import { ArrowLeft } from 'lucide-react'
import { Action, CaseNav, Gallery, Screens, Section, Table } from './Common'
import { codemate, gaze, lesson, order, projects, zhiju, type Project } from './projects'

function MetricGrid({ id }: { id: 'zhiju' | 'codemate' }) {
  const items = projects[id].metrics
  if (!items) return null
  return <div className="case-metrics">{items.map(item => <div key={item.label}><b>{item.value}</b><span>{item.label}</span>{item.note && <small>{item.note}</small>}</div>)}</div>
}

function Flow({ steps }: { steps: string[] }) {
  return <ol className="flow">{steps.map((step, i) => <li key={step}><span>{String(i + 1).padStart(2, '0')}</span><strong>{step}</strong></li>)}</ol>
}

function Zhiju() {
  return <Gallery list={zhiju}>
    <div className="case-lead">
      <strong>什么时候值得花时间整理旧结论？</strong>
      <p>我优先考虑长期跟踪同一课题、反复更新文献综述或实验对比表的研究者。第一次把结论和出处整理到一起要多花时间，后续几轮查证和修订能把这些时间省回来吗？</p>
    </div>
    <Section n={1} title="论文说推理更快，快在哪个阶段？">
      <p>假设我的笔记里写着「压缩视觉 Token 能加快推理」。新论文只报告了预填充耗时，也就是模型开始生成答案前处理输入所用的时间。要判断用户能否更快拿到完整回答，还得看端到端耗时。</p>
      <p>我可以在知据里从这条笔记回到原文，核对两篇论文各自测了什么。如果两篇都只测了预填充，我会把结论改成「在这些实验条件下，压缩视觉 Token 缩短了预填充时间」。</p>
      <Screens items={[zhiju[0]]} eager />
    </Section>
    <Section n={2} title="从一条结论回到当时的实验条件">
      <Flow steps={['记录结论与出处', '导入新论文', '比较新旧证据', '逐条审核建议', '保留修订版本']} />
      <Table columns={['研究中的难点', '知据的设计']} rows={[
        ['记得结论，找不到出处', '从研究认识回到原文，核对摘录、页码和适用条件。'],
        ['不同论文的结果难以比较', '并排展示研究方法、实验条件、指标与局限。'],
        ['新证据出现后，不确定该改哪里', '标出可能受影响的判断，并交给研究者逐条审核。'],
      ]} />
    </Section>
    <Section n={3} title="哪些证据可以写进笔记？">
      <p>读论文时先摘下原句和页码。两篇论文都提到速度提升，就把测试条件、指标和局限放进同一张对比表。只有指标和条件可比，才考虑合并结论。</p>
      <Screens items={zhiju.slice(1, 5)} />
      <p>新论文加入专题后，AI 标出可能受影响的结论、理由和原文。研究者可以逐条采纳或忽略。证据不够时，先把问题留下来。</p>
      <Screens items={zhiju.slice(5, 7)} />
      <Table columns={['影响类型', '判断含义', '研究者的下一步']} rows={[
        ['新增结论', '新论文提出当前认识尚未覆盖的独立发现。', '新增研究认识并关联证据。'],
        ['补充证据', '在可比条件下支持已有判断。', '给已有认识补充原文证据。'],
        ['修正条件', '发现新的适用范围、限制条件或额外代价。', '修订认识并保留历史版本。'],
        ['可能分歧', '在可比条件下出现相反研究结果。', '保留原认识并记录争议证据。'],
        ['待验证问题', '现有材料不足以支持明确判断。', '记录问题，不直接修改研究认识。'],
      ]} />
      <Screens items={zhiju.slice(7)} />
    </Section>
    <Section n={4} title="两条引文都找得到，判断却错了">
      <p>在模拟案例 I23 中，一个病区改用弹性排班后，护理人员的倦怠得分下降了。那段时间病区也增派了人手。模型找对了关联的旧结论，两条引用也都能回查，却把这次变化判成了「修正条件」。</p>
      <div className="scenario-card"><div><span>旧结论</span><b>弹性排班可能降低倦怠</b></div><div><span>模型建议</span><b className="danger-text">修正条件</b></div><div><span>预设答案</span><b>待验证 · 难以区分两项措施的作用</b></div></div>
      <p>我会优先让审核页标出还有哪些条件同时发生了变化。引用能查到，只能说明原文里有这句话。拿它支持哪条判断，仍要单独核对。</p>
      <MetricGrid id="zhiju" />
      <p>我用 DeepSeek Flash 对 30 组模拟案例各测了一次。影响类型和目标结论都匹配才算识别正确。另看 44 条引用，全部通过程序核验，其中 20 条同时匹配预设判断、文档路径和原句。其余引用还需逐条复核。</p>
      <aside><strong>下一步把第一次整理的时间也算进去</strong>我会让研究者用原有笔记工具和知据分别维护难度相近的专题，连续更新几轮。对比建表、查证和修订的总用时，再核对漏改和误改的条数。如果整理负担抵消了后续节省的时间，就先缩小需要维护的内容。</aside>
    </Section>
  </Gallery>
}

function CodeMate() {
  return <Gallery list={codemate}>
    <div className="case-lead">
      <strong>哪些任务值得单独做验收？</strong>
      <p>我优先考虑需要多轮修改、又缺少自动化测试的任务。每次修复后，验收人都要确认上次的问题解决了，之前通过的功能也还能用。如果只是改一句文案，现有测试就能覆盖，单独维护一份清单反而增加了工作量。</p>
    </div>
    <Section n={1} title="演示案例 · 订单状态正确，结算金额却少了">
      <p>我在演示里预设了一个回归问题。订单状态和购物车总额由同一个函数返回。修改后的代码能正确显示中文状态，却只计算了第一件商品的金额。购物车里放入 100 元和 50 元的两件商品，就能复现这个问题。</p>
      <div className="scenario-card"><div><span>原始需求</span><b>订单状态由英文改为中文</b></div><div><span>初步验收</span><b className="success-text">订单状态中文化</b></div><div><span>回归检查</span><b className="danger-text">预期 ¥150 · 实际 ¥100</b></div></div>
      <p>我会把「多件商品合计正确」和「订单状态显示中文」一起列入验收清单。修复金额之后，验收人还得再看一遍订单状态，防止修好一处又改坏另一处。</p>
    </Section>
    <Section n={2} title="每轮修复都沿用最初确认的验收标准">
      <Flow steps={['输入原始需求', '生成并确认验收标准', '分析需求与代码变更', '人工逐项验收', '修复后重新验收']} />
      <p>AI 根据原始需求起草清单。验收人补上容易漏查的旧行为，确认后锁定标准。每次修复都沿用这份清单，逐项记下通过、失败、阻塞或待确认，下一轮可以直接回看上次的证据。</p>
      <Screens items={codemate.slice(0, 5)} />
    </Section>
    <Section n={3} title="从需求查遗漏，从改动查越界">
      <p>只看代码改动，容易漏掉需求里提过、开发时却遗漏的订单状态。只看状态文案，又可能错过金额计算的变化。我把这两种检查分开，让验收人知道每个风险是怎么发现的。</p>
      <Table columns={['分析路径', '核心问题', '输出']} rows={[
        ['需求 → 代码', '需求中的行为是否存在对应实现？', '验收标准、实现线索和需求遗漏提示。'],
        ['代码 → 需求', '本次修改是否符合原始需求范围？', '变更范围、回归风险和越界修改提示。'],
      ]} />
      <Screens items={codemate.slice(5, 7)} />
    </Section>
    <Section n={4} title="人工复验 · 核对退款状态的准确用词">
      <p>另一组离线用例要求退款状态精确显示为 <code>Refund</code>。第一轮漏了这个状态，修复后显示为 <code>Refunded</code>。两轮模型输出都含有不确定项。人工复核时，对照原始标准就能发现第二轮依然不符合要求。</p>
      <Table columns={['AI 可以完成', '用户需要确认']} rows={[
        ['根据需求起草验收清单', '哪些条件必须满足，哪些原有行为必须保留。'],
        ['定位代码并提示风险', '在实际环境中逐项验证功能是否正常。'],
        ['整理失败项和修复建议', '修复后是否满足原始需求并可以交付。'],
      ]} />
      <Screens items={codemate.slice(7)} />
    </Section>
    <Section n={5} title="22 轮离线评测中的误判与不确定项">
      <MetricGrid id="codemate" />
      <p>22 轮都能定位到代码证据，其中 18 轮判断对了改动是否超出需求范围。要判断功能能否交付，还得看实际运行结果。</p>
      <p>为评估直接采用模型结论的风险，我用离线脚本把逐项判断汇总为验收结果。22 轮中有 9 轮含不确定项。其余 13 轮里有 6 轮本应通过，按模型判断却会拒绝其中 3 轮。因此，CodeMate 把最终确认留给验收人。</p>
      <aside><strong>下一步比较漏查和复核耗时</strong>用难度相近、预埋问题已知的修改任务，一组沿用 AI 自检和原有测试，另一组再加 CodeMate。对照两组漏查的问题数，并计入维护清单和排查误报的时间。若没有减少遗漏、复核又更慢，我会把有用的提示放回原有工具。</aside>
    </Section>
  </Gallery>
}

function Gaze() {
  return <Gallery list={gaze}>
    <Section n={1} title="压缩画面时，模型会丢掉哪些线索">
      <p>一张图里的关键信息未必都在最显眼的位置。只按显著性保留 Token，可能留下主体，却丢掉边缘文字、空间关系或上下文。预算越紧，识别质量与推理成本之间的取舍越明显。</p>
      <p>我参与研究 GAZE 的视觉 Token 选择与评估，关注 focal 区域的重要性、spatial 全图覆盖和两者的协同关系。</p>
      <Screens items={[gaze[0]]} eager />
    </Section>
    <Section n={2} title="把效果、保留率和推理成本放在同一个决策里">
      <p>GAZE 先评估各区域的重要性，再组合选择 focal 与 spatial Token。focal 保留语义重点，spatial 补足全图覆盖，冗余约束减少重复信息。研究中需要同时观察模型得分、Token 保留率和 Prefill 延迟，不能只优化其中一个指标。</p>
      <Screens items={gaze.slice(1, 3)} />
    </Section>
    <Section n={3} title="对 AI 产品设计的启发">
      <p>这段研究让我更具体地理解模型效果与性能成本之间的权衡。产品设计中需要把模型能力的有效范围、成本变化和用户可感知结果放在一起评估，再决定哪些场景值得自动化，哪些场景需要保留人工检查。</p>
      <Screens items={[gaze[3]]} />
      <div className="metrics"><div><b>≈98%</b>30% Token 预算下的平均得分，相对完整基线</div><div><b>44%</b>10% Token 预算下的 Prefill 耗时下降</div></div>
    </Section>
  </Gallery>
}

function Lesson() {
  return <Gallery list={lesson}>
    <Section n={1} title="先让学生预测下一步">
      <p>缓冲区满了，生产者要等空位。两个消费者同时来取数据，又要轮流访问缓冲区。我把这两种情况设计成课堂实验，让学生先预测哪个进程会停下来，再运行程序，区分等待资源和互斥访问。</p>
      <Screens items={[lesson[0]]} />
    </Section>
    <Section n={2} title="改变容量和操作顺序，观察谁在等待">
      <p>设置缓冲区容量，生成一条产品数量超过容量的待生产队列。先只启动生产，等缓冲区装满后，观察还有哪些产品在排队。再启动消费，看看消费者取走产品后，生产者什么时候能继续写入。</p>
      <Screens items={lesson.slice(1)} />
      <p>当缓冲区里只剩一件产品时，让学生观察两个消费者中谁取到了它。再对照运行记录、剩余队列和各自的累计值，核对同一件产品有没有被重复取走。</p>
    </Section>
  </Gallery>
}

const content = { zhiju: Zhiju, codemate: CodeMate, gaze: Gaze, 'producer-consumer': Lesson }
export function CasePage({ id }: { id: Project }) {
  const p = projects[id]
  const Content = content[id]
  return <main className={`wrap case ${id}`}>
    <a className="back" href="/#work"><ArrowLeft size={15} />全部项目</a>
    <div className="overview">
      <div><div className="label">{p.kind} · {p.highlight}</div><h1>{p.name}</h1><h2>{p.question}</h2><p>{p.summary}</p></div>
      <div className="role"><span>{p.role}</span><Action id={id} primary /></div>
    </div>
    <Content />
    {(id === 'zhiju' || id === 'codemate') && <div className="read-more"><strong>{p.name} 产品需求文档 · 五章精编版</strong><Action id={id} primary /></div>}
    <CaseNav next={order[(order.indexOf(id) + 1) % order.length]} />
  </main>
}
