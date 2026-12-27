import { useEffect, useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, MousePointerClick, Play } from 'lucide-react'
import { ideas, ideaPath, demoPath, clock, type IdeaId } from './ideas'
import { sectionTitles, stories } from './IdeaStories'
import { IdeaArt } from './IdeaArt'

export function IdeaDetail({ideaId}:{ideaId:IdeaId}) {
  const index = ideas.findIndex(item => item.id === ideaId)
  const {name, category, headline, intro, status, demo} = ideas[index]
  const prev = ideas[(index + ideas.length - 1) % ideas.length]
  const next = ideas[(index + 1) % ideas.length]
  const story = stories[ideaId]
  const [active, setActive] = useState(0)

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll('.id-part'))
    function sync() {
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      const passed = nodes.filter(n => n.getBoundingClientRect().top <= 100)
      setActive(atEnd ? nodes.length - 1 : Math.max(0, passed.length - 1))
    }
    sync()
    window.addEventListener('scroll', sync, {passive:true})
    window.addEventListener('resize', sync)
    return () => {
      window.removeEventListener('scroll', sync)
      window.removeEventListener('resize', sync)
    }
  }, [])

  return <main className={'wrap idea-page ' + ideaId}>
    <nav className="id-top" aria-label="项目导航">
      <a href={'/#idea-' + ideaId}><ArrowLeft size={16}/>灵光一闪</a>
      <div>{ideas.map((entry,i) => <a key={entry.id} href={ideaPath(entry.id)} aria-label={entry.name}
        aria-current={i === index ? 'page' : undefined}>0{i+1}</a>)}</div>
    </nav>
    <div className="id-hero">
      <div>
        <div className="id-eyebrow"><span/>{category}</div>
        <h1>{name}</h1>
        <h2>{headline.split(/(?<=，)/).map(phrase => <span key={phrase}>{phrase}</span>)}</h2>
        <p>{intro}</p>
        <div className="id-demo">
          <a href={demoPath(demo)} target="_blank" rel="noreferrer">
            {demo.kind === 'video' ? <><Play size={14} fill="currentColor"/>看演示 {clock(demo.seconds)}</>
              : <><MousePointerClick size={17}/>体验原型</>}
          </a>
          <a className="id-jump" href={'#part-' + (sectionTitles.indexOf('商业模式') + 1)}>商业模式 <ArrowDown size={15} aria-hidden/></a>
        </div>
        <small>{status}</small>
      </div>
      <IdeaArt id={ideaId}/>
    </div>
    <div className="id-layout">
      <nav className="id-rail" aria-label="项目介绍目录">
        {sectionTitles.map((title,i) => <a key={title} aria-current={active === i ? 'location' : undefined}
          href={'#part-' + (i+1)}><span>0{i+1}</span>{title}</a>)}
      </nav>
      <article className="id-story">
        {sectionTitles.map((title,i) => <section className="id-part" key={title} id={'part-' + (i+1)}>
          <h2 id={title === 'AI 能力设计' ? 'ai' : undefined}><span>0{i+1}</span>{title}</h2>
          {story[title]}
        </section>)}
      </article>
    </div>
    <nav className="id-bottom" aria-label="更多项目">
      <a href={ideaPath(prev.id)}><ArrowLeft size={16}/>{prev.name}</a>
      <a href="/#ideas">全部项目</a>
      <a href={ideaPath(next.id)}>{next.name}<ArrowRight size={16}/></a>
    </nav>
  </main>
}
