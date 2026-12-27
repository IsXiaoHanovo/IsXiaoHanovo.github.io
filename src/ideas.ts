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

export const ideas: Idea[] = [
  {
    id: 'tanjoo', name: '摊聚', category: '校园小摊点餐小程序',
    headline: '校门口的小摊，现场单和预约单排同一条队',
    tagline: ['先看哪家摊出餐快，', '约好几点去取餐。'],
    positioning: '摊聚把校门口小摊的现场单和线上预约排在一起。学生能查看出摊位置和等餐时间，预约自取或请同学顺路带餐。',
    intro: '我也曾在校门口等了半天，最后空着手回去。后来发现，光看队伍长短很难挑出最快的摊。前面两个人可能点了五份烤冷面，群里还有三单。摊聚让摊主发号时顺手记下份数，学生出门前就能比较各摊的等餐时间，约好几点取。',
    status: '微信小程序 · 同机切换角色，模拟支付',
    demo: { kind:'video', src:'/media/Tanjoo.mp4', seconds:49 }
  },
  {
    id:'nianjia', name:'念家 AI', category:'异地家庭陪伴与互助',
    headline:'妈妈想请女儿帮个忙，没打算分享整段聊天',
    tagline: ['AI 陪爸妈聊家常，', '他们同意才转达求助。'],
    positioning: '念家 AI 陪长辈聊天，征得本人同意后把一件具体的求助交给家人。家人回复安排，长辈确认结果。',
    intro:'妈妈跟 AI 聊起厨房的灯坏了。她可以接着聊，也可以请女儿小雨找个电工。小雨只会收到妈妈看过、同意发出的那句话。等妈妈回一句「灯修好了，亮堂多了」，这件事才算办完。',
    status:'交互原型 · 对话、语音、消息及会员均为模拟',
    demo:{kind:'prototype',href:'/media/念家AI-最终版交互原型.html'}
  },
  {
    id:'salesgym', name:'锋练', category:'门店销售陪练',
    headline:'导购哪一句没接好，就从那一句重练',
    tagline: ['导购和模拟顾客对练，', '哪句没接好就重来。'],
    positioning: '锋练让导购从一次接待中答错的那一轮重练。店长能对照两次回答，也能按新政策给团队安排补训。',
    intro:'演示里，顾客开口就嫌扫地机贵了 500 元。聊到第三轮，她已经想看看滚刷怎么拆了，导购却只说「您放心，保证没问题！」我保留了前两轮，让导购换个回答，看看邀请顾客上手试一试，对话会怎么往下走。',
    status:'本地演示 · 分支剧本与规则评分',
    demo:{kind:'video',src:'/media/SalesGym.mp4',seconds:51 }
  },
  {
    id:'ruchu',name:'如初',category:'AI 访谈与家庭故事书',
    headline:'给爸妈做一本由他们自己讲的回忆录',
    tagline: ['翻着老照片聊往事，', '把家人的原话编成书。'],
    positioning: '如初从一张照片和几句回忆开始，用 AI 追问细节、整理成稿。讲述者对照原话核对后，可以导出故事书。',
    intro:'「那辆自行车平时停在哪儿？」比「讲讲你的前半生」好答得多。演示里，顺着老屋门口的自行车问下去，才有了孩子躲在被窝里数车铃声的那一段。如初把照片和这段回忆排成一页，写得不像，随时能换回家人的原话。',
    status:'录屏使用本地访谈和示例素材 · 印刷下单为模拟',
    demo:{kind:'video',src:'/media/RuChu.mp4',seconds:49 }
  },
  {
    id:'flowfit',name:'随练',category:'健身房器械跟练',
    headline:'扫器械上的码，按自己的节奏练完第一组',
    tagline: ['扫码看这台器械怎么用，', '练完这组再播下一组。'],
    positioning: '随练让健身房给每台器械配上教练核对过的课程。新会员扫码看示范，按自己的节奏跟练、记录和复练。',
    intro:'第一次自己练，连器械叫什么都不知道。好不容易搜到教程，视频里调座椅的地方又和眼前这台对不上。我把选课这一步交给熟悉器械的教练。会员扫码就能看对应的示范，跟不上可以反复看，练完再记次数。',
    status:'高位下拉录屏使用模拟计数 · 深蹲支持摄像头计数',
    demo:{kind:'video',src:'/media/FlowFit.mp4',seconds:46 }
  }
]
export const ideaById = (id: string) => ideas.find(idea => idea.id === id)
export const ideaPath = (id: IdeaId) => '/ideas/' + id + '/'
export const clock = (seconds: number) => '00:' + String(seconds).padStart(2, '0')


export const demoPath = (demo: Idea['demo']) => demo.kind === 'video' ? demo.src : demo.href + '#agent'
