import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowUp, ChevronDown } from 'lucide-react'
import { Section } from './Common'
import { projects, number, type Product } from './projects'
import { zhijuChapters } from './ZhijuPrd'
import { codemateChapters } from './CodeMatePrd'

export function PrdPage({ id }: { id: Product }) {
  const project = projects[id]
  const chapters = id === 'zhiju' ? zhijuChapters : codemateChapters
  const [active, setActive] = useState(0)
  const menu = useRef<HTMLDetailsElement>(null)
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('.document section'))
    function highlight() {
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      const visible = sections.filter(s => s.getBoundingClientRect().top <= 130)
      setActive(atEnd ? sections.length - 1 : Math.max(0, visible.length - 1))
    }
    highlight()
    window.addEventListener('scroll', highlight, { passive: true })
    return () => window.removeEventListener('scroll', highlight)
  }, [])
  const links = <nav aria-label="文档章节">{chapters.map(({ title }, i) =>
    <a key={title} href={`#chapter-${i + 1}`} aria-current={active === i ? 'location' : undefined}
      onClick={() => { if (menu.current) menu.current.open = false }}><span>{number(i)}</span>{title}</a>
  )}</nav>
  return <main className={`wrap prd ${id}`}>
    <a className="back" href={project.href}><ArrowLeft size={15} />返回{project.name}项目介绍</a>
    <div className="prd-head">
      <div className="label">{project.kind} · {project.highlight}</div>
      <h1>{project.name} 产品需求文档</h1>
      <p>韩蓓蓓　/　五章精编版</p>
      <p className="prd-note">本文档用于说明产品决策、验证状态与下一步计划</p>
    </div>
    <div className="reading">
      <div className="toc"><strong>文档目录</strong>{links}</div>
      <details ref={menu}><summary>目录　{number(active)}　{chapters[active].title}<ChevronDown size={18} /></summary>{links}</details>
      <article className="document">{chapters.map(({ title, body }, i) =>
        <Section key={title} n={i + 1} id={`chapter-${i + 1}`} title={title}>{body}</Section>
      )}</article>
    </div>
    <nav className="case-nav"><a href={project.href}><ArrowLeft size={16} />返回项目介绍</a><a href="#top">回到目录<ArrowUp size={16} /></a></nav>
  </main>
}
