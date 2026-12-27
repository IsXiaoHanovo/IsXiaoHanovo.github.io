import { ArrowDownRight, ArrowUpRight, Award, BriefcaseBusiness, ChevronLeft, ChevronRight, GraduationCap } from 'lucide-react'
import { Action } from './Common'
import { IdeaGallery } from './IdeaGallery'
import { codemate, lesson, number, order, projects, zhiju, type Project } from './projects'
import { useState } from 'react'

const previews = {
  zhiju: [zhiju[0], zhiju[4], zhiju[6]],
  codemate: [codemate[0], codemate[5], codemate[6]],
  'producer-consumer': lesson,
} satisfies Record<Exclude<Project, 'gaze'>, typeof zhiju>

function ProjectPreview({ id, eager }: { id: Project; eager: boolean }) {
  const [index, setIndex] = useState(0)
  if (id === 'gaze') {
    return <figure className="cover gaze-cover" aria-label="GAZE 论文方法图">
      <img alt="GAZE 方法框架图，展示视觉重要性评分、框选择监督，以及 Focal 和 Spatial 协同选择通道" src="/media/gaze-method.jpg" loading={eager ? 'eager' : 'lazy'} />
      <figcaption><span>GAZE · Focal-Spatial 方法框架</span><small>论文方法图</small></figcaption>
    </figure>
  }
  const shots = previews[id]
  const current = shots[index]
  function select(offset: number) {
    setIndex((index + offset + shots.length) % shots.length)
  }
  return <figure className="cover" aria-label={`${projects[id].name} 截图预览`}>
    <img alt={current.title} src={current.src} loading={eager ? 'eager' : 'lazy'} />
    <figcaption>
      <span aria-live="polite">{current.title}</span>
      <button aria-label="上一张预览" onClick={() => select(-1)}><ChevronLeft size={17} /></button>
      <small>{index + 1} / {shots.length}</small>
      <button aria-label="下一张预览" onClick={() => select(1)}><ChevronRight size={17} /></button>
    </figcaption>
  </figure>
}

function Metrics({ id }: { id: Project }) {
  const metrics = projects[id].metrics
  if (!metrics) return null
  return <div className="project-metrics" aria-label={`${projects[id].name}成果数据`}>
    {metrics.map(metric => <div key={metric.label}>
      <b>{metric.value}</b><span>{metric.label}</span>{metric.note && <small>{metric.note}</small>}
    </div>)}
  </div>
}

function ProjectRow({ id, eager }: { id: Project; eager: boolean }) {
  const project = projects[id]
  return <article className={`project ${id}`}>
    <div className="copy">
      <div className="label"><span>{number(order.indexOf(id))}</span>{project.kind} · {project.highlight}</div>
      <h3>{project.name}</h3>
      <strong>{project.question}</strong>
      <p>{project.summary}</p>
      <Metrics id={id} />
      <ul className="project-tags" aria-label="产品能力">
        {project.tags.map(tag => <li key={tag}>{tag}</li>)}
      </ul>
      <div className="actions">
        <a className="action primary" href={project.href}>项目介绍<ArrowUpRight size={16} /></a>
        <Action id={id} />
      </div>
    </div>
    <ProjectPreview id={id} eager={eager} />
  </article>
}

