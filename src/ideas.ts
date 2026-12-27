export type IdeaId = 'tanjoo' | 'nianjia' | 'salesgym' | 'ruchu' | 'flowfit'
type Movie = {
  kind: 'video'
  src: string
  seconds: number
}
export type Idea = {
  id: IdeaId
  name: string
  category: string
  scene: string
  tagline: [string, string]
  positioning: string
  intro: string
  status: string
  demo: Movie | { kind: 'prototype'; href: string }
}

export const ideas: Idea[] = [
  {
    id: 'tanjoo', name: '摊聚', category: '校园点餐与履约',
    scene: '离上课还剩十分钟，来得及买杯茶吗？',
    tagline: ['下课前点好餐，', '让订单替你排队。'],
    positioning: '帮学生在校门口的摊位提前点餐，预约自取或请同学顺路带餐。',
    intro: '我曾经排到摊前才发现，下一节课快开始了。想让学生早点做决定，得先让摊主在最忙的时候也能把每一单记全。',
    status: '小程序演示 · 模拟支付',
    demo: { kind:'video', src:'/media/Tanjoo.mp4', seconds:49 }
  },
  {
    id:'nianjia', name:'念家 AI', category:'家庭陪伴与关怀',
    scene:'爸妈随口说的难处，哪一句需要我接手？',
    tagline: ['AI 陪爸妈聊家常，', '他们点头才转达求助。'],
    positioning: 'AI 陪长辈聊天，经本人同意后把求助发给家人跟进。',
    intro:'妈妈说厨房灯坏了，可能只想聊两句。我把分享和完成的决定都留给她。子女可以接手一件具体的事，长辈仍然有自己的生活空间。',
    status:'交互原型 · 对话、语音与消息均为模拟',
    demo:{kind:'prototype',href:'/media/念家AI-最终版交互原型.html'}
  },
  {
    id:'salesgym', name:'锋练', category:'销售情境陪练',
    scene:'顾客说贵了 500 元，降价就能解决吗？',
    tagline: ['把销售对话倒回去，', '专练没接好的那一句。'],
    positioning: '让导购和模拟顾客练习销售对话，逐轮复盘并重练薄弱环节。',
    intro:'顾客嫌扫地机贵，也许是上一台总缠猫毛，担心又花冤枉钱。我让导购从关键的一句话重练，看看一次追问能不能把真正的顾虑问出来。',
    status:'本地演示 · 分支剧本与规则评分',
    demo:{kind:'video',src:'/media/SalesGym.mp4',seconds:51 }
  },
  {
    id:'ruchu',name:'如初',category:'AI 记忆整理与故事创作',
    scene:'写成一本书后，爸爸还认得出自己的话吗？',
    tagline: ['从一张老照片开始，', '和 AI 聊出一本回忆录。'],
    positioning: '用 AI 访谈家人，把老照片和口述回忆整理成一本故事书。',
    intro:'一张照片能留下当时的画面，却留不住父亲回家时的车铃声。我想让 AI 顺着一句话继续问，帮人想起那些没写进相册的细节。',
    status:'家庭传记 · 本地访谈与示例素材',
    demo:{kind:'video',src:'/media/RuChu.mp4',seconds:49 }
  },
  {
    id:'flowfit',name:'随练',category:'AI 互动训练课程',
    scene:'第一次独自去健身房，这台器械怎么练？',
    tagline: ['扫一下器械码，', '练完这组再播下一组。'],
    positioning: '帮健身新手扫码找到器械教程，按自己的节奏跟练并记录进度。',
    intro:'连器械名字都不知道时，很难搜对教程。就算找到了，教练做完十次，我可能才做到第六次。我把入口放在器械旁，让练习者自己决定什么时候进入下一组。',
    status:'高位下拉演示 · 使用模拟计数',
    demo:{kind:'video',src:'/media/FlowFit.mp4',seconds:46 }
  }
]
export const ideaById = (id: string) => ideas.find(idea => idea.id === id)
export const ideaPath = (id: IdeaId) => '/ideas/' + id + '/'
export const clock = (seconds: number) => '00:' + String(seconds).padStart(2, '0')


export const demoPath = (demo: Idea['demo']) => demo.kind === 'video' ? demo.src : demo.href + '#agent'
