import { ArrowLeft } from 'lucide-react'
import { Action, CaseNav, Gallery, Screens, Section, Table } from './Common'
import { codemate, gaze, lesson, order, projects, zhiju, type Project } from './projects'

function Zhiju() {
  return <Gallery list={zhiju}>
    <Screens items={[zhiju[0]]} eager/>
    <Section n={1} title="把研究结论和证据放在一起">
      <p>写综述时，研究者常常要回头确认一条结论出自哪篇论文、在什么条件下成立。等到新论文给出不同结果，还得弄清楚，两篇论文讨论的是不是同一个问题。</p>
      <p>我把知据的工作台设计成围绕研究问题组织文献。研究者可以把一条判断、它的适用条件和原文证据存为一条“研究认识”，后续阅读时再补充或修正。</p>
      <Table columns={['研究中的断点', '知据的设计回应']} rows={[
        ['记得结论，找不到出处', '从研究认识回到原文，核对摘录和页码。'],
        ['不同论文的结果难以比较', '并排展示研究方法、实验条件和评价指标。'],
        ['新证据出现后，不确定该改哪里', '标出可能受影响的判断，交给研究者逐条审核。'],
      ]}/>
    </Section>
    <Section n={2} title="从单篇阅读到跨文献比较">
      <p>在 PDF 中划选关键段落，知据会随批注一起保存原文和页码。研究者可以把这段话加入笔记，也可以把它作为证据关联到专题。</p>
      <Screens items={zhiju.slice(1, 3)}/>
      <p>跨文献问答帮助研究者梳理几篇论文的共识和分歧。遇到看似矛盾的结果，可以打开对比矩阵，逐项核对实验条件和指标，再判断这些结果能否直接比较。</p>
      <Screens items={zhiju.slice(3, 5)}/>
    </Section>
    <Section n={3} title="新论文会改变哪些判断？">
      <p>新文献加入专题后，知据会对照已有认识，列出可能受影响的判断和相关原文。研究者核对证据后，可以补充依据、修正适用条件或记录分歧。证据不足时，可以先把问题留待验证。</p>
      <Screens items={zhiju.slice(5, 7)}/>
    </Section>
    <Section n={4} title="追溯结论的变化，保留独立的笔记">
      <p>研究者采纳建议后，知据只更新对应的研究认识，并留下版本记录，方便日后回看判断为何改变。未采纳的建议不会改动原有结论。</p>
      <p>个人笔记独立保存。需要润色时，研究者可以选中一段文字，预览改写建议，确认后再替换。</p>
      <Screens items={zhiju.slice(7)}/>
    </Section>
  </Gallery>
}

function CodeMate() {
  return <Gallery list={codemate}>
    <Screens items={[codemate[0]]} eager/>
    <Section n={1} title="验收要回答的两个问题">
      <p>拿到 AI 修改的代码后，产品经理和独立开发者要从两个方向检查。对照原始需求，有哪些功能可能漏做了？回看代码变更，又有哪些原本正常的功能可能受到影响？</p>
      <p>我把这两项检查放进同一个验收任务。用户先确定什么算完成，再对照代码线索逐项实测。即使中途需要多次修复，每轮复验也沿用最初确认的标准。</p>
    </Section>
    <Section n={2} title="创建验收任务">
      <p>选择本地项目，输入原始需求，再确定从哪个版本开始比较代码。用户可以在开发前创建任务，也可以在开发完成后补建。</p>
      <p>CodeMate 支持浅色与深色模式切换，并自动保存用户的主题偏好。</p>
      <Screens items={codemate.slice(1, 3)}/>
    </Section>
    <Section n={3} title="管理验收标准">
      <p>CodeMate 将需求拆成一份可编辑的验收清单。用户可以补上容易遗漏的边界条件，写明哪些原有功能必须保持不变，再确认这份清单。</p>
      <Screens items={codemate.slice(3, 5)}/>
    </Section>
    <Section n={4} title="分析变更与复验">
      <p>CodeMate 采用<strong>多 Agent 工作流</strong>。验收 Agent 逐条查找需求对应的代码证据，变更影响 Agent 同时分析 Git 变更，标出疑似超出需求范围的修改和需要回归检查的功能。</p>
      <p>系统检查证据是否齐全，将两路结果汇总成报告。用户可以向问答 Agent 追问风险依据，再到实际运行环境中验证。</p>
      <Screens items={codemate.slice(5, 7)}/>
      <p>遇到未通过的项目，用户可以把修复建议交给开发者，修复后再按原清单复验。每轮结果都会保留，反复出现的问题还可以经用户批准后存入项目记忆。</p>
      <Screens items={codemate.slice(7)}/>
    </Section>
    <Section n={5} title="AI 能力与人工边界">
      <p>找到相关代码只能说明有实现线索。功能是否按预期运行、这次修改能否交付，最终由用户根据实测结果判断。</p>
      <Table columns={['AI 可以完成', '用户需要确认']} rows={[
        ['根据需求起草验收清单', '哪些条件必须满足，哪些原有行为需要保留。'],
        ['查找相关代码，提示遗漏和回归风险', '在实际环境中逐项验证功能，判断改动是否必要。'],
        ['根据未通过项整理修复建议', '修复后按原标准复验，决定能否交付。'],
      ]}/>
    </Section>
  </Gallery>
}

