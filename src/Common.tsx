import { createContext, useContext, useRef, useState, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, FileText, PlayCircle, X, ZoomIn, ZoomOut } from 'lucide-react'
import { number, projects, type Project, type Shot } from './projects'

export function Action({ id, primary = false }: { id: Project; primary?: boolean }) {
  const { action, secondary } = projects[id]
  const Icon = id === 'producer-consumer' ? PlayCircle : FileText
  return <a className={`action ${primary ? 'primary' : ''}`} href={secondary}
    {...(id === 'gaze' ? { target: '_blank', rel: 'noreferrer' } : {})}>
    <Icon size={16}/>{action}{id === 'gaze' && <ArrowUpRight size={15}/>}
  </a>
}

export function Section({ n, title, children, id }: { n: number; title: string; children: ReactNode; id?: string }) {
  return <section className="section" id={id}>
    <h2><span>{number(n-1)}</span>{title}</h2>{children}
  </section>
}

export function Table({ columns, rows }: { columns: string[]; rows: string[][] }) {
  return <div className="table-scroll" tabIndex={0}><table>
    <thead><tr>{columns.map(c => <th scope="col" key={c}>{c}</th>)}</tr></thead>
    <tbody>{rows.map(([first, ...cells]) => <tr key={first}><th scope="row">{first}</th>
      {cells.map((cell, i) => <td key={i}>{cell}</td>)}
    </tr>)}</tbody>
  </table></div>
}

const GalleryContext = createContext<(item: Shot) => void>(() => {})

export function Screens({ items, eager = false }: { items: Shot[]; eager?: boolean }) {
  const show = useContext(GalleryContext)
  return <div className={`screens ${items.length > 1 ? 'pair' : ''}`}>
    {items.map(item => <figure key={item.src}>
      <button className="preview" onClick={() => show(item)} aria-label={`放大查看${item.title}`}>
        <img src={item.src} alt={item.title} loading={eager ? 'eager' : 'lazy'}/>
        <span><ZoomIn size={17}/></span>
      </button>
      <figcaption><strong>{item.title}</strong>{item.detail}</figcaption>
    </figure>)}
  </div>
}

export function Gallery({ list, children }: { list: Shot[]; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState(0)
  const [zoom, setZoom] = useState(false)
  const item = list[index]
  function select(i: number) {
    setZoom(false)
    setIndex((i + list.length) % list.length)
  }
  return <GalleryContext.Provider value={shot => {
    select(list.indexOf(shot))
    dialog.current?.showModal()
  }}>
    {children}
    <dialog ref={dialog} aria-label="查看项目截图" onClick={e => {
      if (e.target === e.currentTarget) dialog.current?.close()
    }} onKeyDown={e => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault()
        select(index + (e.key === 'ArrowLeft' ? -1 : 1))
      }
    }}>
      <div className="gallery-tools">
        <button aria-label="上一张" onClick={() => select(index-1)}><ChevronLeft/></button>
        <span aria-live="polite">{index+1} / {list.length}　{item.title}</span>
        <button aria-label="下一张" onClick={() => select(index+1)}><ChevronRight/></button>
        <button aria-label={zoom ? '适应屏幕' : '查看原图'} onClick={() => setZoom(!zoom)}>{zoom ? <ZoomOut/> : <ZoomIn/>}</button>
        <button aria-label="关闭" onClick={() => dialog.current?.close()}><X/></button>
      </div>
      <div className={zoom ? 'enlarged' : 'fit'} key={`${index}-${zoom}`}>
        <img src={item.src} alt={item.detail} onClick={() => setZoom(!zoom)}/>
      </div>
    </dialog>
  </GalleryContext.Provider>
}

export function CaseNav({ next }: { next: Project }) {
  return <nav className="case-nav" aria-label="其他项目">
    <a href="/#work"><ArrowLeft size={17}/>全部项目</a>
    <a href={projects[next].href}>{projects[next].name}<ArrowRight size={17}/></a>
  </nav>
}
