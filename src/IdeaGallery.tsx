import { ArrowUpRight, MousePointerClick, Play, Zap } from 'lucide-react'
import { ideas, ideaPath, demoPath, clock } from './ideas'
import { IdeaArt } from './IdeaArt'
import './ideas.css'

export function IdeaGallery() {
  return <section className="project-group ideas" id="ideas" aria-labelledby="ideas-title">
    <div className="ig-heading">
      <h2 id="ideas-title">灵光一闪<Zap size={23} fill="#ffdc56" aria-hidden /></h2>
      <p>五个产品原型，点开卡片看设计思路</p>
    </div>
    <ol className="ig-list">
      {ideas.map(({id, name, tagline, demo}, i) => {
        const video = demo.kind === 'video'
        return <li key={id} id={'idea-' + id} className={'ig-card ' + id}>
          <a className="ig-detail" href={ideaPath(id)} aria-label={name + ' · 项目介绍'}>
            <div className="ig-cover"><IdeaArt id={id}/></div>
            <h3><span>{i+1}</span>{name}<ArrowUpRight size={17} aria-hidden /></h3>
            <p>{tagline[0]}<br/>{tagline[1]}</p>
          </a>
          <a className="ig-demo" href={demoPath(demo)} target="_blank" rel="noreferrer"
            aria-label={name + (video ? ' · 看演示视频' : ' · 体验交互原型')}>
            {video ? <><Play size={13} fill="currentColor"/>看演示<small>{clock(demo.seconds)}</small></>
              : <><MousePointerClick size={16}/>体验原型<small>H5</small></>}
          </a>
        </li>
      })}
    </ol>
  </section>
}
