import { useState, type ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Gallery, Screens } from './Common'
import { shot, type Shot } from './projects'
import { ideaById, type IdeaId } from './ideas'
import { strategies } from './ideaStrategies'

export const sectionTitles = ['目标用户', '产品定位', '差异化分析', '核心功能', '产品设计', 'AI 能力设计', '商业模式', '推广策略'] as const
type Story = Record<typeof sectionTitles[number], ReactNode>

type DesignGroup = {
  heading: string
  decision: string
  shots: Shot[]
  phones?: boolean
}

function DesignWalk({groups}: {groups: DesignGroup[]}) {
  const list = groups.flatMap(group => group.shots)
  return <Gallery list={list}>
    <div className="id-walk">
      <small>{list.length} 张界面截图 · 点击放大，左右切换</small>
      {groups.map(({ heading, decision, shots, phones }) =>
        <div key={heading} className="id-stage">
          <h3>{heading}</h3>
          <p>{decision}</p>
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

function strategySections(id: IdeaId, extra: { themes?: ReactNode, example?: ReactNode, bill?: ReactNode } = {}) {
  const plan = strategies[id]
  const name = ideaById(id)!.name
  return {
    目标用户: <>
      <p>{plan.focus}</p>
      <StrategyTable label={name + '目标用户'} columns={['谁在用', '遇到的麻烦', '想做成的事']} rows={plan.users}/>
      {extra.themes}
    </>,
    差异化分析: <>
      <h3>{plan.distinction}</h3>
      <StrategyTable label={name + '与同类产品的对比'} columns={['同类产品', '它的做法', name + '的选择']}
        rows={plan.alternatives.map(([product, url, capability, choice]) => [
          <a href={url} target="_blank" rel="noreferrer" aria-label={product + '，在新窗口查看官方说明'}>
            {product} <ArrowUpRight size={14} aria-hidden="true"/>
          </a>, capability, choice
        ])}/>
      <p>{plan.tradeoff}</p>
      {extra.example}
    </>,
    商业模式: <>
      <div className="id-offer">
        <small>拟定收费方案 · 价格及费率待验证</small>
        <h3>{plan.offer}</h3>
        <p>{plan.rationale}</p>
      </div>
      <Notes items={plan.revenue}/>
      <p className="id-revenue-example"><strong>收入试算</strong>{plan.example}</p>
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
  产品定位: <p>微信群能告诉学生今天在哪儿出摊，号码牌能告诉他排第几。学生在宿舍就想知道的是，走到校门口能不能拿上就走。所以我先做预约自取。要是连自取都要等很久，请同学顺路带餐，也只是换个人站在摊前等。</p>,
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
  产品定位: <p>爸妈愿意直接给孩子打电话时，念家不用插手。它适合的是另一种时候，孩子正在上班，事情又不急，爸妈想着「晚点再说吧」，一搁就忘了。我把这件事做成一张能留给家人的便条。谁来办、约了哪天、最后办得怎么样，两边都能回来看。</p>,
  核心功能: <Notes items={[
    ['聊家常','点悬浮头像找 AI 聊天。家人发来的语音、照片和视频另放在亲情空间，和 AI 的回复分开。'],
    ['请家人帮忙','AI 把求助写成一句话。长辈预览后同意才发，家人接手、回复安排，最后由长辈确认结果。'],
    ['日常提醒','手机提醒过，事情也未必做完了。长辈选「记不清」时，记录留在待确认。'],
    ['看不懂手机时','长辈可以只把眼前这个页面交给助手，跟着指引一步步操作，或者直接联系家人。'],
    ['关怀报告','只汇总本人同意分享的近况和待办，方便子女下次打电话时接着问。']
  ]}/>,
  产品设计: <>
    <DesignWalk groups={[
      {
        heading: '把「先不分享」放在发送按钮下面',
        decision: '「厨房灯坏了」是妈妈的原话，「想请小雨联系维修师傅」是 AI 多猜的一步。要把这句话发出去，我得先让妈妈看清楚 AI 替她加了什么。下面两种选择，都能回去接着聊。',
        phones: true,
        shots: [
          shot('nianjia/ask','发送前预览','妈妈先看发给小雨的具体内容，可以选择先不分享。'),
          shot('nianjia/declined','选择不分享','回到聊天，仍保留主动请家人帮忙的入口。'),
          shot('nianjia/shared','选择分享','小雨看到一条待处理的修灯请求，可以接手安排。')
        ]
      },
      {
        heading: '约上了师傅，灯还没亮',
        decision: '小雨能确认的是上门时间。师傅来了没、灯修好没，只有在家的妈妈知道。她发回一句「小雨，灯修好了，亮堂多了」，女儿才收到办完的回执。师傅没来，就点「暂不确认」。',
        phones: true,
        shots: [
          shot('nianjia/arrange','告知上门时间','小雨发出安排，事项仍在处理中。'),
          shot('nianjia/verify','妈妈确认结果','妈妈可以发语音报平安，灯没修好就暂不确认。'),
          shot('nianjia/done','小雨收到回执','妈妈确认后才归档，停止这件事的提醒。')
        ]
      }
    ]}/>
    <h3>什么时候该停下来，交给本人决定</h3>
    <Options label="日常协助场景" items={[
        ['记不清吃没吃','保留未确认，先核对记录','老人或家属按医嘱设置提醒。选择“记不清”时，报告保留 1/2，只有本人确认才更新到 2/2。AI 不调整剂量或推荐药物。'],
        ['新闻字太小','只允许查看这一次的页面','长辈主动求助，授权本次示例截图后，助手分步指引调整字号。下次遇到别的页面，仍由本人决定是否提供。'],
        ['收到可疑短信','解释不确定的地方，随时转给真人','先说明短信在要求什么、有哪些疑点。长辈可以暂停 AI 并联系家人，避免把模型判断当成安全保证。']
      ]}/>
  </>,
  'AI 能力设计': <>
    <p>原型用预设对话演示授权流程。接入模型后，我会先用三种说法测试它。“灯坏了”可以问要不要帮忙，“帮我找个师傅”可以起草摘要，“不用告诉孩子”应当停止。即使判断正确，发送仍要经过本人确认。</p>
    <p>如果声音听起来像女儿，长辈更容易把 AI 的话当成女儿本人的意思。所以头像要标明 AI，使用家人音色要单独获得本人授权，撤回后恢复默认声音。跨应用悬浮、方言识别、系统提醒和真实通话还在规划中。</p>
  </>
}

const salesgym: Story = {
  ...strategySections('salesgym', { example: <>
    <h3>录屏里的第三轮，顾客已经想动手试了</h3>
    <p>陈女士说「那滚刷好拆吗？我想看看平时怎么清理。」前两轮对话保持原样，试着换一句回答。</p>
    <Options label="对比第三轮回答" items={[
      ['第一次回答', '「您放心，保证没问题！」', '陈女士回「好的，我还需要再考虑一下。」导购给了个口头保证，陈女士还是没看到滚刷怎么拆。'],
      ['从这里重练', '「我来演示滚刷怎么拆洗，您也上手试试，好吗？」', '陈女士回「好，那我们就按您说的试试看。」这是剧本里的反应。值得带到下次接待里的是，让顾客亲手试试她最担心的那一步。']
    ]}/>
  </> }),
  产品定位: <p>我把店里的错答分成两类。顾客想试滚刷，导购却在讲参数，适合本人回到那一轮多试几次。免费安装范围缩了，几个人还照旧承诺，这时店长需要把同一道题发给整组人，查清谁还在用老规矩。</p>,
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
  ...strategySections('ruchu', { themes: <>
    <h3>同一套访谈，放到三种相册里</h3>
    <div className="id-memories">
        {memories.map(([type,title,desc],i)=><div key={type}>
          <img loading="lazy" src={'/media/ruchu/theme'+i+'.webp'} alt=""/>
          <small>{type}</small><h3>{title}</h3><p>{desc}</p>
        </div>)}
      </div>
  </> }),
  产品定位: <p>做相册，往往先挑照片、选版式，最后才想每页配什么字。如初把访谈放在排版前。聊起门口的自行车，才知道这一页最该写的是爸爸回家的动静。照片可以最后再选，父母讲故事时那几句原话得先留下来。</p>,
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
    <p>当前照片只在本地分析色调，音视频保存在本机。看雪的约定、同一棵树下的成长对比属于后续设计。跨年份关联照片和指定聊天记录时，模型只提出候选线索，由当事人决定是否采用。</p>
  </>
}

const flowfit: Story = {
  ...strategySections('flowfit'),
  产品定位: <p>一组要做十次，视频里的教练已经做完了，我才做到第六次。随练把「看完示范」和「练完这一组」分开。示范可以反复播，次数留在刚才练到的地方。放下手机练完，再回来手动记也行。</p>,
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
        ['自适应跟练','深蹲做了 6 次，目标是 10 次','进度停在这一组，用户按自己的节奏往下练。已适配的动作可选摄像头辅助，识别不稳定时能改用手动记录。'],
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
