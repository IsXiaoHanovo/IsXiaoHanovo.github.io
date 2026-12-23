import { ArrowLeft } from 'lucide-react'
import { Action, CaseNav, Gallery, Screens, Section, Table } from './Common'
import { codemate, gaze, lesson, order, projects, zhiju, type Project } from './projects'

function MetricGrid({ items }: { items: { value: string; label: string; note?: string }[] }) {
  return <div className="case-metrics">{items.map(item => <div key={item.label}><b>{item.value}</b><span>{item.label}</span>{item.note && <small>{item.note}</small>}</div>)}</div>
}

function Flow({ steps }: { steps: string[] }) {
  return <ol className="flow">{steps.map((step, i) => <li key={step}><span>{String(i + 1).padStart(2, '0')}</span><strong>{step}</strong></li>)}</ol>
}

function Zhiju() {
  return <Gallery list={zhiju}>
    <div className="case-lead">
      <strong>核心判断</strong>
      <p>知据最重要的价值不是替研究者回答一次问题，而是帮助研究者判断新证据是否改变了已有认识，并保留这个判断的依据和版本。</p>
    </div>
    <Section n={1} title="从单次文献理解，到持续更新研究认识">
      <p>在自己的视觉大模型研究中，我反复遇到同一个工作断点。读完一篇新论文后，需要回看已有结论、实验条件和原文证据，判断新结果究竟是补充、修正，还是提出了潜在分歧。</p>
      <p>因此我把知据的核心场景定义为持续更新研究结论。用户先整理已有结论，再导入新论文，由 AI 比较新旧证据，最后由研究者审核并决定是否更新。</p>
      <Flow steps={['整理已有结论', '导入新论文', '比较新旧证据', '研究者审核', '更新结论并保留版本']} />
      <Table columns={['研究中的断点', '知据的设计回应']} rows={[
        ['记得结论，找不到出处', '从研究认识回到原文，核对摘录、页码和适用条件。'],
        ['不同论文的结果难以比较', '并排展示研究方法、实验条件、指标与局限。'],
        ['新证据出现后，不确定该改哪里', '标出可能受影响的判断，并交给研究者逐条审核。'],
      ]} />
    </Section>
    <Section n={2} title="先建立研究认识，再分析新文献影响">
      <p>研究者可以在文献库中阅读和提问，也可以将论文中的原文摘录保存为研究证据。跨文献问答与对比矩阵帮助用户梳理共同结论和差异，但所有判断都需要能够回到原文。</p>
      <Screens items={zhiju.slice(1, 5)} />
      <p>当新论文加入专题后，系统不直接覆盖已有内容，而是输出影响类型、判断理由和证据引用。证据不足时，结果进入“待验证问题”，保留人工判断空间。</p>
      <Screens items={zhiju.slice(5, 7)} />
    </Section>
    <Section n={3} title="用五类影响类型表达研究认识的变化">
      <Table columns={['影响类型', '判断含义', '研究者的下一步']} rows={[
        ['新增结论', '新论文提出当前认识尚未覆盖的独立发现。', '新增研究认识并关联证据。'],
        ['补充证据', '在可比条件下支持已有判断。', '给已有认识补充原文证据。'],
        ['修正条件', '发现新的适用范围、限制条件或额外代价。', '修订认识并保留历史版本。'],
        ['可能分歧', '在可比条件下出现相反研究结果。', '保留原认识并记录争议证据。'],
        ['待验证问题', '现有材料不足以支持明确判断。', '记录问题，不直接修改研究认识。'],
      ]} />
      <Screens items={zhiju.slice(7)} />
    </Section>
    <Section n={4} title="评测结果、错误分析与下一步迭代">
      <p>我使用 DeepSeek Flash 对 30 组模拟案例进行单次在线评测。材料用于流程和模型能力测试，不能推断真实论文场景下的准确率。</p>
      <MetricGrid items={[{ value: '83.3%', label: '精确率' }, { value: '80.0%', label: '发现率' }, { value: '81.6%', label: '综合结果' }]} />
      <p>评测中，AI 对不确定问题的判断更容易出错，部分支持已有结论的证据也会漏掉。下一版优先增加证据充分性检查和不确定性提示，再通过真实科研任务验证研究者是否真的减少了回查与更新成本。</p>
      <aside><strong>已验证与待验证</strong>已验证的是模拟案例中的影响识别结果。真实用户完成科研任务所需的时间、采纳率和研究结论质量，仍待后续验证。</aside>
    </Section>
  </Gallery>
}

