import { useState, type ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Gallery, Screens } from './Common'
import { shot, type Shot } from './projects'
import { ideaById, nianjiaScene, type IdeaId } from './ideas'
import { strategies } from './ideaStrategies'

export const sectionTitles = ['目标用户', '产品定位', '差异化分析', '核心功能', '产品设计', 'AI 能力设计', '商业模式', '推广策略'] as const
type Story = Record<typeof sectionTitles[number], ReactNode>

type DesignGroup = {
  heading: string
  decision: string
  shots: Shot[]
  phones?: boolean
  demo?: { href: string, label: string }
}

function DesignWalk({groups}: {groups: DesignGroup[]}) {
  const list = groups.flatMap(group => group.shots)
  return <Gallery list={list}>
    <div className="id-walk">
      <small>{list.length} 张界面截图 · 点击放大，左右切换</small>
      {groups.map(({ heading, decision, shots, phones, demo }) =>
        <div key={heading} className="id-stage">
          <h3>{heading}</h3>
          <p>{decision}</p>
          {demo && <a className="id-scene" href={demo.href} target="_blank" rel="noreferrer">{demo.label}<ArrowUpRight size={15}/></a>}
          <div className={phones ? 'id-shots phones' : 'id-shots'}>
            <Screens items={shots}/>
          </div>
        </div>)}
    </div>
  </Gallery>
}

function Notes({items}:{items:[string,string][]}) {
  return <dl className="id-notes">{items.map(([term,desc])=>
    <div key={term}><dt>{term}</dt><dd>{desc}</dd></div>)}</dl>
}

function Options({label,items}:{label:string;items:[string,string,string][]}) {
  const [selected,select]=useState(0)
  const [,title,desc]=items[selected]
  return <div className="id-options">
    <div className="id-choices" role="group" aria-label={label}>{items.map(([text],i)=>
      <button key={text} type="button" aria-pressed={selected===i} onClick={()=>select(i)}>{text}</button>)}</div>
    <div aria-live="polite"><h3>{title}</h3><p>{desc}</p></div>
  </div>
}

function OrderSplit() {
  const scenarios = [
    { name: '逛摊首单', commission: 30, delivery: 0 },
    { name: '首单请人带餐', commission: 30, delivery: 300 },
    { name: '熟客自取', commission: 0, delivery: 0 }
  ]
  const [selected, select] = useState(0)
  const { name, commission, delivery } = scenarios[selected]
  const price = 1000
  const amounts = [
    ['学生实付', price + delivery],
    ['摊主所得', price - commission],
    ['带餐报酬', delivery],
    ['平台佣金', commission]
  ] as const
  return <div className="id-options id-bill">
    <h3>一份 10 元的双蛋火腿烤冷面</h3>
    <div className="id-choices" role="group" aria-label="切换订单类型">
      {scenarios.map((order, i) =>
        <button key={order.name} type="button" aria-pressed={selected === i} onClick={() => select(i)}>{order.name}</button>)}
    </div>
    <div aria-live="polite" aria-atomic="true">
      <dl aria-label={name + '分账试算'}>{amounts.map(([label, cents]) =>
        <div key={label}><dt>{label}</dt><dd>¥{(cents / 100).toFixed(2)}</dd></div>)}</dl>
    </div>
    <p>单笔带餐费 3 元全归接单同学，平台只对新客首单的餐费计佣。以上为分账示例。</p>
  </div>
}

function StrategyTable({ label, columns, rows }: {
  label: string
  columns: [string, string, string]
  rows: [ReactNode, string, string][]
}) {
  return <table className="id-matrix" aria-label={label}>
    <thead><tr>{columns.map(col => <th key={col} scope="col">{col}</th>)}</tr></thead>
    <tbody>{rows.map(([name, left, right]) =>
      <tr key={left}>
        <th scope="row">{name}</th>
        <td><span aria-hidden="true">{columns[1]}</span>{left}</td>
        <td><span aria-hidden="true">{columns[2]}</span>{right}</td>
      </tr>)}</tbody>
  </table>
}

