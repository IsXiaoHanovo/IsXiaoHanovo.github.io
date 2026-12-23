import { useEffect } from 'react'
import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { order, projects } from './projects'
import { Home } from './Home'
import { CasePage } from './Cases'
import { PrdPage } from './Prd'


function Header({ page }: { page: string }) {
  return <header className="wrap" id="top">
    <a className="brand" href="/" aria-label="韩蓓蓓作品集首页"><b>蓓</b>韩蓓蓓</a>
    <nav aria-label="主导航">
      <a className={page !== 'home' && page !== 'gaze' ? 'active' : ''} href="/#work">项目</a>
      <a className={page === 'gaze' ? 'active' : ''} href={projects.gaze.href}>研究</a>
      <a href="/#about">关于</a>
    </nav>
    <a className="mail" href="mailto:1sxiaohanw@gmail.com">写信给我 <ArrowUpRight size={16}/></a>
  </header>
}

function Footer() {
  return <footer className="wrap">
    <a href="/">韩蓓蓓</a>
    <div><a href="tel:19338142526">193-3814-2526</a><a href="mailto:1sxiaohanw@gmail.com">1sxiaohanw@gmail.com</a></div>
    <a href="#top">回到顶部 <ArrowUp size={15}/></a>
  </footer>
}

export default function App({ page }: { page: string }) {
  useEffect(() => {
    const jump = () => {
      if (page === 'producer-consumer' && location.hash === '#video') {
        location.replace(projects['producer-consumer'].secondary)
        return
      }
      document.getElementById(location.hash.slice(1))?.scrollIntoView()
    }
    if (location.hash) jump()
    window.addEventListener('hashchange', jump)
    return () => window.removeEventListener('hashchange', jump)
  }, [page])
  const id = order.find(key => key === page)
  return <><Header page={page}/>
    {id ? <CasePage id={id}/> : page === 'zhiju-prd' || page === 'codemate-prd'
      ? <PrdPage id={page === 'zhiju-prd' ? 'zhiju' : 'codemate'}/> : <Home/>}
    <Footer/>
  </>
}