function WorkSketch() {
  return <svg className="sketch" viewBox="0 0 420 240" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="204" cy="122" r="102" fill="#e9effb" stroke="none" />
    <path d="M28 157C-8 83 97 40 216 62S422 172 371 196C333 214 253 207 213 192" strokeDasharray="5 7" strokeWidth="1.6" />
    <g transform="rotate(-11 153 121)">
      <rect x="75" y="42" width="136" height="167" rx="6" fill="#bed3f8" />
      <rect x="83" y="34" width="136" height="167" rx="6" fill="#fffef9" />
      <path d="M105 59H161M105 69H194" strokeWidth="4" />
      <path d="M104 94H180" stroke="#ffdf4f" strokeWidth="11" />
      <path d="M105 87H197M105 95H183M105 103H193M105 111H158M105 176H185M105 184H162" strokeWidth="1.7" />
      <path d="M105 127V163H147M111 151L120 141L129 146L145 127" />
      <circle cx="145" cy="127" r="3" fill="#ffdb35" />
      <path d="M182 49V29a6 6 0 0 1 12 0v22a4 4 0 0 1-8 0V32" />
    </g>
    <g transform="rotate(6 267 131)">
      <rect x="182" y="76" width="174" height="122" rx="9" fill="#305798" />
      <rect x="178" y="70" width="174" height="122" rx="9" fill="#fffef9" />
      <path d="M178 94H352" />
      <circle cx="192" cy="82" r="3.5" fill="#f8d432" /><circle cx="204" cy="82" r="3.5" /><circle cx="216" cy="82" r="3.5" />
      <path d="M218 117L202 131L218 145M254 117L270 131L254 145M244 110L228 152" strokeWidth="4" />
      <path d="M202 170H248M259 170H275" stroke="#94b1df" strokeWidth="5" />
    </g>
    <circle cx="323" cy="174" r="40" fill="#ffdf48" /><path d="M305 173L317 185L343 160" strokeWidth="6" />
    <path d="M321 47L328 28M333 54L353 43M36 66Q48 66 48 50Q48 66 60 66Q48 66 48 82Q48 66 36 66ZM380 116Q392 116 392 100Q392 116 404 116Q392 116 392 132Q392 116 380 116Z" fill="#ffdf48" />
    <path d="M119 222Q151 216 179 219M193 221H253" strokeWidth="1.6" />
  </svg>
}

function About() {
  return <section id="about" aria-label="教育与经历">
    <div className="education">
      <h2><GraduationCap />教育背景</h2>
      <h3>安徽大学 <span>2028 届</span></h3>
      <p>人工智能 · 硕士在读</p>
      <a className="honors" href="/media/certificates-collage.jpg" target="_blank" rel="noreferrer">
        <img loading="lazy" width="704" height="601" src="/media/certificates-collage.jpg" alt="获奖证书拼图" />
        <div><strong><Award size={18} />在校荣誉</strong><p>奖学金、学生工作与竞赛证书</p><span>查看证书 <ArrowUpRight size={15} /></span></div>
      </a>
    </div>
    <div className="experience">
      <h2><BriefcaseBusiness />校园经历</h2>
      <h3>班级副班长</h3>
      <div className="terms"><div>硕士期间 <span>2025.09 至今</span></div><div>本科期间 <span>2023.09–2025.06</span></div></div>
      <p>协助管理班级日常事务、组织集体活动，传达通知并协调师生沟通。</p>
      <h3>就业创业指导中心学生助理</h3>
      <div className="terms">2023.03–2024.05</div>
      <p>协助组织招聘会和宣讲会，参与企业对接、活动协调及信息传达。</p>
    </div>
  </section>
}

function ProjectGroup({ title, ids }: { title: string; ids: Project[] }) {
  return <section className="project-group">
    <div className="work-heading"><h2>{title}<ArrowDownRight size={22} /></h2></div>
    {ids.map((id, index) => <ProjectRow key={id} id={id} eager={index === 0} />)}
  </section>
}

export function Home() {
  const productIds = order.filter(id => projects[id].category === 'product')
  const otherIds = order.filter(id => projects[id].category === 'research')
  return <main className="wrap home">
    <section className="intro">
      <div>
        <div className="label">求职方向 · AI 产品经理实习生</div>
        <h1>你好，我是<span>韩蓓蓓</span></h1>
        <strong>安徽大学 · 人工智能硕士在读 · 2028 届</strong>
        <p>拥有大模型研究与 AI 产品实践背景，关注 AI 如何解决真实用户问题，具备从需求分析、产品设计到 AI 能力评估与原型落地的完整实践经验。</p>
        <div className="availability"><span>可立即到岗</span><span>实习六个月</span><span>微信：xiaohan_-w-</span></div>
        <div className="hero-actions"><a className="action primary" href="#work">查看产品作品<ArrowUpRight size={16} /></a><a className="action" href="#contact">联系我<ArrowUpRight size={16} /></a></div>
      </div>
      <WorkSketch />
    </section>
    <section className="hero-stats" aria-label="个人成果概览">
      <div><b>2 个</b><span>独立 AI 产品</span></div><div><b>CCF-A</b><span>大模型科研成果</span></div><div><b>0→1</b><span>产品落地实践</span></div>
    </section>
    <section id="work">
      <ProjectGroup title="精选 AI 产品" ids={productIds} />
      <ProjectGroup title="科研与其他实践" ids={otherIds} />
      <IdeaGallery />
    </section>
    <About />
  </main>
}