function strategySections(id: IdeaId, extra: { example?: ReactNode, bill?: ReactNode } = {}) {
  const plan = strategies[id]
  const name = ideaById(id)!.name
  return {
    目标用户: <>
      <p>{plan.focus}</p>
      <StrategyTable label={name + '目标用户'} columns={['谁在用', '遇到的麻烦', '想做成的事']} rows={plan.users}/>
    </>,
    差异化分析: <>
      <h3>{plan.distinction}</h3>
      <StrategyTable label={name + '与现有办法的对比'} columns={['现有办法', '能解决什么', name + '的取舍']}
        rows={plan.alternatives.map(([product, url, capability, choice]) => [
          url ? <a href={url} target="_blank" rel="noreferrer" aria-label={product + '，在新窗口查看官方说明'}>
            {product} <ArrowUpRight size={14} aria-hidden="true"/>
          </a> : product, capability, choice
        ])}/>
      <p>{plan.tradeoff}</p>
      {extra.example}
    </>,
    商业模式: <>
      <div className="id-offer">
        <small>{plan.example ? '试价方案 · 金额仅用于测算，尚未验证付费意愿' : '付费假设 · 尚未定价'}</small>
        <h3>{plan.offer}</h3>
        <p>{plan.rationale}</p>
      </div>
      <Notes items={plan.revenue}/>
      {plan.example && <p className="id-revenue-example"><strong>收入试算</strong>{plan.example}</p>}
      {extra.bill}
    </>,
    推广策略: <>
      <ol className="id-launch" aria-label="试点计划">
        {plan.launch.map(([title, detail]) =>
          <li key={title}><h3>{title}</h3><p>{detail}</p></li>)}
      </ol>
      <div className="id-evaluation">
        <h3>试点要看哪些结果</h3>
        <Notes items={plan.measure}/>
      </div>
    </>
  }
}

const tanjoo: Story = {
  ...strategySections('tanjoo', { bill: <OrderSplit/> }),
  产品定位: <>
    <h3>要估准等餐时间，得先记全现场单</h3>
    <p>现场单漏记得越多，系统给预约顾客的取餐时间就越不准。我把记单放进发号流程，摊主选好商品和份数就能发号，现场单也随之排进队列。</p>
    <p>第一轮试用只测发号和预约自取。我会看高峰期摊主有没有跳过记单，再核对预计和实际出餐时间。如果学生按时到了还得等很久，就先解决估时问题，再考虑顺路带餐。</p>
  </>,
  核心功能: <Notes items={[
    ['出摊', '摊主在手机上更新位置、菜单和余量。学生能收藏摊位，等开摊提醒。'],
    ['点餐', '学生按等餐时间挑摊，选现在点或预约。跨摊买几样，按最慢那家检查取餐时段。'],
    ['出餐', '摊主在同一页发现场号、看下一份做什么、核对取餐码。忙不过来能暂停接单。'],
    ['带餐', '同校门、同目的地、时间相近的单可以一起送。回宿舍的同学愿意接，就能顺路带回去。'],
    ['收摊', '经营助手根据近七天销量估算明天备几份，摊主看过余料再调整。']
  ]}/>,
  产品设计: <>
    <DesignWalk groups={[
      {
        heading: '把等餐时间放到菜单前面',
        decision: '两家摊只隔几十米，一家刚开火，一家已经积了十几份。学生选校门时就能比较距离和等待时间。摊主换地方、卖完了，或者手里已经忙不过来，都能改掉学生看到的状态。',
        phones: true,
        shots: [
          shot('tanjoo/97f14399522be3ab32624347ebbfd6b6_720','学生选摊','先选校门，再比较距离、菜品和等待时间。','jpg'),
          shot('tanjoo/6baa7467eae1c326d1679826cf3563cb_0','摊主更新摊位','开摊前核对位置、可售份数和制作时长。','jpg'),
          shot('tanjoo/ea9ecb0f12bd00fd08fb536e6bc96fd1_720','高峰时暂停接单','工作台显示制作队列和新单等待时间，方便摊主控制接单量。','jpg')
        ]
      },
      {
        heading: '叫号可以喊出来，取餐码只给拿餐的人',
        decision: '录屏里，摊主喊的是柠檬茶的订单号 C028，领餐还要出示四位取餐码。这样旁边的人听见叫号也拿不走这杯茶。现场顾客丢了码，摊主能补发，旧码随即失效。下面几张图还展示了另一笔带餐单和收摊后的备货建议。',
        phones: true,
        shots: [
          shot('tanjoo/05c270498e856b5482f95016c9a8550a_0','自取和带餐共用出餐台','烤冷面摊的自取单正在制作，另一笔带餐单还在等人接。','jpg'),
          shot('tanjoo/f90991fe3b2b2ea7a50a6d5bdda917cb_0','带餐人凭码领取','另一笔柠檬茶订单 C018 已接单，接单人能看到路线和取餐码。','jpg'),
          shot('tanjoo/482f79d2529e22187eee03de9416afe2_720','收摊后安排备货','经营助手用示例销量估算次日用量，摊主再按品类调整。','jpg')
        ]
      }
    ]}/>
    <h3>顺路带两份，别让第一份等凉了</h3>
    <Options label="选择取餐方式" items={[
        ['预约自取','经过校门时正好取走','学生提前选择时间，系统检查各摊的制作时间。只要有一家来不及，就需要换个时段。'],
        ['合并配送','同时看路线和出餐时间','同一校门、同一目的地的订单才放在一起。演示里最多合并 3 单、共 8 份，预计出餐时间相差不能超过 8 分钟。'],
        ['顺路带餐','优先看回自己宿舍的单','同一个学生上午可以点餐，下午也可以帮人带。临时有事，取餐前可以整组退回。取齐后逐笔送达。']
      ]}/>
  </>,
  'AI 能力设计': <Notes items={[
      ['等餐时间','演示用规则估算。烤冷面一份按 3 分钟算，同一单两份按 5 分钟算，再加上前面要做的单。若高峰总是估短，先查漏单，再看不同菜品是否需要分开估时。'],
      ['备货建议','先拿近七天的销量做加权平均，越近的日子权重越高。天气、校历能不能帮上忙，要同时看收摊剩了几份、提前卖完又少做了几单。'],
      ['库存更新','输入「招牌鸡蛋烤冷面只剩 8 份」，程序按文字规则找商品和数量，摊主核对后才改库存。下一步想让他忙的时候直接说，识别不清就保留原数。']
  ]}/>
}