function CodeMate() {
  return <Gallery list={codemate}>
    <div className="case-lead">
      <strong>产品定位</strong>
      <p>AI 编程工具负责实现需求，CodeMate 负责帮助用户检查需求是否真正完成。产品提供证据和检查建议，最终验收由用户在运行环境中确认。</p>
    </div>
    <Section n={1} title="购物车案例：表面完成，实际仍有回归">
      <p>预设需求是“将订单状态由英文改为中文”。如果只检查目标文字，结果看起来已经完成。但进一步检查购物车的原有行为时，商品 A 为 ¥100、商品 B 为 ¥50，预期金额应为 ¥150，实际金额却只有 ¥100。</p>
      <div className="scenario-card"><div><span>原始需求</span><b>订单状态由英文改为中文</b></div><div><span>初步验收</span><b className="success-text">订单状态中文化</b></div><div><span>回归检查</span><b className="danger-text">预期 ¥150 · 实际 ¥100</b></div></div>
      <p>这个购物车是预设演示案例，用来说明只检查目标需求可能遗漏回归缺陷。CodeMate 的价值在于把需求验收和变更影响放进同一个任务里。</p>
    </Section>
    <Section n={2} title="把一次交付拆成可复验的闭环">
      <Flow steps={['输入原始需求', '生成并确认验收标准', '分析需求与代码变更', '人工逐项验收', '修复后重新验收']} />
      <p>验收标准确认后，后续每一轮复验沿用同一份依据。用户可以记录通过、失败、阻塞或待确认，系统保留每一轮的证据与结果，避免多轮修复后无法追溯。</p>
      <Screens items={codemate.slice(0, 5)} />
    </Section>
    <Section n={3} title="同时检查需求和代码改动">
      <p>只分析代码变更，可能找不到原始需求中没有实现的部分。只检查需求实现，又可能忽略与需求无关的额外修改。因此 CodeMate 设计两条分析路径。</p>
      <Table columns={['分析路径', '核心问题', '输出']} rows={[
        ['需求 → 代码', '需求中的行为是否存在对应实现？', '验收标准、实现线索和需求遗漏提示。'],
        ['代码 → 需求', '本次修改是否符合原始需求范围？', '变更范围、回归风险和越界修改提示。'],
      ]} />
      <Screens items={codemate.slice(5, 7)} />
      <p>系统把需求理解、代码改动检查和报告汇总分开处理，再相互核对结果。证据不足时标记为待验证，不能直接给出通过结论。</p>
    </Section>
    <Section n={4} title="人工验收是交付边界">
      <p>定位到相关代码只能说明存在实现线索，不能证明功能在真实环境中按预期运行。用户需要在项目中实测，并对最终结果主动确认。</p>
      <Table columns={['AI 可以完成', '用户需要确认']} rows={[
        ['根据需求起草验收清单', '哪些条件必须满足，哪些原有行为必须保留。'],
        ['定位代码并提示风险', '在实际环境中逐项验证功能是否正常。'],
        ['整理失败项和修复建议', '修复后是否满足原始需求并可以交付。'],
      ]} />
      <Screens items={codemate.slice(7)} />
    </Section>
    <Section n={5} title="评测结果与人工确认边界">
      <p>基于 20 个案例、22 轮验收测试进行离线评测。以下结果只说明系统是否找到文件、拆分检查标准并关联代码证据，不代表真实用户场景下的验收准确率。</p>
      <MetricGrid items={[{ value: '20 个案例 / 22 轮', label: '离线验收测试' }, { value: '18/22', label: '识别越界修改', note: '81.8% · 模型辅助分析' }, { value: '22/22', label: '证据路径覆盖' }]} />
      <p>在 22 轮模型辅助分析中，CodeMate 有 18 轮正确判断代码改动是否超出原始需求范围。该指标只反映代码范围分析能力。AI 可以根据需求整理检查清单、找到代码中的相关线索并提示风险，用户仍需实际操作、逐项复核，并手动确认最终是否通过。CodeMate 不能自动替代验收。</p>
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
      <p>“满了就等、空了就等”容易被学生记住，却不容易理解等待和互斥的差别。我作为团队负责人，负责项目规划、交互设计与微课制作，把抽象规则拆成可以在页面中重复操作的课堂实验。</p>
      <Screens items={[lesson[0]]} />
    </Section>
    <Section n={2} title="改变容量和操作顺序，观察谁在等待">
      <p>设置缓冲区容量，生成随机队列，连续生产直到缓冲区满，再尝试放入一个产品。让一个消费者取走队首产品，观察生产者如何继续。再把缓冲区留到只剩一个位置，让两个消费者先后尝试取用，核对运行日志、剩余队列和两人的累计和。</p>
      <Screens items={lesson.slice(1)} />
      <p>设计重点是把需求理解、交互拆解、团队协调和教学视频制作连成一个可交付的学习体验。</p>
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
