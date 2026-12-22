/* 复习题库。内容整理自课程页公开资料；词义、词性、搭配以期末复习学生合订本为准。
   每条数据都带 unit（单元）、source（来源资料）、section（来源小节）。 */
(function () {
  var BOOK = '期末复习学生合订本';

  /* ---------- 核心词汇与搭配：[英文, 中文, 词性, 搭配, 挖空搭配, 可接受的其他写法] ---------- */
  var VOCAB = {
    1: [
      ['herald', '预告；宣传', 'v.', 'herald a new era', '______ a new era'],
      ['leapfrog', '越级提升；超越', 'v.', 'leapfrog traditional media', '______ traditional media'],
      ['hub', '活动中心', 'n.', 'a hub of cultural activity', 'a ______ of cultural activity'],
      ['touching', '感人的', 'adj.', 'a touching story', 'a ______ story'],
      ['fame', '名声；声誉', 'n.', 'achieve fame', 'achieve ______'],
      ['arena', '竞技场；活动领域', 'n.', 'the cultural arena', 'the cultural ______'],
      ['bind', '使结合', 'v.', 'bind communities together', '______ communities together'],
      ['intensity', '强度', 'n.', 'the intensity of competition', 'the ______ of competition'],
      ['flourishing', '繁荣的', 'adj.', 'a flourishing community', 'a ______ community'],
      ['seamlessly', '无缝地；顺畅地', 'adv.', 'move seamlessly between channels', 'move ______ between channels'],
      ['barely', '几乎不；仅仅', 'adv.', 'barely appear in the rankings', '______ appear in the rankings'],
      ['coordinate', '协调', 'v.', 'coordinate a marketing program', '______ a marketing program'],
      ['mediocrity', '平庸', 'n.', 'lead to mediocrity', 'lead to ______'],
      ['grease the wheels', '使顺利进行', 'phr.', 'grease the wheels for change', '______ for change'],
      ['preindustrial', '工业化前的', 'adj.', 'preindustrial food ideology', '______ food ideology', ['pre-industrial']],
      ['ideology', '意识形态；观念体系', 'n.', 'a distinctive ideology', 'a distinctive ______'],
      ['burgeoning', '迅速发展的', 'adj.', 'a burgeoning subculture', 'a ______ subculture'],
      ['mundane', '平凡的；单调的', 'adj.', 'a mundane brand', 'a ______ brand'],
      ['critique', '评论；批评', 'n.', 'a critique of beauty standards', 'a ______ of beauty standards'],
      ['tap into', '利用；挖掘', 'phr.', 'tap into an emerging culture', '______ an emerging culture'],
      ['initiate', '发起', 'v.', 'initiate a campaign', '______ a campaign'],
      ['pitch in', '参与；出力', 'phr.', 'pitch in to share ideas', '______ to share ideas'],
      ['chaotic', '混乱的', 'adj.', 'a chaotic media environment', 'a ______ media environment'],
      ['call the shots', '发号施令；掌控', 'phr.', 'platforms call the shots', 'platforms ______']
    ],
    2: [
      ['incumbent', '已占据市场地位的', 'adj.', 'incumbent social apps', '______ social apps'],
      ['wean ... off', '使逐步戒除', 'phr.', 'wean users off an old habit', '______ users ______ an old habit', ['wean off', 'wean sb off', 'wean somebody off']],
      ['astonishing', '令人惊讶的', 'adj.', 'astonishing growth', '______ growth'],
      ['handful', '少量', 'n.', 'a handful of apps', 'a ______ of apps', ['a handful', 'a handful of']],
      ['crush', '彻底击败；压碎', 'v.', 'crush the competition', '______ the competition'],
      ['prompt', '促使', 'v.', 'prompt rivals to adapt', '______ rivals to adapt'],
      ['reinvent', '彻底改造', 'v.', 'reinvent a business', '______ a business'],
      ['bolt', '固定；附加', 'v.', 'bolt a feature onto an app', '______ a feature onto an app'],
      ['snag', '障碍；隐患', 'n.', 'come with a snag', 'come with a ______'],
      ['monetize', '使变现', 'v.', 'monetize users’ time', '______ users’ time', ['monetise']],
      ['immature', '尚未成熟的', 'adj.', 'an immature market', 'an ______ market'],
      ['toddler', '学步儿童', 'n.', 'a metaphor for a young platform', '（比喻一个年轻的平台）'],
      ['inescapably', '不可避免地', 'adv.', 'inescapably lower', '______ lower'],
      ['scroll', '滚动浏览', 'v.', 'scroll through a feed', '______ through a feed'],
      ['hamper', '阻碍', 'v.', 'hamper effective targeting', '______ effective targeting'],
      ['swipe', '滑动', 'v.', 'swipe to the next video', '______ to the next video'],
      ['lengthy', '冗长的', 'adj.', 'a lengthy profile', 'a ______ profile'],
      ['marital', '婚姻的', 'adj.', 'marital status', '______ status'],
      ['upshot', '最终结果', 'n.', 'the upshot is that ...', 'the ______ is that ...'],
      ['personalize', '个性化处理', 'v.', 'personalize advertising', '______ advertising', ['personalise']],
      ['old-school', '传统的', 'adj.', 'old-school social networks', '______ social networks'],
      ['specialize', '专门从事', 'v.', 'specialize in direct response ads', '______ in direct response ads', ['specialise', 'specialize in', 'specialise in']],
      ['tricky', '棘手的', 'adj.', 'a tricky advertising environment', 'a ______ advertising environment'],
      ['across the board', '全面地', 'phr.', 'less effective across the board', 'less effective ______']
    ],
    3: [
      ['navigate', '导航；找到方向', 'v.', 'navigate a changing world', '______ a changing world'],
      ['cognitive', '认知的', 'adj.', 'cognitive tools', '______ tools'],
      ['orientation', '方向；定位', 'n.', 'a tool for orientation', 'a tool for ______'],
      ['amplify', '增强；放大', 'v.', 'amplify human capabilities', '______ human capabilities'],
      ['humanity', '人类', 'n.', 'the future of humanity', 'the future of ______'],
      ['potential', '潜力', 'n.', 'have the potential to do', 'have the ______ to do'],
      ['on the horizon', '即将发生', 'phr.', 'new tools on the horizon', 'new tools ______'],
      ['revolutionize', '彻底改变', 'v.', 'revolutionize an industry', '______ an industry', ['revolutionise']],
      ['usher in', '开启', 'phr.', 'usher in a new era', '______ a new era'],
      ['utopia', '乌托邦', 'n.', 'an imagined utopia', 'an imagined ______'],
      ['accelerate', '加速', 'v.', 'accelerate development', '______ development'],
      ['to the benefit of', '对……有益', 'phr.', 'to the benefit of users', '______ users'],
      ['dome', '穹顶', 'n.', 'build a dome', 'build a ______'],
      ['crown', '为……加顶；使圆满', 'v.', 'a dome crowns the cathedral', 'a dome ______ the cathedral', ['crowns']],
      ['attribute', '把……归因于', 'v.', 'attribute success to teamwork', '______ success to teamwork', ['attribute to']],
      ['reinforcement', '加固物；加强', 'n.', 'wood reinforcements', 'wood ______', ['reinforcements']],
      ['assemble', '组装；聚集', 'v.', 'assemble tools and teams', '______ tools and teams'],
      ['credit', '把……归功于', 'v.', 'credit a designer with an invention', '______ a designer with an invention', ['credit with']],
      ['realm', '领域', 'n.', 'the mental realm', 'the mental ______'],
      ['contemplate', '深思；考虑', 'v.', 'contemplate a future shaped by AI', '______ a future shaped by AI']
    ],
    4: [
      ['originality', '原创性', '', 'original elements', '（搭配提示：有独创性的元素）'],
      ['flexibility', '灵活性', '', 'different uses or ideas', 'different uses or ideas'],
      ['elaboration', '细化；精心铺陈', '', 'unexpected details', 'unexpected details'],
      ['synthesis', '综合；融合', '', 'connect unrelated ideas', 'connect unrelated ideas'],
      ['artistic value', '艺术价值', '', 'appealing visual and sound elements', 'appealing visual and sound elements'],
      ['attribute', '属性', 'n.', 'product attributes', 'product ______', ['attributes']],
      ['campaign', '广告活动', '', 'launch a campaign', 'launch a ______'],
      ['diverge', '偏离；分歧', '', 'diverge from norms', '______ from norms', ['diverge from']],
      ['intricate', '错综复杂的', '', 'intricate details', '______ details'],
      ['aesthetically', '从审美上', '', 'aesthetically appealing', '______ appealing'],
      ['sales pitch', '推销说辞', '', 'a blatant sales pitch', 'a blatant ______'],
      ['boost', '促进；提高', '', 'boost sales', '______ sales'],
      ['measurable', '可衡量的', '', 'measurable impact', '______ impact'],
      ['in the presence of', '在……存在时', '', 'in the presence of other dimensions', '______ other dimensions'],
      ['in sharp contrast', '形成鲜明对比', '', 'signal a contrast', '（用来表示对比）']
    ],
    5: [
      ['emission', '排放', '', 'monitor emissions', 'monitor ______', ['emissions']],
      ['fossil fuels', '化石燃料', '', 'reduce reliance on fossil fuels', 'reduce reliance on ______', ['fossil fuel']],
      ['mechanism', '机制', '', 'a pricing mechanism', 'a pricing ______'],
      ['backlash', '强烈反对', '', 'provoke a backlash', 'provoke a ______'],
      ['levy', '征收；税费', '', 'levy a carbon price', '______ a carbon price'],
      ['incentive', '激励', '', 'an incentive to reduce emissions', 'an ______ to reduce emissions'],
      ['disclose', '披露', '', 'disclose emissions', '______ emissions'],
      ['beef up', '加强', '', 'beef up policies', '______ policies'],
      ['carbon intensity', '碳排放强度', '', 'emissions relative to output', 'emissions relative to output'],
      ['embodied emissions', '隐含排放', '', 'emissions associated with production', 'emissions associated with production', ['embodied emission']],
      ['phase out', '逐步淘汰', '', 'phase out free permits', '______ free permits'],
      ['substantive', '实质性的', '', 'substantive change', '______ change'],
      ['monitor', '监测', '', 'monitor carbon footprints', '______ carbon footprints'],
      ['comply', '遵守', '', 'comply with rules', '______ with rules', ['comply with']],
      ['level playing field', '公平竞争环境', '', 'operate on a level playing field', 'operate on a ______', ['a level playing field']]
    ],
    8: [
      ['quantitative easing', '量化宽松', '', 'mass purchases of long-term bonds', 'mass purchases of long-term bonds', ['qe']],
      ['reserve', '准备金', '', 'central-bank reserves', 'central-bank ______', ['reserves']],
      ['bond yield', '债券收益率', '', 'lower bond yields', 'lower ______', ['bond yields']],
      ['paper loss', '账面损失', '', 'an unrealized loss', 'an unrealized loss', ['paper losses']],
      ['maturity', '到期；期限', '', 'bonds across maturities', 'bonds across ______', ['maturities']],
      ['stimulus', '刺激措施', '', 'economic stimulus', 'economic ______'],
      ['inflationary', '导致通胀的', '', 'inflationary pressure', '______ pressure'],
      ['crystallize', '使具体化；使损失实现', '', 'paper losses crystallize', 'paper losses ______', ['crystallise']],
      ['gloss over', '掩饰；轻描淡写', '', 'gloss over an issue', '______ an issue'],
      ['counter-productive', '适得其反的', '', 'counter-productive stimulus', '______ stimulus', ['counterproductive']],
      ['seize up', '停止正常运转', '', 'markets seize up', 'markets ______'],
      ['lender of last resort', '最后贷款人', '', 'provide emergency liquidity', 'provide emergency liquidity'],
      ['resort to', '诉诸；采用', '', 'resort to QE', '______ QE'],
      ['fiscal', '财政的', '', 'fiscal stimulus', '______ stimulus'],
      ['strain', '使承压', '', 'strain public budgets', '______ public budgets']
    ]
  };

  /* 合订本「词族与易错点」中与核心词相关的词形变化 */
  var FAMILY = {
    'coordinate': 'coordinate → coordination', 'initiate': 'initiate → initiation / initiative',
    'intensity': 'intense → intensity / intensify', 'mediocrity': 'mediocre → mediocrity',
    'seamlessly': 'seamless → seamlessly', 'chaotic': 'chaos → chaotic', 'fame': 'fame → famous',
    'bind': 'bind → bound → bound（过去式、过去分词都是 bound）', 'touching': 'touch → touching / touched',
    'monetize': 'monetize → monetization', 'personalize': 'personalize → personalization',
    'immature': 'mature ↔ immature', 'specialize': 'specialize → specialization / specialist',
    'astonishing': 'astonish → astonishing / astonished', 'lengthy': 'length → lengthy',
    'inescapably': 'inescapable → inescapably', 'tricky': 'trick → tricky',
    'navigate': 'navigate → navigation', 'orientation': 'orient → orientation',
    'amplify': 'amplify → amplification', 'accelerate': 'accelerate → acceleration',
    'revolutionize': 'revolution → revolutionary → revolutionize', 'reinforcement': 'reinforce → reinforcement',
    'assemble': 'assemble → assembly', 'contemplate': 'contemplate → contemplation',
    'verification': 'verify → verification', 'authenticate': 'authenticate → authentication / authentic',
    'identity': 'identify → identity / identification', 'inclusive': 'include → inclusion / inclusive',
    'empower': 'empower → empowerment', 'digitize': 'digitize → digitization',
    'valid': 'valid → validity / validate', 'resilience': 'resilient → resilience',
    'ultimately': 'ultimate → ultimately', 'occasionally': 'occasion → occasional → occasionally',
    'complex': 'complex → complexity', 'transactional': 'transaction → transactional',
    'reciprocal': 'reciprocal → reciprocity', 'fictional': 'fiction → fictional',
    'admission': 'admit → admission', 'committed': 'commit → commitment / committed',
    'immoral': 'moral ↔ immoral'
  };

  var NOTES = {
    'admission': '课文中按“承认”理解。',
    'prevail': 'prevail 是动词。',
    'thumbprint': 'thumbprint 按一个词条复习。',
    'creative': '这里的 creative 是名词。'
  };

  VOCAB[6] = [
    ['toil', '辛苦工作', 'v.', 'toil behind the scenes', '______ behind the scenes'],
    ['identity', '身份', 'n.', 'prove someone’s identity', 'prove someone’s ______'],
    ['verification', '核验；证实', 'n.', 'identity verification', 'identity ______'],
    ['authenticate', '鉴定；验证真伪', 'v.', 'authenticate a user', '______ a user'],
    ['bakery', '面包店', 'n.', 'a local bakery', 'a local ______'],
    ['scammer', '骗子', 'n.', 'distinguish customers from scammers', 'distinguish customers from ______', ['scammers']],
    ['critical', '关键的', 'adj.', 'be critical to commerce', 'be ______ to commerce'],
    ['empower', '赋能；使能够', 'v.', 'empower small businesses', '______ small businesses'],
    ['dynamic', '有活力的', 'adj.', 'a dynamic economy', 'a ______ economy'],
    ['inclusive', '包容的', 'adj.', 'an inclusive service', 'an ______ service'],
    ['valid', '有效的；有根据的', 'adj.', 'valid information', '______ information'],
    ['lean into', '积极投入', 'phr.', 'lean into digital technology', '______ digital technology'],
    ['digitize', '使数字化', 'v.', 'digitize public services', '______ public services', ['digitise']],
    ['advanced', '先进的', 'adj.', 'an advanced system', 'an ______ system'],
    ['issue', '发布；发放', 'v.', 'issue an identity card', '______ an identity card'],
    ['thumbprint', '拇指纹', 'n.', 'verify a thumbprint', 'verify a ______'],
    ['promising', '有前景的', 'adj.', 'a promising initiative', 'a ______ initiative'],
    ['medication', '药物', 'n.', 'access medication', 'access ______'],
    ['hack', '非法侵入计算机系统', 'v.', 'protect systems from being hacked', 'protect systems from being ______', ['hacked']],
    ['enable', '使能够', 'v.', 'enable users to access services', '______ users to access services'],
    ['merchant', '商人', 'n.', 'online merchants', 'online ______', ['merchants']],
    ['ultimately', '最终', 'adv.', 'ultimately build trust', '______ build trust'],
    ['resilience', '韧性；恢复力', 'n.', 'build community resilience', 'build community ______']
  ];
  VOCAB[7] = [
    ['allegiance', '忠诚；拥护', 'n.', 'shift one’s allegiance', 'shift one’s ______'],
    ['occasionally', '偶尔', 'adv.', 'occasionally change a pronoun', '______ change a pronoun'],
    ['glimpse', '一瞥；初步感受', 'n.', 'a glimpse of a future identity', 'a ______ of a future identity'],
    ['forge', '努力缔造', 'v.', 'forge a relationship', '______ a relationship'],
    ['virtue', '美德', 'n.', 'loyalty as a virtue', 'loyalty as a ______'],
    ['complex', '复杂的', 'adj.', 'a complex relationship', 'a ______ relationship'],
    ['transactional', '交易型的', 'adj.', 'a transactional relationship', 'a ______ relationship'],
    ['reciprocal', '互惠的', 'adj.', 'reciprocal support', '______ support'],
    ['impose', '使承受；施加', 'v.', 'impose costs on workers', '______ costs on workers', ['impose on']],
    ['bump', '增长', 'n.', 'a wage bump', 'a wage ______'],
    ['fictional', '虚构的', 'adj.', 'a fictional employee', 'a ______ employee'],
    ['dump', '推卸；丢下', 'v.', 'dump work on someone', '______ work on someone'],
    ['admission', '承认；准入', 'n.', 'an admission that incentives matter', 'an ______ that incentives matter'],
    ['nudge', '轻推；推动', 'n./v.', 'a nudge to stay', 'a ______ to stay'],
    ['nonetheless', '然而', 'adv.', 'nonetheless remain attached', '______ remain attached'],
    ['unfaithful', '不忠诚的', 'adj.', 'be described as unfaithful', 'be described as ______'],
    ['prevail', '盛行；占上风', 'v.', 'an attitude still prevails', 'an attitude still ______', ['prevails']],
    ['treachery', '背叛', 'n.', 'not an act of treachery', 'not an act of ______'],
    ['blend', '混合；结合', 'n.', 'a blend of experience and new skills', 'a ______ of experience and new skills'],
    ['co-author', '合著者', 'n.', 'the study’s co-authors', 'the study’s ______', ['co-authors', 'coauthor', 'coauthors']],
    ['wrongdoing', '不法；不当行为', 'n.', 'report wrongdoing', 'report ______'],
    ['committed', '投入的；坚定的', 'adj.', 'be committed to doing', 'be ______ to doing', ['committed to']],
    ['warrant', '使有必要；值得', 'v.', 'warrant an investigation', '______ an investigation'],
    ['chunk', '相当大的量', 'n.', 'a chunk of one’s time', 'a ______ of one’s time'],
    ['stay put', '留在原地', 'phr.', 'choose to stay put', 'choose to ______'],
    ['contingent', '取决于条件的', 'adj.', 'be contingent on fair treatment', 'be ______ on fair treatment', ['contingent on']],
    ['immoral', '不道德的', 'adj.', 'regard leaving as immoral', 'regard leaving as ______']
  ];

  var vocab = [];
  Object.keys(VOCAB).forEach(function (u) {
    VOCAB[u].forEach(function (v) {
      vocab.push({
        id: 'v' + u + '-' + v[0], unit: Number(u), source: BOOK, section: '核心词汇与搭配',
        word: v[0], zh: v[1], pos: v[2], colloc: v[3], masked: v[4], alt: v[5] || [],
        family: FAMILY[v[0]] && !(u === '4' && v[0] === 'attribute') ? FAMILY[v[0]] : '',
        note: NOTES[v[0]] || ''
      });
    });
  });

  /* ---------- 词族变形：[单元, 提示词, 句子, 可接受答案(第一个为标准), 理由, 词族链, 另一形式例句, 例句出处, 易错点] ---------- */
  var WF = [
    [1, 'coordinate', 'Clear ______ between teams kept the launch on schedule.', ['coordination'], '形容词 clear 之后、介词 between 之前需要名词。', 'coordinate → coordination', 'The manager had to coordinate efforts across multiple departments.', 'Unit 1 词汇跟读 · 例句', ''],
    [1, 'flourish', 'Several online communities are now ______.', ['flourishing'], '这里描述发展繁荣的状态，are 之后用形容词。', 'flourish → flourishing', '', '', ''],
    [1, 'seamless', 'Customers moved ______ from the app to the website.', ['seamlessly'], '修饰动词 moved，用副词。', 'seamless → seamlessly', '', '', ''],
    [1, 'intense', 'The ______ of competition increased after three rivals entered.', ['intensity'], 'the ______ of 结构需要名词。', 'intense → intensity / intensify', '', '', 'intensify 是动词（加剧），这里要名词。'],
    [1, 'fame', 'The campaign became ______ because it challenged a familiar stereotype.', ['famous'], 'became 之后用形容词。', 'fame → famous', 'She rose to fame after her viral social media campaign.', 'Unit 1 词汇跟读 · 例句', ''],
    [1, 'chaos', 'The debate became increasingly ______ after the rules were removed.', ['chaotic'], 'increasingly 修饰形容词。', 'chaos → chaotic', '', '', ''],
    [1, 'touch', 'The story was deeply ______ and brought several viewers to tears.', ['touching'], '故事“令人感动”，用 touching。', 'touch → touching / touched', '', '', '事物令人感动用 touching；人感到感动才用 touched。'],
    [1, 'bind', 'Their shared experience has ______ them together.', ['bound'], 'has 之后接过去分词。', 'bind → bound → bound', 'Shared values bind employees together and strengthen company culture.', 'Unit 1 词汇跟读 · 例句', 'bind 的过去式和过去分词都是 bound。'],
    [1, 'initiation', 'The brand plans to ______ a discussion about waste next month.', ['initiate'], 'plans to 之后接动词原形。', 'initiate → initiation / initiative', 'a promising initiative', 'Unit 6 核心词汇与搭配', ''],
    [1, 'mediocre', 'The proposal avoids the ______ of simply copying competitors.', ['mediocrity'], 'the 之后用名词，of 引出具体表现。', 'mediocre → mediocrity', '', '', ''],

    [2, 'monetize', 'The app’s ______ still depends mainly on advertising.', ['monetization', 'monetisation'], '名词所有格 app’s 之后需要名词。', 'monetize → monetization', 'monetize users’ time', 'Unit 2 核心词汇与搭配', ''],
    [2, 'astonish', 'The campaign delivered an ______ increase in views.', ['astonishing'], '修饰 increase，表示“令人惊讶的”，用 -ing 形容词。', 'astonish → astonishing / astonished', '', '', '事物令人惊讶用 astonishing；人感到惊讶用 astonished。'],
    [2, 'mature', 'The new team is still ______ and needs experienced guidance.', ['immature'], 'still 与 needs guidance 说明“尚未成熟”，需要加否定前缀。', 'mature ↔ immature', '', '', '注意语境要求反义词。'],
    [2, 'personalize', 'The agency offers highly ______ messages based on customer preferences.', ['personalized', 'personalised'], '信息是“被个性化处理的”，用过去分词作定语。', 'personalize → personalized / personalization', 'personalize advertising', 'Unit 2 核心词汇与搭配', ''],
    [2, 'specialize', 'Her area of ______ is social-media advertising.', ['specialization', 'specialisation'], 'of 之后用名词，指专业领域。', 'specialize → specialization / specialist', 'specialize in direct response ads', 'Unit 2 核心词汇与搭配', 'specialist 指专家（人），这里指领域。'],
    [2, 'length', 'A ______ approval process delayed the launch.', ['lengthy'], '修饰 process，用形容词。', 'length → lengthy', '', '', ''],
    [2, 'trick', 'The choice became ______ once both suppliers changed their prices.', ['tricky'], 'became 之后用形容词。', 'trick → tricky', '', '', ''],
    [2, 'inescapable', 'Some costs are ______ linked to the format itself.', ['inescapably'], '修饰过去分词 linked，用副词。', 'inescapable → inescapably', '', '', ''],
    [2, 'prompt', 'The change has ______ rivals to redesign their apps.', ['prompted'], 'has 之后用过去分词。', 'prompt → prompted → prompted', 'prompt rivals to adapt', 'Unit 2 核心词汇与搭配', ''],

    [3, 'navigate', 'Reliable ______ is essential when GPS signals are weak.', ['navigation'], '空格是主语的中心词，需要名词。', 'navigate → navigation', 'navigate a changing world', 'Unit 3 核心词汇与搭配', ''],
    [3, 'cognition', 'The workshop supports children’s ______ development.', ['cognitive'], 'development 之前用形容词。', 'cognition → cognitive', '', '', ''],
    [3, 'amplify', 'The report calls for the ______ of useful ideas rather than their suppression.', ['amplification'], 'the ______ of 结构需要名词。', 'amplify → amplification', 'amplify human capabilities', 'Unit 3 核心词汇与搭配', ''],
    [3, 'accelerate', 'The rapid ______ of development surprised the team.', ['acceleration'], '形容词 rapid 修饰名词。', 'accelerate → acceleration', 'accelerate development', 'Unit 3 核心词汇与搭配', ''],
    [3, 'revolution', 'The product could ______ the way small firms manage orders.', ['revolutionize', 'revolutionise'], '情态动词 could 之后用动词原形。', 'revolution → revolutionary → revolutionize', '', '', ''],
    [3, 'reinforce', 'Structural ______ of the roof is required before work continues.', ['reinforcement'], '形容词 Structural 之后用名词；谓语 is 说明这里用单数形式。', 'reinforce → reinforcement', '', '', ''],
    [3, 'assemble', 'Final ______ of the equipment will take two days.', ['assembly'], 'Final 修饰名词，of 引出对象。', 'assemble → assembly', 'assemble tools and teams', 'Unit 3 核心词汇与搭配', ''],
    [3, 'credit', 'The engineer was ______ with designing the new tool.', ['credited'], 'be credited with 表示“被认为有某项贡献”。', 'credit → credited（be credited with）', 'credit a designer with an invention', 'Unit 3 核心词汇与搭配', ''],
    [3, 'orient', 'New employees attend an ______ session before starting work.', ['orientation'], 'orientation session 指入职介绍。', 'orient → orientation', '', '', ''],
    [3, 'contemplate', 'After careful ______, the board approved the pilot.', ['contemplation'], '形容词 careful 修饰名词。', 'contemplate → contemplation', 'contemplate a future shaped by AI', 'Unit 3 核心词汇与搭配', ''],

    [6, 'verify', 'Identity ______ is required before an account can be opened.', ['verification'], '需要名词作主语的中心词。', 'verify → verification', 'verify a thumbprint', 'Unit 6 核心词汇与搭配', ''],
    [6, 'authentic', 'The system checks the ______ of each document.', ['authenticity'], 'the ______ of 结构；指“真伪程度”用 authenticity。', 'authentic → authenticity；authenticate → authentication', 'authenticate a user', 'Unit 6 核心词汇与搭配', 'authentication 指核验身份的过程，authenticity 指真实性。'],
    [6, 'identify', 'Someone stole her personal details and used her ______ to open a bank account.', ['identity'], '被冒用的是“身份”，用名词 identity。', 'identify → identity / identification', '', '', 'identification 指识别过程或身份证明材料，identity 指身份本身。'],
    [6, 'include', 'The service aims to improve financial ______.', ['inclusion'], 'financial 之后用名词。', 'include → inclusion / inclusive', 'an inclusive service', 'Unit 6 核心词汇与搭配', ''],
    [6, 'include', 'A more ______ service offers assistance to users without smartphones.', ['inclusive'], '修饰 service，用形容词。', 'include → inclusion / inclusive', 'financial inclusion', 'Unit 6 商务术语', ''],
    [6, 'empower', 'The project supports the ______ of small businesses.', ['empowerment'], 'the ______ of 结构需要名词。', 'empower → empowerment', 'empower small businesses', 'Unit 6 核心词汇与搭配', ''],
    [6, 'digitize', 'The ______ of public records reduced paperwork.', ['digitization', 'digitisation'], '需要名词作主语。', 'digitize → digitization', 'digitize public services', 'Unit 6 核心词汇与搭配', ''],
    [6, 'valid', 'The new evidence raised doubts about the ______ of the claim.', ['validity'], 'the ______ of 结构需要名词。', 'valid → validity / validate', 'valid information', 'Unit 6 核心词汇与搭配', ''],
    [6, 'resilient', 'The backup process strengthened the firm’s ______.', ['resilience', 'resiliency'], '所有格 firm’s 之后接名词。', 'resilient → resilience', '', '', ''],
    [6, 'ultimate', 'The project will ______ benefit customers in remote areas.', ['ultimately'], '修饰动词 benefit，用副词。', 'ultimate → ultimately', '', '', ''],

    [7, 'reciprocal', 'A successful partnership requires ______, not one-sided sacrifice.', ['reciprocity'], 'requires 之后需要名词作宾语。', 'reciprocal → reciprocity', 'reciprocal support', 'Unit 7 核心词汇与搭配', ''],
    [7, 'complex', 'The survey examined the ______ of employee loyalty.', ['complexity'], 'the ______ of 结构需要名词。', 'complex → complexity', 'a complex relationship', 'Unit 7 核心词汇与搭配', ''],
    [7, 'transaction', 'The contract describes a purely ______ relationship.', ['transactional'], '修饰 relationship，用形容词。', 'transaction → transactional', '', '', ''],
    [7, 'fiction', 'The researchers used a ______ employee in their experiment.', ['fictional'], '修饰 employee，表示并非真实人物。', 'fiction → fictional', '', '', ''],
    [7, 'admit', 'The payment was an ______ that incentives matter.', ['admission'], '冠词 an 之后用名词；此处意为“承认”。', 'admit → admission', '', '', 'admission 在课文中意为“承认”。'],
    [7, 'commit', 'Her ______ to fair treatment impressed the team.', ['commitment'], 'her 之后用名词，后接 to 短语。', 'commit → commitment / committed', 'be committed to doing', 'Unit 7 核心词汇与搭配', ''],
    [7, 'commit', 'The manager is ______ to supporting staff development.', ['committed'], 'be committed to doing，to 是介词。', 'commit → commitment / committed', 'Her commitment to fair treatment impressed the team.', 'Unit 7 词形练习', 'to 是介词，后面接 -ing。'],
    [7, 'occasion', 'The consultant visits the office only ______, not every week.', ['occasionally'], '修饰动词 visits，用副词。', 'occasion → occasional → occasionally', '', '', ''],
    [7, 'moral', 'Falsifying safety records is ______.', ['immoral'], '伪造安全记录应受道德否定，需要否定前缀 im-。', 'moral ↔ immoral', '', '', '注意语境要求反义词。'],
    [7, 'co-author', 'The study had three ______ who worked at different universities.', ['co-authors', 'coauthors'], 'three 之后用可数名词复数。', 'co-author → co-authors', '', '', '']
  ];
  var wordForms = WF.map(function (w, i) {
    return {
      id: 'w' + w[0] + '-' + w[1] + '-' + w[3][0], unit: w[0], source: BOOK, section: '词形练习及参考答案 / 词族与易错点',
      base: w[1], sentence: w[2], answers: w[3], reason: w[4], chain: w[5], more: w[6], moreFrom: w[7], pitfall: w[8]
    };
  });

  /* ---------- 用法选择：[单元, 类型, 句子, [正确项, 干扰项×3], [对应解释×4], 拓展短句, 小节] ---------- */
  var S1 = '精讲单元选择练习及参考答案';
  var S2 = '根据「核心词汇与搭配」改写';
  var US = [
    [1, '搭配', 'The short film helped the company win ______ skeptical viewers.', ['over', 'off', 'under', 'along'], ['win over sb. 表示争取到某人的支持。', 'win off 不构成这个意思的固定搭配。', 'win under 不是固定搭配。', 'win along 不是固定搭配。'], 'The new service won over many young users.', S1 + '（Text 1 Para. 2）'],
    [1, '搭配', 'The brand excels ______ executing complex programs.', ['at', 'on', 'for', 'with'], ['excel at doing 表示擅长做某事。', 'excel 不与 on 搭配表示“擅长”。', 'excel for 不表示“擅长做某事”。', 'excel with 不表示“擅长做某事”。'], 'Our team excels at solving customer problems.', S1 + '（Text 1 Para. 3）'],
    [1, '搭配', 'The images did not conform ______ the narrow beauty ideal.', ['to', 'by', 'for', 'at'], ['conform to 表示符合、遵从（标准）。', 'conform 不与 by 搭配。', 'conform 不与 for 搭配。', 'conform 不与 at 搭配。'], 'All packaging must conform to the new standard.', S1 + '（Text 1 Para. 5）'],
    [1, '词性', 'The company kept investing ______ disappointing results.', ['despite', 'although', 'because', 'unless'], ['despite 是介词，可直接接名词短语。', 'although 是连词，后面要接句子。', 'because 是连词，后面要接句子。', 'unless 是连词，后面要接句子。'], 'Sales rose despite strong competition.', S1 + '（Text 1 Para. 6）'],
    [1, '搭配', 'The company struggled to come ______ a workable branding model.', ['up with', 'down on', 'out of', 'away from'], ['come up with 表示想出（办法、方案）。', 'come down on 表示严厉批评。', 'come out of 表示从……中出来。', 'come away from 表示离开。'], 'We need to come up with a better slogan.', S1 + '（Text 1 Para. 6）'],
    [1, '词义', 'The new platform may ______ a new era of brand communication.', ['herald', 'bind', 'critique', 'pitch in'], ['herald a new era 表示预示新时代。', 'bind 表示使结合，不能接 a new era。', 'critique 表示评论，语义不合。', 'pitch in 表示参与、出力，语义不合。'], 'Social media heralded a new era of marketing.', S2],
    [1, '词义', 'Brands are eager to ______ emerging online communities.', ['tap into', 'pitch in', 'call the shots', 'grease the wheels'], ['tap into 表示挖掘、利用（资源或文化）。', 'pitch in 表示参与出力，不直接接这个宾语。', 'call the shots 表示发号施令，是完整短语，不再接宾语。', 'grease the wheels 表示使顺利进行，常接 for。'], 'The campaign tapped into an emerging culture.', S2],
    [1, '词性', 'Customers can move ______ between channels.', ['seamlessly', 'seamless', 'seam', 'seamlessness'], ['修饰动词 move 用副词。', 'seamless 是形容词，不能修饰 move。', 'seam 是名词（接缝）。', 'seamlessness 是名词。'], 'The two systems work together seamlessly.', S2],
    [1, '词义', 'Fans were happy to ______ and share their own ideas for the campaign.', ['pitch in', 'tap into', 'conform to', 'bind'], ['pitch in 表示参与、出力，可以不接宾语。', 'tap into 需要宾语。', 'conform to 需要宾语，意思是遵从。', 'bind 是及物动词，这里缺少宾语。'], 'Everyone pitched in to meet the deadline.', S2],
    [1, '词义', 'Shared interests can ______ communities together.', ['bind', 'initiate', 'herald', 'leapfrog'], ['bind ... together 表示使……紧密结合。', 'initiate 表示发起，不与 together 构成此义。', 'herald 表示预告。', 'leapfrog 表示越级超越。'], 'A common goal bound the team together.', S2],

    [2, '搭配', 'The platform has changed online entertainment for ______.', ['good', 'well', 'better', 'best'], ['for good 表示永久地。', 'for well 不是固定搭配。', 'for the better 才表示“向好的方向”，这里没有 the。', 'for the best 需要 the，意思也不同。'], 'The app closed for good last year.', S1 + '（Text 1 Para. 1）'],
    [2, '搭配', 'The new design got users hooked ______ short clips.', ['on', 'in', 'at', 'with'], ['get sb. hooked on 表示使某人对……上瘾。', 'hooked in 不表示对某物上瘾。', 'hooked at 不是固定搭配。', 'hooked with 不是固定搭配。'], 'Many viewers are hooked on short videos.', S1 + '（Para. 1）'],
    [2, '句型', 'Users spend twice ______ long on App A as on App B.', ['as', 'so', 'more', 'than'], ['倍数 + as + 原级 + as。', 'so ... as 一般不用于倍数肯定句。', 'more 不能与原级 long + as 搭配。', 'than 要与比较级连用。'], 'This ad costs three times as much as that one.', S1 + '（Para. 2）'],
    [2, '搭配', 'The platform struggled to keep up ______ older networks in revenue per hour.', ['with', 'to', 'at', 'for'], ['keep up with 表示跟上。', 'keep up to 不表示“跟上对手”。', 'keep up at 表示在某事上坚持，语义不合。', 'keep up for 表示持续一段时间。'], 'Small firms must keep up with new technology.', S1 + '（Para. 6）'],
    [2, '搭配', 'Guesswork is no substitute ______ reliable customer data.', ['for', 'of', 'to', 'by'], ['a substitute for 表示……的替代品。', 'substitute of 不是标准搭配。', 'substitute 作名词时不与 to 搭配。', 'substitute by 不用于这个名词结构。'], 'A long video is no substitute for a clear message.', S1 + '（Para. 8）'],
    [2, '搭配', 'The new app hopes to wean users ______ an old habit.', ['off', 'up', 'in', 'at'], ['wean sb. off sth. 表示使某人逐步戒除。', 'wean up 不是固定搭配。', 'wean in 不是固定搭配。', 'wean at 不是固定搭配。'], 'The company is weaning customers off paper bills.', S2],
    [2, '搭配', 'The agency specializes ______ direct response ads.', ['in', 'on', 'at', 'for'], ['specialize in 表示专门从事。', 'specialize 通常不与 on 搭配表示专门从事。', 'specialize at 不是固定搭配。', 'specialize for 不表示专门领域。'], 'She specializes in social-media advertising.', S2],
    [2, '搭配', 'The new format was less effective ______ the board.', ['across', 'over', 'along', 'on'], ['across the board 表示全面地。', 'over the board 不表示“全面地”。', 'along the board 不是固定搭配。', 'on the board 表示在董事会或板上，语义不合。'], 'Prices fell across the board.', S2],
    [2, '句型', 'The change may prompt rivals ______ their apps.', ['to redesign', 'redesigning', 'redesign', 'redesigned'], ['prompt sb. to do sth. 表示促使某人做某事。', 'prompt sb. 后不接 -ing 表示这个意思。', '缺少不定式标记 to。', '过去分词不能构成这个结构。'], 'Low sales prompted the firm to change its strategy.', S2],
    [2, '搭配', 'The cheaper plan comes ______ a snag: users must watch more ads.', ['with', 'at', 'by', 'of'], ['come with a snag 表示带有一个隐患。', 'come at 常接代价（at a price），这里不合。', 'come by 表示获得。', 'come of 表示由……产生，语义不合。'], 'The free service comes with a snag.', S2],

    [3, '句型', 'The answer is not to stop progress ______ to guide it responsibly.', ['but', 'and', 'or', 'so'], ['not ... but ... 表示“不是……而是……”。', 'and 不能与 not 构成对比取舍。', 'or 表示选择，不合句意。', 'so 表示结果，不合句意。'], 'The goal is not to replace judgment but to support it.', S1 + '（Para. 6）'],
    [3, '句型', 'The faster we receive feedback, ______ we can improve the tool.', ['the better', 'better', 'best', 'the best'], ['“the + 比较级，the + 比较级”结构。', '后半句比较级前缺少 the。', '这个结构不用最高级。', '这个结构不用最高级。'], 'The earlier we start, the more we can learn.', S1 + '（Para. 6）'],
    [3, '搭配', 'Its beauty lies ______ the collaboration behind it.', ['in', 'on', 'at', 'for'], ['lie in 表示“在于”。', 'lie on 表示位于……之上。', 'lie at 常用于 lie at the heart of，这里不合。', 'lie for 不表示“在于”。'], 'The value of the tool lies in its flexibility.', S1 + '（Para. 7）'],
    [3, '搭配', 'The designer teamed up ______ engineers to build the platform.', ['with', 'to', 'for', 'by'], ['team up with 表示与……合作。', 'team up to 后接动词原形，不接合作对象。', 'team up for 后接目的，不接合作对象。', 'team up by 不表示合作对象。'], 'We teamed up with a local school.', S1 + '（Para. 9）'],
    [3, '词义', 'The project would not have succeeded without ideas we might ______ have ignored.', ['otherwise', 'instead of', 'although', 'unless'], ['otherwise 表示“在别的情况下”。', 'instead of 是介词短语，不能放在这里。', 'although 是连词，这里不需要连接另一分句。', 'unless 是连词，意思是“除非”。'], 'The tool shows patterns we might otherwise miss.', S1 + '（Para. 11 语境）'],
    [3, '搭配', 'The manager attributes the success ______ teamwork.', ['to', 'for', 'with', 'by'], ['attribute A to B：把 A 归因于 B。', 'attribute 不与 for 搭配。', 'attribute 不与 with 搭配。', 'by 不能引出归因对象。'], 'Analysts attribute the sales jump to the new product line.', S2],
    [3, '搭配', 'The engineer is credited ______ designing the tool.', ['with', 'of', 'at', 'from'], ['be credited with 表示被认为有某项贡献。', 'credit 不与 of 搭配。', 'credit 不与 at 搭配。', 'from 不能引出贡献内容。'], 'She is credited with the new design.', S2],
    [3, '句型', 'These tools have the potential ______ the way people work.', ['to revolutionize', 'revolutionizing', 'revolutionize', 'revolutionized'], ['have the potential to do sth.。', 'potential 后一般不直接接 -ing。', '缺少不定式标记 to。', '过去分词不能构成这个结构。'], 'The design has the potential to cut costs.', S2],
    [3, '搭配', 'Businesses should create tools that work ______ the benefit of customers.', ['to', 'in', 'on', 'with'], ['to the benefit of 表示对……有益。', 'in the benefit of 不是固定搭配。', 'on the benefit of 不是固定搭配。', 'with the benefit of 表示“借助……”，语义不合。'], 'Open standards are to the benefit of smaller firms.', S2],
    [3, '词义', 'Cheap sensors may ______ a new era of connected devices.', ['usher in', 'usher out', 'team up', 'lie in'], ['usher in 表示开启（新时代）。', 'usher out 表示送走、结束，与 new era 矛盾。', 'team up 表示合作，不接这个宾语。', 'lie in 表示在于。'], 'The invention ushered in a new era.', S2],

    [6, '搭配', 'The tool gives users access ______ essential services.', ['to', 'for', 'at', 'with'], ['access to 表示获得、使用……的机会。', 'access 作名词时不与 for 搭配。', 'access 作名词时不与 at 搭配。', 'access 作名词时不与 with 搭配。'], 'Everyone needs access to basic banking.', S1 + '（Text 1 Para. 2–3）'],
    [6, '搭配', 'The merchant can tell the difference ______ a customer and a scammer.', ['between', 'among', 'from', 'across'], ['the difference between A and B。', 'among 用于三者及以上的整体，这里是 A and B。', 'from 不与 A and B 构成这个结构。', 'across 表示跨越。'], 'Can you see the difference between the two cards?', S1 + '（Para. 2）'],
    [6, '搭配', 'The card has a chip built ______.', ['in', 'up', 'out', 'away'], ['built in 表示内置的。', 'built up 表示逐步积累。', 'built out 表示扩建，语义不合。', 'built away 不是固定搭配。'], 'The phone has a security feature built in.', S1 + '（Para. 4）'],
    [6, '搭配', 'The service connects people ______ local businesses.', ['to', 'on', 'for', 'at'], ['connect ... to ... 表示把……与……联系起来。', 'connect on 不引出连接对象。', 'connect for 表示目的，不引出连接对象。', 'connect at 表示地点。'], 'The app connects buyers to nearby shops.', S1 + '（Para. 5）'],
    [6, '搭配', 'These services used to be out ______ reach for some residents.', ['of', 'from', 'to', 'with'], ['out of reach 表示够不着、无法获得。', 'out from reach 不是固定搭配。', 'out to reach 意思不同，语法也不合。', 'out with reach 不是固定搭配。'], 'For some families, insurance is still out of reach.', S1 + '（Para. 5）'],
    [6, '搭配', 'Trust is critical ______ commerce.', ['to', 'of', 'at', 'with'], ['be critical to 表示对……至关重要。', 'be critical of 表示批评，意思不同。', 'critical at 不表示“对……关键”。', 'critical with 不表示“对……关键”。'], 'Clear instructions are critical to success.', S2],
    [6, '搭配', 'The company decided to lean ______ digital technology.', ['into', 'off', 'up', 'down'], ['lean into 表示积极投入。', 'lean off 不表示投入。', 'lean up 不是这个意思的搭配。', 'lean down 表示俯身。'], 'The bank is leaning into mobile services.', S2],
    [6, '句型', 'The app will enable users ______ public services.', ['to access', 'accessing', 'access', 'accessed'], ['enable sb. to do sth.。', 'enable sb. 后不接 -ing。', '缺少不定式标记 to。', '过去分词不能构成这个结构。'], 'The new system enables merchants to accept payments online.', S2],
    [6, '句型', 'We need to protect our systems from ______ hacked.', ['being', 'be', 'been', 'to be'], ['介词 from 后用动名词，被动形式是 being done。', '介词后不能接动词原形。', 'been 不能直接放在介词后。', '介词 from 后不接不定式。'], 'Passwords help stop accounts from being stolen.', S2],
    [6, '词性', 'The system checks whether the information is ______.', ['valid', 'validity', 'validate', 'validly'], ['is 后用形容词作表语。', 'validity 是名词。', 'validate 是动词。', 'validly 是副词。'], 'Users must provide valid information.', S2],

    [7, '搭配', 'The candidate felt attached ______ the team, not just the company name.', ['to', 'with', 'at', 'for'], ['be attached to 表示对……有感情。', 'attached with 表示附带着，意思不同。', 'attached at 不表示情感归属。', 'attached for 不是固定搭配。'], 'Many employees are attached to their colleagues.', S1 + '（Para. 2）'],
    [7, '搭配', 'Higher mobility was associated ______ faster wage growth.', ['with', 'to', 'for', 'by'], ['be associated with 表示与……相关。', 'associated to 不是标准搭配。', 'associated for 不表示相关。', 'by 引出动作执行者，不合句意。'], 'Good treatment is associated with higher commitment.', S1 + '（Para. 3）'],
    [7, '搭配', 'The organization asked employees to work overtime ______ no pay.', ['for', 'at', 'with', 'by'], ['for no pay 表示没有报酬地。', 'at no 常见于 at no cost，不与 pay 这样搭配。', 'with no pay 不是本课练习的固定表达，习惯用 for no pay。', 'by no pay 不成立。'], 'Nobody should be expected to work for no pay.', S1 + '（Para. 4）'],
    [7, '搭配', 'Employees may decide to leave ______ a moment’s notice.', ['at', 'in', 'by', 'for'], ['at a moment’s notice 表示一接到通知就、随时。', 'in 不用于这个固定短语。', 'by 不用于这个固定短语。', 'for 不用于这个固定短语。'], 'The team can change plans at a moment’s notice.', S1 + '（Para. 8）'],
    [7, '搭配', 'Staff may go the extra ______ when they feel genuinely valued.', ['mile', 'road', 'route', 'path'], ['go the extra mile 表示加倍努力。', 'go the extra road 不是固定表达。', 'go the extra route 不是固定表达。', 'go the extra path 不是固定表达。'], 'She always goes the extra mile for clients.', S1 + '（Para. 8）'],
    [7, '句型', 'The manager is committed to ______ staff development.', ['supporting', 'support', 'supported', 'supports'], ['be committed to doing，to 是介词。', '这里的 to 是介词，不接动词原形。', '过去分词不能作这个介词的宾语。', '第三人称单数不能放在介词后。'], 'We are committed to treating employees fairly.', S2],
    [7, '搭配', 'Firms should not impose extra costs ______ workers.', ['on', 'to', 'at', 'for'], ['impose sth. on sb. 表示把……强加给某人。', 'impose 不与 to 搭配。', 'impose 不与 at 搭配。', 'for 不能引出承受者。'], 'The policy imposes a burden on new staff.', S2],
    [7, '搭配', 'Loyalty should be contingent ______ fair treatment.', ['on', 'of', 'to', 'with'], ['be contingent on 表示取决于。', 'contingent of 不表示“取决于”。', 'contingent to 不是本义搭配。', 'contingent with 不是固定搭配。'], 'The bonus is contingent on staying for a year.', S2],
    [7, '搭配', 'Some managers regard leaving ______ immoral.', ['as', 'to', 'for', 'by'], ['regard ... as ... 表示把……看作……。', 'regard 不用 to 引出看法。', 'regard 不用 for 引出看法。', 'regard 不用 by 引出看法。'], 'She regards loyalty as a virtue.', S2],
    [7, '词义', 'Instead of moving to another firm, she decided to ______.', ['stay put', 'stay up', 'stay out', 'stay off'], ['stay put 表示留在原地、不走。', 'stay up 表示熬夜。', 'stay out 表示待在外面。', 'stay off 表示远离、不接近。'], 'Many workers stay put during uncertain times.', S2]
  ];
  var usage = US.map(function (q, i) {
    return { id: 'u' + q[0] + '-' + i, unit: q[0], source: BOOK, section: q[6], type: q[1], sentence: q[2], options: q[3], why: q[4], more: q[5] };
  });

  /* ---------- 商务术语：[单元, 术语, 中文, 辨析提示] ---------- */
  var T = [
    [1, 'branding', '品牌创建', 'create a distinct name and image'],
    [1, 'creative', '创意内容（名词）', 'advertising assets, not just an adjective'],
    [1, 'branded content', '品牌化内容', 'content produced or funded by an advertiser'],
    [1, 'oligopoly', '寡头卖方垄断', 'a market controlled by a few sellers'],
    [1, 'brand equity', '品牌价值', 'extra value associated with a recognizable brand'],
    [1, 'market share', '市场份额', 'sales relative to the total market'],
    [1, 'customer service', '客户服务', 'support and treatment of customers'],
    [1, 'packaging', '包装材料；外包装', 'materials that wrap or protect goods'],
    [2, 'networking', '建立人际关系网', 'professional networking'],
    [2, 'feed', '信息流', 'a stream of updated content'],
    [2, 'algorithm', '算法', 'rules used to select content'],
    [2, 'mass collaboration', '大规模协作', 'many people contributing to a shared task'],
    [2, 'e-commerce', '电子商务', 'buying and selling online'],
    [2, 'brand awareness', '品牌知名度', 'recognition of a brand'],
    [2, 'lead generator', '潜在客户开发工具', 'a source of potential customer contacts'],
    [2, 'ad load', '广告负载量', 'amount of advertising shown'],
    [2, 'Enterprise 2.0', '企业2.0', 'social software used within companies'],
    [2, 'traffic', '流量', 'visits or data passing through a network'],
    [2, 'supplier', '供应商', 'a provider of goods or services'],
    [2, 'coordination', '协调；协作', 'organizing joint activities'],
    [2, 'productivity', '生产率', 'output relative to inputs'],
    [3, 'blockchain', '区块链', 'distributed records of transactions'],
    [3, 'data analysis', '数据分析', 'examination of data for patterns'],
    [3, 'cybersecurity', '网络安全', 'protection of digital systems'],
    [3, 'algorithmic recommendation', '算法推荐', 'suggestions based on computational rules'],
    [3, 'calculation', '计算', 'working out numerical results'],
    [3, 'focus group', '焦点小组', 'a small group discussing consumer views'],
    [3, 'aggregated data', '汇总数据', 'combined observations from multiple people'],
    [3, 'outlier', '异常值；离群者', 'an observation unlike the rest'],
    [3, 'pain point', '痛点', 'a problem customers want solved'],
    [3, 'offering', '产品或服务', 'something offered for sale'],
    [3, 'niche', '市场定位；细分商机', 'a specialized market opportunity'],
    [6, 'log-in credential', '登录凭证', 'information used to access an account'],
    [6, 'insurance', '保险', 'financial protection against specified risks'],
    [6, 'financial inclusion', '普惠金融', 'accessible, affordable financial services'],
    [6, 'cloud computing', '云计算', 'on-demand computing services over a network'],
    [6, 'analytics', '数据分析', 'systematic computational examination of data'],
    [6, 'capital-intensive', '资本密集型的', 'requiring substantial capital investment'],
    [7, 'job-hopping', '跳槽', 'moving from one job to another'],
    [7, 'bargaining power', '议价能力', 'influence in negotiations'],
    [7, 'retention bonus', '留任奖金', 'a payment for staying an agreed period'],
    [7, 'counter-offer', '还价；回应性报价', 'an offer made in response to another'],
    [7, 'whistleblowing', '举报；揭发', 'reporting organizational wrongdoing'],
    [7, 'respondent', '受访者', 'a person answering survey questions'],
    [7, 'gatekeeper', '把关者；把关系统', 'controls access to the next stage'],
    [7, 'streamline', '使流程更高效', 'simplify a process to save time or money'],
    [7, 'outreach', '主动联系', 'efforts to contact potential candidates'],
    [7, 'personnel', '人员；人事部门', 'staff or a department managing employment']
  ];
  var terms = {};
  T.forEach(function (t) {
    terms[t[1]] = { id: 't' + t[0] + '-' + t[1], unit: t[0], source: BOOK, section: '商务术语', term: t[1], zh: t[2], hint: t[3] };
  });

  /* 容易混淆的术语对（两边都只显示合订本原有的中文与辨析提示） */
  var CONFUSE = [
    ['brand equity', 'brand awareness'], ['market share', 'oligopoly'], ['branding', 'branded content'],
    ['ad load', 'traffic'], ['feed', 'algorithm'], ['mass collaboration', 'coordination'],
    ['algorithmic recommendation', 'algorithm'], ['data analysis', 'analytics'],
    ['pain point', 'niche'], ['offering', 'niche'], ['outlier', 'aggregated data'],
    ['counter-offer', 'retention bonus'], ['bargaining power', 'counter-offer'],
    ['supplier', 'lead generator'], ['cybersecurity', 'log-in credential']
  ];

  /* ---------- 情境题：[术语, 情境句, [干扰项×3]] ---------- */
  var TQ = [
    ['branding', 'A start-up chooses a name, a logo and a style so that people see it as distinct. This work is called ______.', ['packaging', 'customer service', 'market share']],
    ['creative', 'The designer sends the new banner images and video to the media team: “Here is the ______ for next week.”', ['market share', 'oligopoly', 'traffic']],
    ['branded content', 'A sportswear company pays for a short documentary about amateur runners and publishes it as its own story. This is ______.', ['packaging', 'customer service', 'aggregated data']],
    ['oligopoly', 'Only three sellers control almost the entire industry. Economists call this market an ______.', ['offering', 'outlier', 'algorithm']],
    ['brand equity', 'Shoppers will pay more for a jacket simply because it carries a well-known name. This extra value is ______.', ['market share', 'ad load', 'productivity']],
    ['market share', 'A company sold 20% of all units in its category. It has a 20% ______.', ['brand equity', 'ad load', 'traffic']],
    ['customer service', 'A retailer now answers every complaint within one day. It has improved its ______.', ['packaging', 'branding', 'outreach']],
    ['packaging', 'The manufacturer replaced plastic ______ with recyclable paper boxes.', ['branding', 'offering', 'feed']],

    ['networking', 'At an industry event, a graduate exchanges contacts and builds professional relationships. She is ______.', ['job-hopping', 'whistleblowing', 'packaging']],
    ['feed', 'A user opens the app and sees a continuously updated stream of posts, known as the ______.', ['algorithm', 'traffic', 'ad load']],
    ['algorithm', 'The ______ ranks clips according to predicted viewer interest.', ['feed', 'supplier', 'focus group']],
    ['mass collaboration', 'Volunteers in many countries jointly built a free database. This is an example of ______.', ['job-hopping', 'oligopoly', 'customer service']],
    ['e-commerce', 'The family shop now takes orders and payments through its website. It has moved into ______.', ['cybersecurity', 'outreach', 'networking']],
    ['brand awareness', 'A survey shows that far more people now recognize the brand’s logo. The campaign has raised ______.', ['bargaining power', 'productivity', 'ad load']],
    ['lead generator', 'An online sign-up form collects the contacts of people who may buy later. The form works as a ______.', ['gatekeeper', 'supplier', 'respondent']],
    ['ad load', 'The platform cut the number of ads from six per session to three. It reduced its ______.', ['traffic', 'market share', 'feed']],
    ['Enterprise 2.0', 'A firm introduces social software so that colleagues can share knowledge internally. This is an example of ______.', ['e-commerce', 'lead generator', 'cybersecurity']],
    ['traffic', 'The website received far more visits after the launch. Its ______ rose sharply.', ['ad load', 'productivity', 'insurance']],
    ['supplier', 'The firm’s ______ provides the servers it needs to operate.', ['respondent', 'gatekeeper', 'algorithm']],
    ['coordination', 'A live launch succeeds only if the studio team and the app team organize their work together. It needs close ______.', ['calculation', 'outreach', 'traffic']],
    ['productivity', 'With new templates, the same editing team produces twice as many videos. Its ______ has risen.', ['traffic', 'bargaining power', 'brand awareness']],

    ['blockchain', 'Transaction records are stored across many computers rather than in one place. The system uses ______.', ['focus group', 'ad load', 'calculation']],
    ['data analysis', 'The team examines last year’s sales figures to find patterns. This task is ______.', ['cybersecurity', 'networking', 'packaging']],
    ['cybersecurity', 'The bank hires specialists to protect its digital systems from attacks. They work in ______.', ['blockchain', 'data analysis', 'customer service']],
    ['algorithmic recommendation', 'After you watch one cooking video, computational rules suggest three more. This is ______.', ['focus group', 'mass collaboration', 'outreach']],
    ['calculation', 'A small error in the ______ of the numbers changed the final price.', ['algorithm', 'offering', 'niche']],
    ['focus group', 'The company invited eight users to a ______ to discuss the new prototype.', ['outlier', 'feed', 'niche']],
    ['aggregated data', 'The report used ______, so no individual customer’s record was displayed.', ['log-in credential', 'outlier', 'feed']],
    ['outlier', 'One store’s sales were far higher than all the others. The analyst treated it as an ______.', ['offering', 'oligopoly', 'algorithm']],
    ['pain point', 'Long waiting times were the main customer ______ that the app aimed to solve.', ['niche', 'offering', 'outlier']],
    ['offering', 'The new subscription service is the company’s latest ______.', ['pain point', 'outlier', 'respondent']],
    ['niche', 'A small brand found a ______ by repairing equipment for independent coffee shops.', ['pain point', 'outlier', 'traffic']],

    ['log-in credential', 'A password is one type of ______ used to enter an online account.', ['insurance', 'aggregated data', 'blockchain']],
    ['log-in credential', 'An email asks you to type your user name and password on an unknown page. Never give away your ______ there.', ['retention bonus', 'offering', 'insurance']],
    ['insurance', 'The firm bought ______ against losses caused by delivery risks.', ['analytics', 'retention bonus', 'cloud computing']],
    ['insurance', 'A small shop pays a yearly fee so that fire damage will be financially covered. It has bought ______.', ['packaging', 'cybersecurity', 'financial inclusion']],
    ['financial inclusion', 'A programme makes basic banking affordable to low-income users. It promotes ______.', ['capital-intensive', 'market share', 'cloud computing']],
    ['financial inclusion', 'Villagers without a bank branch can now use cheap mobile accounts. This is a step towards ______.', ['bargaining power', 'brand equity', 'log-in credential']],
    ['cloud computing', 'The start-up rents processing power over the internet as needed, through ______.', ['insurance', 'blockchain', 'networking']],
    ['cloud computing', 'Instead of buying its own servers, a firm uses on-demand services over a network. It relies on ______.', ['cybersecurity', 'packaging', 'e-commerce']],
    ['analytics', 'The platform uses software to examine payment data systematically and spot unusual behaviour. This is ______.', ['insurance', 'focus group', 'packaging']],
    ['analytics', 'The marketing manager opens the ______ dashboard to study customer data by computer.', ['insurance', 'retention bonus', 'packaging']],
    ['capital-intensive', 'Building a semiconductor factory is ______ because it requires very large investments.', ['financial inclusion', 'aggregated data', 'job-hopping']],
    ['capital-intensive', 'Railways need huge spending on track and trains before earning money, so the industry is ______.', ['outreach', 'productivity', 'insurance']],

    ['job-hopping', 'He has worked for four different companies in three years. This pattern is called ______.', ['whistleblowing', 'networking', 'outreach']],
    ['bargaining power', 'She has a rare skill and two other offers, so she has strong ______ in salary talks.', ['brand equity', 'market share', 'productivity']],
    ['retention bonus', 'The company paid a ______ to employees who agreed to stay for another year.', ['counter-offer', 'insurance', 'offering']],
    ['counter-offer', 'After she received an external job offer, her current employer responded with a ______.', ['retention bonus', 'pain point', 'outreach']],
    ['whistleblowing', 'An employee reports serious misconduct in the company through an official channel. This is ______.', ['job-hopping', 'networking', 'outreach']],
    ['respondent', 'Each ______ answered ten questions about workplace satisfaction.', ['gatekeeper', 'supplier', 'personnel']],
    ['gatekeeper', 'A screening system decides which applications reach the hiring manager. It acts as a ______.', ['respondent', 'supplier', 'lead generator']],
    ['streamline', 'The new software will ______ hiring by removing duplicate paperwork.', ['outreach', 'calculation', 'personnel']],
    ['outreach', 'The firm visits campuses to contact potential candidates. This ______ helps it meet students early.', ['whistleblowing', 'job-hopping', 'counter-offer']],
    ['personnel', 'Questions about contracts and leave should go to the ______ department.', ['respondent', 'outreach', 'gatekeeper']]
  ];
  var termQs = TQ.map(function (q, i) {
    var t = terms[q[0]];
    return { id: 'b' + t.unit + '-' + i, unit: t.unit, source: BOOK, section: '商务术语', term: q[0], sentence: q[1], distractors: q[2] };
  });

  window.REVIEW_DATA = { vocab: vocab, wordForms: wordForms, usage: usage, terms: terms, termQs: termQs, confuse: CONFUSE };
})();