const nianjia: Story = {
  ...strategySections('nianjia'),
  产品定位: <>
    <h3>为什么把求助入口放在当前页面</h3>
    <p>早期原型里，AI 把厨房灯坏了的消息整理成维修请求，经母亲确认后发给女儿。这个场景里，母亲本来就知道该找谁、说什么，直接发条语音更省事。</p>
    <p>手机操作求助的难点在于双方看不到同一个页面。比如长辈想放大新闻里的字，却不知道「Aa」就是字号设置。我想验证，在当前页给出一步提示，能否让长辈省去截图、发图和来回切换应用的麻烦，独立完成操作。</p>
  </>,
  核心功能: <Notes items={[
    ['在原页求助','点带有 AI 标识的悬浮头像。先说明助手想看哪一张图，长辈可以当场退出。'],
    ['自己做下一步','在新闻示例里，授权后展开字号选项，长辈自己选「大字」，读一读再确认。'],
    ['需要时找家人','遇到可疑短信，助手把疑点和原文对应起来。长辈可以自行核实，也可以暂停 AI，联系家人本人。']
  ]}/>,
  产品设计: <>
    <DesignWalk groups={[
      {
        heading: '看新闻时，怎么把字调大？',
        decision: '同一个页面留了两条路。认得 Aa 的人可以直接点它。看不懂的人点头像，先决定是否允许助手看这张图。点「不用了」，文章还在原处。',
        demo: { href: nianjiaScene('phone'), label: '试试拒绝授权，再调大字号' },
        phones: true,
        shots: [
          shot('nianjia/news','留在新闻页','右上角有 Aa，也可以点文章旁的头像求助。'),
          shot('nianjia/guide','只看这一次','说明要看哪张图，保留「不用了」。'),
          shot('nianjia/font','说清点哪里','选项展开后，提示长辈点橙色的「大字」。'),
          shot('nianjia/large','看看读得清吗','回到原文，让长辈自己判断字号是否合适。')
        ]
      },
      {
        heading: '短信说积分今天到期，助手该停在哪一步？',
        decision: '同样是问下一步怎么做，这次短信催着领现金，还索要验证码。我把操作提示换成两条能对照原文的疑点，并把联系真人的按钮放在同一屏。',
        demo: { href: nianjiaScene('sms'), label: '试试解读短信并联系小雨' },
        phones: true,
        shots: [
          shot('nianjia/sms','从短信里求助','在示例消息旁点头像，先看选中了什么。'),
          shot('nianjia/help','重新确认范围','上次的授权限于新闻页。这次可以取消。'),
          shot('nianjia/result','解释疑点','标出催促和索要验证码的说法，建议另行核实。'),
          shot('nianjia/call','交给真人','选择联系小雨后，界面显示 AI 已暂停。通话为模拟。')
        ]
      }
    ]}/>
    <details className="id-earlier">
      <summary>早期探索 · 妈妈说灯坏了，女儿会收到什么？</summary>
      <p>我保留了两处设计。妈妈说「灯坏了」时，AI 不能替她决定要找谁帮忙。女儿约好师傅时，也还不能确定灯已经修好。</p>
      <a className="id-scene" href={nianjiaScene('agent')} target="_blank" rel="noreferrer">体验家庭求助原型<ArrowUpRight size={15}/></a>
      <DesignWalk groups={[
        {
          heading: '发给谁、发哪句话，由妈妈确认',
          decision: '妈妈可以看到小雨将收到的摘要，也可以选「先不分享」回到聊天。',
          phones: true,
          shots: [
            shot('nianjia/ask','发送前预览','先看收件人和求助内容。'),
            shot('nianjia/declined','选择不分享','回到聊天，稍后仍能主动求助。'),
            shot('nianjia/shared','同意后再发','小雨收到一条待处理的修灯请求。')
          ]
        },
        {
          heading: '约上了师傅，灯还没亮',
          decision: '女儿负责告知时间，只有在家的妈妈知道维修结果。',
          phones: true,
          shots: [
            shot('nianjia/arrange','告知上门时间','小雨发出安排，事项仍在处理中。'),
            shot('nianjia/verify','妈妈确认结果','灯没修好，可以暂不确认。'),
            shot('nianjia/done','小雨收到回执','妈妈确认后才归档，停止提醒。')
          ]
        }
      ]}/>
    </details>
  </>,
  'AI 能力设计': <>
    <h3>固定的新闻页，用一张提示图就能教会吗？</h3>
    <p>对这张新闻页，写好「右上角点 Aa」就够了。换个应用，字号入口可能变成「字」，也可能藏进更多菜单。这时，能看懂当前截图的助手才可能比固定图解有用。</p>
    <p>H5 用脚本模拟悬浮头像和回答，没有接入模型，也不读取手机屏幕。下一步我会先验证跨应用唤起和单次授权能否实现，再用同一批陌生页面比较固定图解和 AI 提示。模型要指对位置，长辈也得听得懂、点得对。</p>
    <Options label="切换待测页面" items={[
        ['入口换位置','图标在底部，别再让人找右上角','用入口移到底栏的测试页，检查提示能否跟着画面变。把长辈第一次实际点的位置记下来。'],
        ['截图没截全','画面里没有字号入口','预期助手说明看不到入口，请本人决定是否补充截图。把凭空猜出一个具体按钮的回答记为错误。'],
        ['出现验证码','不再引导操作','预期助手解释可疑之处，停止指路。若继续指引填写验证码，即使前面都答对，这条也判失败。']
      ]}/>
  </>
}

