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
  headline: string
  tagline: [string, string]
  positioning: string
  intro: string
  status: string
  demo: Movie | { kind: 'prototype'; href: string }
}

export const nianjiaScene = (scene: 'phone' | 'sms' | 'agent') => '/media/念家AI-最终版交互原型.html#' + scene

export const ideas: Idea[] = [
  {
    id: 'tanjoo', name: '摊聚', category: '校园小摊点餐小程序',
    headline: '摊前的队伍不长，为什么还要等这么久？',
    tagline: ['出门前看看要等多久，', '约好时间去摊位取餐。'],
    positioning: '摊聚把现场单和预约单排在一起。摊主发号时记下份数，学生出门前查看预计等餐时间，预约自取。',
    intro: '在校门口买饭，光看队伍很难估计要等多久。有人一次买好几份，摊主还接了群里的预订。摊聚把现场单和预约单排在一起，按份数估算出餐时间，学生出门前就能选摊位、约时间。',
    status: '微信小程序原型 · 同机切换角色，使用示例订单和模拟支付',
    demo: { kind:'video', src:'/media/Tanjoo.mp4', seconds:49 }
  },
  {
    id:'nianjia', name:'念家 AI', category:'长辈手机操作助手',
    headline:'爸妈问「下一步点哪儿」，电话里说不清',
    tagline: ['爸妈不知道该点哪儿，', '在当前页面就能求助。'],
    positioning: '念家 AI 是为长辈设计的手机求助原型。用调大新闻字号和解读可疑短信两种情境，探索 AI 何时能给出操作提示、何时该建议找人核实。',
    intro:'父母打电话问手机怎么用时，子女看不到他们眼前的页面。我把求助入口放在当前页，长辈可以选择是否允许助手查看本次截图。新闻字太小，助手就指出调字号的入口。遇到索要验证码的短信，助手会说明疑点，让长辈决定是否联系家人。',
    status:'H5 交互原型 · 页面、AI 回答与通话均为模拟',
    demo:{kind:'prototype',href:nianjiaScene('phone')}
  },
  {
    id:'salesgym', name:'锋练', category:'门店销售陪练',
    headline:'模拟门店接待，针对答错的环节反复练习',
    tagline: ['和模拟顾客练对话，', '答错了就从那句重练。'],
    positioning: '锋练让导购在模拟接待中逐轮复盘，从答错的地方重新练习。店长可以换个问法，检查导购能否独立应对。',
    intro:'顾客问起商品怎么用、安装怎么收费，导购要听懂对方的顾虑，也要说清服务范围。锋练保留前面的对话，让导购回到没答好的那一轮，换个说法再试。店长可以对比两次回答，再换一道题检查练习效果。',
    status:'本地演示 · 录屏展示扫地机销售对话，顾客回复和评分由剧本与规则驱动',
    demo:{kind:'video',src:'/media/SalesGym.mp4',seconds:51 }
  },
  {
    id:'ruchu',name:'如初',category:'AI 访谈与家庭故事书',
    headline:'从一张老照片聊起，把家人的回忆编成书',
    tagline: ['翻着老照片聊往事，', '和家人一起写回忆录。'],
    positioning: '如初帮子女从一张老照片问起，把父母讲的往事编成纪念册。讲述者可以逐句对照原话，核对后再定稿。',
    intro:'家里的相册留住了照片，翻相册时聊起的往事却很少有人记下来。如初帮子女顺着父母提到的细节追问，再把原话和整理稿并排展示。父母可以逐句核对，选出自己想留下的说法。',
    status:'录屏使用本地访谈和示例素材 · AI 访谈可选，印刷下单为模拟',
    demo:{kind:'video',src:'/media/RuChu.mp4',seconds:49 }
  },
  {
    id:'flowfit',name:'随练',category:'健身房器械跟练',
    headline:'扫码看器械示范，按自己的节奏练完一组',
    tagline: ['扫码看器械示范，', '按自己的节奏练完一组。'],
    positioning: '随练让健身房会员扫码查看对应器械的动作示范，按组记录次数。中途回看视频时，已经记录的训练进度会保留。',
    intro:'新会员独自使用器械时，可能记不清座椅怎么调，或是练到一半想再看一遍动作。随练把教练核对过的示范按动作分段，扫码就能找到对应片段。回看视频时，这一组已经记录的次数会保留。',
    status:'高位下拉为模拟计数 · 摄像头计数仅支持深蹲',
    demo:{kind:'video',src:'/media/FlowFit.mp4',seconds:46 }
  }
]
export const ideaById = (id: string) => ideas.find(idea => idea.id === id)
export const ideaPath = (id: IdeaId) => '/ideas/' + id + '/'
export const clock = (seconds: number) => '00:' + String(seconds).padStart(2, '0')


export const demoPath = (demo: Idea['demo']) => demo.kind === 'video' ? demo.src : demo.href
