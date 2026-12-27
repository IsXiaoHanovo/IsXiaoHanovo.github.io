import { useEffect } from 'react'
import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { order, projects } from './projects'
import { Home } from './Home'
import { CasePage } from './Cases'
import { PrdPage } from './Prd'
import { IdeaDetail } from './IdeaDetail'
import { ideaById, demoPath } from './ideas'


function Header({ page }: { page: string }) {
  return <header className="wrap" id="top">
    <a className="brand" href="/" aria-label="韩蓓蓓作品集首页"><b>蓓</b>韩蓓蓓</a>
    <nav aria-label="主导航">
      <a className={page !== 'home' && page !== 'gaze' ? 'active' : ''} href="/#work">项目</a>
      <a className={page === 'gaze' ? 'active' : ''} href={projects.gaze.href}>研究</a>
      <a href="/#about">关于</a>
    </nav>
    <a className="mail" href="#contact">联系我 <ArrowUpRight size={16}/></a>
  </header>
}

function Footer() {
  return <footer className="wrap">
    <a href="/">韩蓓蓓</a>
    <div id="contact">vx：xiaohan_-w-</div>
    <a href="#top">回到顶部 <ArrowUp size={15}/></a>
  </footer>
}

export default function App({ page }: { page: string }) {
  const idea = page.startsWith('idea-') ? ideaById(page.slice(5)) : undefined
  useEffect(() => {
    if (!idea) return
    document.title = `${idea.name} · 项目介绍 | 韩蓓蓓作品集`
    document.querySelector('meta[name="description"]')?.setAttribute('content', idea.positioning)
  }, [idea])
  useEffect(() => {
    const jump = () => {
      if (idea && location.hash === '#demo') {
        location.replace(demoPath(idea.demo))
        return
      }
      if (page === 'producer-consumer' && location.hash === '#video') {
        location.replace(projects['producer-consumer'].secondary)
        return
      }
      document.getElementById(location.hash.slice(1))?.scrollIntoView()
    }
    if (location.hash) jump()
    window.addEventListener('hashchange', jump)
    return () => window.removeEventListener('hashchange', jump)
  }, [page, idea])
  const id = order.find(key => key === page)
  return <><Header page={page}/>
    {idea ? <IdeaDetail ideaId={idea.id}/> : id ? <CasePage id={id}/> : page === 'zhiju-prd' || page === 'codemate-prd'
      ? <PrdPage id={page === 'zhiju-prd' ? 'zhiju' : 'codemate'}/> : <Home/>}
    <Footer/>
  </>
}