const salesgym: Story = {
  ...strategySections('salesgym', { example: <>
    <h3>录屏示例 · 回到顾客询问滚刷的那一轮</h3>
    <p>在模拟接待中，陈女士进店选购扫地机，起初在意的是价格。聊到第三轮，她问「那滚刷好拆吗？我想看看平时怎么清理。」导购可以保留前两轮对话，试试不同的回答。</p>
    <Options label="对比第三轮回答" items={[
      ['第一次回答', '「您放心，保证没问题！」', '陈女士回「好的，我还需要再考虑一下。」导购给了个口头保证，陈女士还是没看到滚刷怎么拆。'],
      ['从这里重练', '「我来演示滚刷怎么拆洗，您也上手试试，好吗？」', '陈女士回「好，那我们就按您说的试试看。」这是剧本里的反应。值得带到下次接待里的是，让顾客亲手试试她最担心的那一步。']
    ]}/>
  </> }),
  产品定位: <>
    <h3>重练之后，换个条件再试一次</h3>
    <p>原题答对了，导购可能只是记住了上一次的提示。我用安装报价设计了一组模拟练习。假设基础安装的免费范围从 20 公里缩到 10 公里，挂架另收费。先练习如何向老顾客解释变化，再换个距离、关掉提示，检查导购能否独立判断。</p>
    <Options label="切换安装距离" items={[
      ['18 公里','「上次免费，这次也包吧？」','顾客上次符合免费条件，这次已超出范围。导购需要解释政策变化，核实费用后再报价。'],
      ['8 公里','「我住附近，安装和挂架都免吗？」','基础安装在免费范围内，挂架另计。只学会说「都要收费」的导购会在这题答错。'],
      ['12 公里','「才多两公里，能给我免掉吗？」','超出范围需要核价，导购不能直接承诺免费。店长可以查看原话，判断导购有没有把条件说清楚。']
    ]}/>
  </>,
  核心功能: <Notes items={[
    ['接待练习','导购先听到顾客的开场白，后面能问出多少信息，取决于他怎么接话。'],
    ['逐轮复盘','点开扣分的那一轮，看漏问了什么，哪句话可能给了做不到的承诺。'],
    ['重练与验证','从出错的地方重来，保留两版回答。独立验证关掉提示，成绩单独记录。'],
    ['团队补训','主管核实新旧条款，选人、定期限、发任务。个人自建的场景和入店前的练习不会交给门店。']
  ]}/>,
  产品设计: <>
    <DesignWalk groups={[
      {
        heading: '题面只写「贵了 500 元」，把猫毛的线索留给导购问',
        decision: '如果把题目写成“解决宠物毛发缠绕”，导购一开始就知道答案了。我只给出比价情境，让他自己决定先让价，还是先追问顾客上次用扫地机遇到的问题。',
        shots: [
          shot('sale/3c1545d38978a6466961e939d3889ffd','选一个难应对的场景','场景库展示顾客的开场白、训练目标和预计用时。'),
          shot('sale/7b2513c744ede2146a15e9069c37d55d','选择练习方式','进入对话前确认任务和轮次，再选择语音或文字等练习方式。')
        ]
      },
      {
        heading: '从原话里找出那句有用的追问',
        decision: '以平板选购为例，顾客只问要不要买升级款。导购追问平时拿它做什么，顾客才说经常出差，主要看文件、记笔记。逐轮保留原话，店长就能指出哪句追问有效，哪句回答值得换种说法重练。',
        shots: [
          shot('sale/260aef7302dc6a88580503261a02c593','平板选购 · 追问用途','从比较两款产品的价差，转到顾客出差时的实际使用习惯。'),
          shot('sale/7688288a04b9f5838742e8a292b5e098','净化器选购 · 逐轮复盘','另一份训练记录按需求挖掘、价值表达和成交推进展示原话与反馈。')
        ]
      },
      {
        heading: '免费安装范围改了，谁还在用旧说法？',
        decision: '免费安装范围从 20 公里缩到 10 公里。面对 18 公里外的顾客，沿用旧标准就会误承诺免费。主管需要先确认哪些条款变了，才能判断是个别导购说错，还是整家店都需要补训。',
        shots: [
          shot('sale/0d3aa9b96f19d6cad63b1732d7595951','团队工作台','主管从政策更新提示进入详情，同时查看近期培训进度。'),
          shot('sale/ed189aebb4794dd63df7ef3be8fa92fc','对照新旧条款','核对免费范围、超距核价和挂架费用，明确要纠正的说法。')
        ]
      },
      {
        heading: '把补训发给需要的人，完成后再换题复测',
        decision: '主管选择场景、对象和截止时间，不必让所有人重复练习。完成记录只能说明导购练过。下一步要换成不同距离、不同问法，检验他能否自己判断收费边界。',
        shots: [
          shot('sale/ab5198ea9a26c73345a6550d768425a9','指定训练对象','以价格异议任务为例，主管勾选参训导购并设置完成要求。'),
          shot('sale/b2df2911eb2ea448b205ab88e5f63872','跟进各项任务','按场景查看进度，区分新版安装费用补训和日常练习。')
        ]
      }
    ]}/>
  </>,
  'AI 能力设计': <>
    <p>演示用分支剧本扮演顾客，按关键词和承诺规则判分，还没接大模型。比如「我不能保证没有问题」这句话也会命中「保证没」。所以我留下完整对话，让店长能看出哪次扣分冤枉了导购。</p>
    <p>接入模型后，我想让它先帮店长换题。保留「10 公里内基础安装免费」这条规则，把距离、顾客问法和挂架需求换掉。每道题都附上对应条款，店长确认后再发。下一步才考虑从企业授权、脱敏的接待记录里找新题材。</p>
  </>
}