function Gaze() {
  return <Gallery list={gaze}>
    <Section n={1} title="压缩画面时，模型会丢掉哪些线索？">
      <p>一张图里的关键信息未必都在最显眼的位置。只按显著性保留 Token，可能留下主体，却丢掉边缘文字或上下文。预算越紧，越需要权衡识别质量和推理成本。</p>
      <p>GAZE 把选择拆成两件事：优先保留与任务相关的区域，同时让画面其他位置也留下代表性信息。下面对比了相同 10% 预算下，不同策略对应的模型回答。</p>
      <Screens items={[gaze[0]]} eager/>
    </Section>
    <Section n={2} title="让关键区域和画面覆盖同时在线">
      <p>GAZE 先评估各区域的重要性，再组合选择 focal 与 spatial Token。focal 保留语义重点，spatial 补足画面覆盖，冗余约束减少重复。这样在相同预算下，可以兼顾局部细节与全图信息。</p>
      <Screens items={[gaze[1]]}/>
      <p>不同策略留下的信息分布也有差异。加入边界框监督后，选择更聚焦于目标区域；再加入冗余约束，可以减少重复，并补足其他位置的信息。</p>
      <Screens items={[gaze[2]]}/>
    </Section>
    <Section n={3} title="用质量和耗时一起衡量压缩效果">
      <p>保留 30% 视觉 Token 时，GAZE 的平均得分约为完整基线的 98%。在 10% 预算下，Qwen2.5-VL-7B-Instruct 单次 Prefill 从 335.12 ms 降至 186.48 ms，约缩短 44%。</p>
      <Screens items={[gaze[3]]}/>
      <div className="metrics">
        <div><b>≈98%</b>30% Token 预算下的平均得分，相对完整基线</div>
        <div><b>1.8×</b>10% Token 预算下的 Prefill 加速</div>
      </div>
    </Section>
  </Gallery>
}

function Lesson() {
  return <Gallery list={lesson}>
    <Section n={1} title="先让学生预测下一步">
      <p>讲进程同步时，学生能记住「满了就等」，却容易把等待和互斥混在一起。我负责团队策划和微课制作，把两种情况拆成能在模拟页面里重复操作的课堂实验。</p>
      <Screens items={[lesson[0]]}/>
    </Section>
    <Section n={2} title="改变容量和操作顺序，观察谁在等待">
      <p>设定缓冲区容量，生成随机队列。连续生产直到缓冲区满，再尝试放入一个物品。此时生产者需要等待空位。让一位消费者取走队首物品，观察生产怎样继续。</p>
      <Screens items={lesson.slice(1)}/>
      <p>再把缓冲区留到只剩一件物品，让两个消费者先后尝试取用。互斥保证同一时刻只有一个进程操作共享区域。最后对照日志、剩余队列和两人的累加和，检查有没有漏取或重复取用。</p>
    </Section>
  </Gallery>
}

const content = { zhiju: Zhiju, codemate: CodeMate, gaze: Gaze, 'producer-consumer': Lesson }
export function CasePage({ id }: { id: Project }) {
  const p = projects[id]
  const Content = content[id]
  return <main className={`wrap case ${id}`}>
    <a className="back" href="/#work"><ArrowLeft size={15}/>全部项目</a>
    <div className="overview">
      <div><div className="label">{p.kind} · {p.highlight}</div>
        <h1>{p.name}</h1><h2>{p.question}</h2><p>{p.summary}</p></div>
      <div className="role"><span>{p.role}</span><Action id={id} primary/></div>
    </div>
    <Content/>
    {(id === 'zhiju' || id === 'codemate') && <div className="read-more"><strong>{p.name} 产品需求文档 · 六章精编版</strong><Action id={id} primary/></div>}
    <CaseNav next={order[(order.indexOf(id)+1)%order.length]}/>
  </main>
}