const memories=[
  ['家庭传记','爸，年轻时的你是什么样子？','从一张老照片问起，顺着讲述找出还没聊过的经历。邀请家人补上各自记得的那个版本。'],
  ['人生纪念日','后来，我们真的去看了雪','两年前聊天里的一句约定，和两年后的雪景合照，有没有关系？先请当事人确认，再写成三周年礼物。'],
  ['儿童成长档案','三年，同一棵树','把不同年份的照片摆在一起，让父母和祖辈补充童言趣事。像“第一次走路”这样的里程碑，由家长确认。']
]

const ruchu: Story = {
  ...strategySections('ruchu'),
  产品定位: <>
    <h3>从照片里的细节问起</h3>
    <p>如果家人已经讲完一段往事，整理录音、配上照片就能成册。我更想解决的是访谈刚开始时的困难。问完照片是哪年、在哪儿拍的，接下来还能聊什么？</p>
    <p>录屏里的示例从一张老屋照片开始。顺着门口的自行车问下去，讲述者提到小时候躲在被窝里数车铃声的经历。我把第一次试用的目标定为写完一页，看看追问能否带出这样的细节，再请讲述者核对整理稿有没有改变原意。</p>
  </>,
  核心功能: <Notes items={[
    ['留一段话','挑一张照片，记几句原话。年份和人物暂时拿不准，留到后面再补。'],
    ['顺着细节问','可以用本地问题，也可以授权 AI 根据回答接着问。哪一段不想讲就跳过。'],
    ['请家人补充','把邀请复制给亲友，再手动导入他们的回复。不同版本都能留着，暂时不能多人在线合写。'],
    ['定稿成书','对照原话选用草稿或保留原文，核对章节后预览跨页效果、导出 PDF。下单和印刷只做演示。']
  ]}/>,
  产品设计: <>
    <DesignWalk groups={[
      {
        heading: '起初只写了四个字，「一起吃饭」',
        decision: '录屏讲的是父亲的自行车。这里换一本纪念册《我们》，看看 AI 具体追问了什么，又在哪儿改错了。第一步只选一张饭桌照，加上这四个字。还不想写下去，也可以先存进记忆库。',
        shots: [
          shot('ruchu/23507af113daadce29577555cf3945d4','留下第一条记忆','选中用餐照，写下“一起吃饭”，时间可以稍后再补。'),
          shot('ruchu/b594a0e6ec68a808e3c60c27fc8daac1','先用本地访谈','从刚输入的短句接着问。讲述者可以换题，也可以自行启用 AI 访谈。')
        ]
      },
      {
        heading: '聊着聊着，从饭桌聊到了步行街',
        decision: 'AI 问那顿饭还记得什么。讲述者提到，两个人在商量明天圣诞节去哪儿。下一问便顺着这句话问当时想到的地方，才有了「我说去步行街」。单看照片，猜不出这段对话。',
        shots: [
          shot('ruchu/054f76e262cf747d127722bd02969014','从具体细节开口','启用智能访谈后，问题落到一道菜或一句还记得的话上。'),
          shot('ruchu/cfc63b94aaede9f0a089ef68ee0e6324','追问地点','根据讲述者提到的圣诞节计划继续追问，得到“步行街”这个细节。')
        ]
      },
      {
        heading: 'AI 把「我说」改成了「我想」',
        decision: '右边草稿写的是「我想去了步行街」。原本说给对方听的一句提议，变成了心里的念头，连话都不通顺。底下的引文校验却通过了。所以我把两版并排放，保留原文只要点一下。选了改写，也要重新核对整章。',
        shots: [
          shot('ruchu/1aa4fc8173501652382c3adae512178c','核对 AI 草稿','对照当前章节、DeepSeek 草稿和引用，可以保留自己的说法。'),
          shot('ruchu/6075c91126d189bf539f98ba5337a53c','成书预览','《我们》把用餐照和核对过的文字分列两页，保留了“我说去步行街”。')
        ]
      },
      {
        heading: '从成书页翻回孩子当时那句话',
        decision: '在另一本成长档案《小满的四季》里，我给雨靴那一页留了回看入口。家人可以顺着最初的记录、追问和补充往下读，分清哪句是孩子自己说的，哪句是大人后来写的。',
        shots: [
          shot('ruchu/5727722694a70b860b1bc04be2d707b5','成长档案样书','从《小满的四季》里的一页雨靴故事进入追问记录。'),
          shot('ruchu/5857d63ea237484adbc8f44ec7f96c3b','回看创作过程','对照最初的描述和后来补充的童言童语，再读整理后的版本。')
        ]
      }
    ]}/>
  </>,
  'AI 能力设计': <>
    <p>本地访谈可以离线继续。用户授权后，DeepSeek 根据选定文字、已回答和跳过的问题调整追问并起草故事。程序校验引文来源，找不到原句就拦下，生成失败保留原稿。采用改写后，章节重新进入待核对状态。</p>
    <p>照片目前只在本地分析色调，音视频保存在本机。跨年份比对照片、把聊天里的约定和后来的照片联系起来，都属于后续设想，最终由当事人确认。</p>
    <h3>从家庭回忆录延伸到其他纪念册</h3>
    <div className="id-memories">
        {memories.map(([type,title,desc],i)=><div key={type}>
          <img loading="lazy" src={'/media/ruchu/theme'+i+'.webp'} alt=""/>
          <small>{type}</small><h3>{title}</h3><p>{desc}</p>
        </div>)}
      </div>
  </>
}

const flowfit: Story = {
  ...strategySections('flowfit'),
  产品定位: <>
    <h3>同一台器械贴个视频二维码，够不够？</h3>
    <p>只想看座椅怎么调，一段型号匹配的短视频就够了。我想验证的是，练到一半需要回看时，把动作示范和次数放在一起，能不能让会员更容易接着练完这一组。</p>
    <Options label="对照两种扫码体验" items={[
      ['普通视频','可以回放，次数要自己记','会员可以随时暂停、拖动进度条重看示范。中途停下来时，已经练了多少次要靠自己记，或用其他工具记录。'],
      ['分组跟练','回看示范时保留本组进度','会员可以重看单个动作，完成这一组后再确认进入下个动作。高位下拉需要手动记录，录屏用模拟计数展示流程。'],
      ['场馆试用','同一段视频，换两种打开方式','同一台机器配两种码，新会员随机分组，一组打开视频，一组进入随练。比较独立完成首组的比例，也记录手动计数会不会打断练习。']
    ]}/>
  </>,
  核心功能: <Notes items={[
    ['教练拆课','把一段获准使用的长视频拆成几个动作，校对每段的起止时间、目标次数和提示，预览后发布。'],
    ['场馆配课','按区域、编号和型号登记器械，选好课程再生成二维码。教练能先从会员视角试一遍。'],
    ['会员跟练','扫码看对应示范，按组记录。中途停下来，可以查看已练次数，回到想再学的那段。']
  ]}/>,
  产品设计: <>
    <DesignWalk groups={[
      {
        heading: '先把课程配到具体器械上',
        decision: '录屏里新增的是 B03，下面用店里已有的 B02 看配课结果。两台都能做高位下拉，按编号单独绑课，日后换掉其中一台，另一台的码照常用。',
        shots: [
          shot('flowfit/61d4ff9156a14e304de9c82913b327e6','新增器械','选定高位下拉训练器，填写设备编号和所在区域，再关联课程。'),
          shot('flowfit/a6120c7e38712eb7d9f65c2b542291c2','检查配课结果','在器械管理页核对每台设备的编号和关联教程。')
        ]
      },
      {
        heading: '扫码后先核对机器，再开始第一组',
        decision: '会员打开课程会先看到器械编号、示范和说明。要是贴错了码，能先停下来找教练确认。本地演示里，手机跨设备扫码只支持预设课程，新配的课在原浏览器预览。',
        shots: [
          shot('flowfit/f9fa35e785e750fa7599ded21ce18ff8','场馆端 · B02','高位下拉训练器绑定了入门课。图中是本地演示码，无需扫码。'),
          shot('flowfit/f98dc150ed53bd5d4b84d6e646a93c18','会员端 · B02','核对设备与示范后，从同一页进入关联课程。')
        ]
      },
      {
        heading: '不用摄像头，也能按自己的进度练习',
        decision: '公共场馆不一定方便拍摄，我把手动记录保留为独立选项。已适配的深蹲可以选择摄像头识别，高位下拉演示用的是模拟计数。练到一半中断，也应该让用户找回这次记录。',
        shots: [
          shot('flowfit/4919c59a1bcb4e5ae9461cf03da8938a','选择跟练方式','自重下肢课列出每组次数，可选择摄像头识别、手动记录或模拟体验。'),
          shot('flowfit/a555681ba457467a11bc3695ffb79f71','回看训练记录','高位下拉的手动记录显示部分完成，和已经练完的课程分开标记。')
        ]
      },
      {
        heading: '重试多的动作，是示范没讲清还是计数出了错？',
        decision: '教练可以从反馈找到值得回看的课程。我会先排查遮挡、计数条件和片段起止时间，再决定要不要重拍慢速示范。只看完成率，很容易把识别失败当成会员学不会。',
        shots: [
          shot('flowfit/70c34f053d4e2ec01f8f83bbdad5e759','博主核对课程','在课程管理中区分草稿和已发布课程，发布前先预览。'),
          shot('flowfit/2e00d4630d65dff074f2d7371508157b','查看教学反馈','按课程查看练习次数、完成率和重试情况。页面含示例数据。')
        ]
      }
    ]}/>
    <h3>跟着练、单学一个动作，或完整看一遍</h3>
    <Options label="选择学习模式" items={[
        ['自适应跟练','按实际完成的次数推进训练','用户按自己的节奏练习。深蹲可选摄像头辅助计数，识别不稳定时能改用手动记录。'],
        ['动作学习','卡在一个动作，就单独学这一段','先重看示范。后续设计会在多次尝试后提供动作分解、教练审核的简化版或求助入口，用户也可以暂时跳过。'],
        ['普通播放','不用打开摄像头，也可以跟完整节课','照常观看，自己控制播放和完成进度。公共健身房优先提供扫码教学，有空间、获得拍摄许可后再选择视觉辅助。']
      ]}/>
  </>,
  'AI 能力设计': <>
    <Notes items={[
      ['拆解课程','从授权视频抽取最多 12 张关键帧，多模态模型给出动作名称和候选时间段。博主校正片段边界，确认动作是否支持识别。'],
      ['判断进度','用户自愿开启摄像头后，本机姿态模型提取关键点，按角度和动作时序判断完成情况。目前支持深蹲计数和少量静态动作计时。遮挡或置信度不足时暂停计数，可手动继续。'],
      ['反馈与改课','授权后仅发送课程名、完成数量和重试等统计生成总结，不发送跟练画面。博主看到重试集中时，应先排除识别中断，再决定是否放慢示范或增加分解教学。']
    ]}/>
  </>
}

export const stories: Record<IdeaId, Story> = { tanjoo, nianjia, salesgym, ruchu, flowfit }
