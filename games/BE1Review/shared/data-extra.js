/* 扩充题库：一词多义义项表、辨析题、词族变形补充题。需在 data.js 之后加载。
   新题使用固定 id；原有题目的 id 不变，学生的错题本和进度不受影响。 */
(function () {
  /* ---------- 多词性与多义项：键为“单元|核心词”；义项为 [词性, 中文, 标记, 例句]
     标记 t = 课文义，x = 拓展义（超出课文范围），u4 = Unit 4 课文义 ---------- */
  var SENSES = {
    '1|herald': { head: 'herald', list: [
      ['v.', '预示；预告', 't', 'The new app heralds a change in how brands talk to people.'],
      ['n.', '预兆；先兆', 'x', 'The first warm day is a herald of spring.'],
      ['v.', '称赞；宣扬（be heralded as）', 'x', 'The design was heralded as a breakthrough.']
    ] },
    '1|leapfrog': { head: 'leapfrog', list: [
      ['v.', '越级提升；超越', 't', 'Social media allowed small brands to leapfrog traditional media.'],
      ['n.', '跳背游戏', 'x', 'The children played leapfrog in the park.']
    ] },
    '1|hub': { head: 'hub', list: [
      ['n.', '活动中心', 't', 'The district is a hub of cultural activity.'],
      ['n.', '交通枢纽', 'x', 'The city is an important rail hub.'],
      ['n.', '轮毂', 'x', 'The hub of the front wheel was damaged.'],
      ['n.', '集线器（网络设备）', 'x', 'Plug both cables into the hub.']
    ] },
    '1|arena': { head: 'arena', list: [
      ['n.', '活动领域', 't', 'Brands now compete in the cultural arena.'],
      ['n.', '体育馆；竞技场', 'x', 'The concert was held in an indoor arena.']
    ] },
    '1|bind': { head: 'bind', list: [
      ['v.', '使结合', 't', 'Shared interests bind the community together.'],
      ['v.', '捆绑', 'x', 'Bind the old files with string.'],
      ['v.', '约束；使承担义务', 'x', 'The rule binds all members.'],
      ['n.', '困境（in a bind）', 'x', 'We are in a bind because the supplier is late.']
    ] },
    '1|coordinate': { head: 'coordinate', list: [
      ['v.', '协调', 't', 'One manager coordinates the whole campaign.'],
      ['n.', '坐标', 'x', 'Send me the coordinates of the site.'],
      ['v.', '（服装、色彩）搭配协调', 'x', 'The curtains coordinate with the carpet.']
    ] },
    '1|critique': { head: 'critique', list: [
      ['n.', '评论；批评', 't', 'The film offers a critique of beauty standards.'],
      ['v.', '评析；评论', 'x', 'Each student critiques a classmate’s proposal.']
    ] },
    '1|mundane': { head: 'mundane', list: [
      ['adj.', '平凡的；单调的', 't', 'Even a mundane product can tell a story.'],
      ['adj.', '世俗的', 'x', 'He turned from mundane affairs to religion.']
    ] },
    '1|tap into': { head: 'tap', list: [
      ['phr.', '利用；挖掘（tap into）', 't', 'The brand taps into a new subculture.'],
      ['v.', '轻触；轻点', 'x', 'Tap the screen to continue.'],
      ['n.', '水龙头', 'x', 'Turn off the tap after washing your hands.'],
      ['v.', '窃听', 'x', 'It is illegal to tap someone’s phone.']
    ] },
    '1|pitch in': { head: 'pitch', list: [
      ['phr.', '参与；出力（pitch in）', 't', 'Fans pitched in with ideas.'],
      ['v.', '推销；游说', 'x', 'He pitched the product to several retailers.'],
      ['n.', '推销说辞（sales pitch）', 'u4', 'The video sounded like a sales pitch.'],
      ['n.', '音高', 'x', 'Her voice rose in pitch.'],
      ['n.', '球场', 'x', 'The players walked onto the pitch.']
    ] },
    '1|call the shots': { head: 'shot', list: [
      ['phr.', '发号施令；掌控（call the shots）', 't', 'Today the platforms call the shots.'],
      ['n.', '尝试', 'x', 'It is worth a shot.'],
      ['n.', '照片；镜头', 'x', 'This is a great shot of the new store.'],
      ['n.', '注射；打针', 'x', 'I had a flu shot yesterday.']
    ] },
    '1|grease the wheels': { head: 'grease', list: [
      ['phr.', '使顺利进行（grease the wheels）', 't', 'Early talks greased the wheels for change.'],
      ['n.', '油脂', 'x', 'The pan was covered in grease.'],
      ['v.', '给……上油', 'x', 'Grease the chain before you ride.']
    ] },
    '1|touching': { head: 'touching / touch', list: [
      ['adj.', '感人的（touching）', 't', 'The advertisement told a touching story.'],
      ['v.', '触摸', 'x', 'Please do not touch the display.'],
      ['n.', '联系（keep in touch）', 'x', 'Let us keep in touch.'],
      ['n.', '少许（a touch of）', 'x', 'The design needs a touch of colour.']
    ] },

    '2|incumbent': { head: 'incumbent', list: [
      ['adj.', '已占据市场地位的', 't', 'Incumbent apps copied the new feature.'],
      ['n.', '现有企业；现任者', 'x', 'The new airline challenged the incumbent.'],
      ['adj.', '义不容辞的（incumbent on）', 'x', 'It is incumbent on us to tell the truth.']
    ] },
    '2|handful': { head: 'handful', list: [
      ['n.', '少量', 't', 'Only a handful of apps are widely used.'],
      ['n.', '一把（的量）', 'x', 'He took a handful of nuts.'],
      ['n.', '难应付的人', 'x', 'That new client is a bit of a handful.']
    ] },
    '2|crush': { head: 'crush', list: [
      ['v.', '彻底击败', 't', 'The giant tried to crush the competition.'],
      ['v.', '压碎；压扁', 'x', 'Crush the boxes before recycling them.'],
      ['n.', '迷恋', 'x', 'She had a crush on a classmate.'],
      ['n.', '拥挤的人群', 'x', 'We lost each other in the crush at the gate.']
    ] },
    '2|prompt': { head: 'prompt', list: [
      ['v.', '促使', 't', 'The loss prompted the firm to act.'],
      ['adj.', '迅速的；及时的', 'x', 'We expect prompt payment.'],
      ['n.', '提示；提示语', 'x', 'Follow the prompts on the screen.'],
      ['adv.', '准时地', 'x', 'The meeting starts at nine o’clock prompt.']
    ] },
    '2|bolt': { head: 'bolt', list: [
      ['v.', '固定；附加', 't', 'The app bolted a video feature onto its feed.'],
      ['n.', '螺栓', 'x', 'Tighten every bolt on the frame.'],
      ['v.', '突然逃跑', 'x', 'The horse bolted at the loud noise.'],
      ['n.', '（一道）闪电', 'x', 'A bolt of lightning hit the tree.']
    ] },
    '2|snag': { head: 'snag', list: [
      ['n.', '障碍；隐患', 't', 'The cheap plan comes with a snag.'],
      ['v.', '抢先弄到', 'x', 'I snagged a seat near the front.'],
      ['v.', '钩破', 'x', 'I snagged my sweater on a nail.']
    ] },
    '2|scroll': { head: 'scroll', list: [
      ['v.', '滚动浏览', 't', 'Users scroll through an endless feed.'],
      ['n.', '卷轴', 'x', 'The museum displays an ancient scroll.']
    ] },
    '2|hamper': { head: 'hamper', list: [
      ['v.', '阻碍', 't', 'Privacy rules may hamper targeting.'],
      ['n.', '礼品篮', 'x', 'We sent the client a gift hamper.']
    ] },
    '2|swipe': { head: 'swipe', list: [
      ['v.', '滑动', 't', 'Swipe to the next video.'],
      ['v.', '刷（卡）', 'x', 'Swipe your staff card to open the door.'],
      ['v.', '顺手偷走', 'x', 'Someone swiped my umbrella.'],
      ['n.', '抨击（take a swipe at）', 'x', 'The advert took a swipe at its rival.']
    ] },
    '2|tricky': { head: 'tricky', list: [
      ['adj.', '棘手的', 't', 'Targeting young users is tricky.'],
      ['adj.', '狡猾的', 'x', 'He is a tricky negotiator.']
    ] },
    '2|wean ... off': { head: 'wean', list: [
      ['phr.', '使逐步戒除（wean ... off）', 't', 'The firm is weaning staff off paper forms.'],
      ['v.', '使断奶', 'x', 'The baby was weaned at eight months.']
    ] },
    '2|across the board': { head: 'board', list: [
      ['phr.', '全面地（across the board）', 't', 'Costs rose across the board.'],
      ['n.', '董事会', 'x', 'The board approved the budget.'],
      ['v.', '登（机、车、船）', 'x', 'Passengers may board now.'],
      ['n.', '木板；板', 'x', 'Write the date on the board.']
    ] },

    '3|navigate': { head: 'navigate', list: [
      ['v.', '找到方向；应对', 't', 'Firms must navigate a changing world.'],
      ['v.', '驾驶；航行', 'x', 'Sailors once navigated by the stars.'],
      ['v.', '浏览（网站）', 'x', 'The website is easy to navigate.']
    ] },
    '3|orientation': { head: 'orientation', list: [
      ['n.', '方向；定位', 't', 'The tool gives us orientation in a complex world.'],
      ['n.', '入职培训；迎新', 'x', 'New staff attend orientation on Monday.'],
      ['n.', '倾向；取向', 'x', 'The group has no political orientation.']
    ] },
    '3|amplify': { head: 'amplify', list: [
      ['v.', '增强；放大', 't', 'Good tools amplify human abilities.'],
      ['v.', '详述（amplify on）', 'x', 'Could you amplify on your second point?']
    ] },
    '3|humanity': { head: 'humanity', list: [
      ['n.', '人类', 't', 'AI raises questions about the future of humanity.'],
      ['n.', '仁慈；人道', 'x', 'The nurse was praised for her humanity.'],
      ['n.', '人文学科（the humanities）', 'x', 'She studied the humanities at university.']
    ] },
    '3|potential': { head: 'potential', list: [
      ['n.', '潜力', 't', 'The design has great potential.'],
      ['adj.', '潜在的', 'x', 'We should assess the potential risks.']
    ] },
    '3|usher in': { head: 'usher', list: [
      ['phr.', '开启（usher in）', 't', 'The invention ushered in a new era.'],
      ['n.', '引座员', 'x', 'The usher checked our tickets.'],
      ['v.', '引领（某人）', 'x', 'A secretary ushered us into the office.']
    ] },
    '3|crown': { head: 'crown', list: [
      ['v.', '为……加顶；使圆满', 't', 'A huge dome crowns the cathedral.'],
      ['n.', '王冠', 'x', 'The crown is kept in a glass case.'],
      ['v.', '为……加冕', 'x', 'He was crowned king at a young age.'],
      ['n.', '顶部', 'x', 'They reached the crown of the hill.']
    ] },
    '3|attribute': { head: 'attribute', list: [
      ['v.', '把……归因于', 't', 'She attributes her success to hard work.'],
      ['n.', '属性；特征', 'u4', 'Price is only one product attribute.']
    ] },
    '3|reinforcement': { head: 'reinforcement', list: [
      ['n.', '加固（物）；加强', 't', 'The dome needed wood reinforcement.'],
      ['n.', '援军；增援', 'x', 'The team called for reinforcements.']
    ] },
    '3|assemble': { head: 'assemble', list: [
      ['v.', '组装', 't', 'Workers assemble the machines by hand.'],
      ['v.', '聚集；集合', 't', 'The manager assembled a team of experts.']
    ] },
    '3|credit': { head: 'credit', list: [
      ['v.', '把……归功于', 't', 'People credit him with the invention.'],
      ['n.', '信贷；赊账', 'x', 'Many shoppers buy on credit.'],
      ['n.', '学分', 'x', 'You need 20 credits to finish the year.'],
      ['n.', '功劳；赞扬', 'x', 'She deserves credit for the idea.']
    ] },
    '3|realm': { head: 'realm', list: [
      ['n.', '领域', 't', 'AI is entering the mental realm.'],
      ['n.', '王国', 'x', 'The law applied across the whole realm.']
    ] },
    '3|contemplate': { head: 'contemplate', list: [
      ['v.', '深思；考虑', 't', 'We must contemplate the long-term effects.'],
      ['v.', '凝视', 'x', 'He stood contemplating the painting.']
    ] },
    '3|on the horizon': { head: 'horizon', list: [
      ['phr.', '即将发生（on the horizon）', 't', 'Big changes are on the horizon.'],
      ['n.', '地平线', 'x', 'The sun sank below the horizon.'],
      ['n.', '眼界；见识（horizons）', 'x', 'Reading widens your horizons.']
    ] },
    '3|to the benefit of': { head: 'benefit', list: [
      ['phr.', '对……有益（to the benefit of）', 't', 'The change was to the benefit of users.'],
      ['n.', '福利；津贴', 'x', 'The benefits include paid leave.'],
      ['v.', '受益', 'x', 'Small firms will benefit from the policy.']
    ] },

    '6|toil': { head: 'toil', list: [
      ['v.', '辛苦工作', 't', 'Engineers toil behind the scenes.'],
      ['n.', '苦工；劳累', 'x', 'Years of toil finally paid off.']
    ] },
    '6|identity': { head: 'identity', list: [
      ['n.', '身份', 't', 'You must prove your identity.'],
      ['n.', '特性；个性', 'x', 'The brand has a strong visual identity.']
    ] },
    '6|critical': { head: 'critical', list: [
      ['adj.', '关键的', 't', 'Verification is critical to commerce.'],
      ['adj.', '批评的', 'x', 'The report is critical of the bank.'],
      ['adj.', '危急的', 'x', 'The situation at the hospital is critical.'],
      ['adj.', '批判性的', 'x', 'The course trains critical thinking.']
    ] },
    '6|dynamic': { head: 'dynamic', list: [
      ['adj.', '有活力的', 't', 'A dynamic economy creates new jobs.'],
      ['n.', '相互关系；格局', 'x', 'The new manager changed the team dynamic.'],
      ['adj.', '动态的', 'x', 'The page shows dynamic prices that change hourly.']
    ] },
    '6|inclusive': { head: 'inclusive', list: [
      ['adj.', '包容的', 't', 'An inclusive service reaches more people.'],
      ['adj.', '费用全包的', 'x', 'The fare is inclusive of all taxes.']
    ] },
    '6|valid': { head: 'valid', list: [
      ['adj.', '有根据的', 't', 'That is a valid concern.'],
      ['adj.', '（期限内）有效的', 't', 'The code is valid for five minutes.']
    ] },
    '6|lean into': { head: 'lean', list: [
      ['phr.', '积极投入（lean into）', 't', 'The city is leaning into digital services.'],
      ['adj.', '精简的', 'x', 'A lean team can decide quickly.'],
      ['v.', '倾斜；倚靠', 'x', 'He leaned against the wall.'],
      ['adj.', '瘦的', 'x', 'The runner is tall and lean.']
    ] },
    '6|advanced': { head: 'advanced / advance', list: [
      ['adj.', '先进的', 't', 'The country has an advanced ID system.'],
      ['adj.', '高级的（课程等）', 'x', 'She joined an advanced English class.'],
      ['v.', '推进；前进（advance）', 'x', 'Research has advanced quickly.'],
      ['n.', '预先（in advance）', 'x', 'Please pay in advance.']
    ] },
    '6|issue': { head: 'issue', list: [
      ['v.', '发布；发放', 't', 'The government issues identity cards.'],
      ['n.', '问题；议题', 'x', 'Security is a serious issue.'],
      ['n.', '（期刊的）一期', 'x', 'I read it in the May issue.'],
      ['n.', '发行', 'x', 'The bank announced a new share issue.']
    ] },
    '6|hack': { head: 'hack', list: [
      ['v.', '非法侵入（计算机系统）', 't', 'Someone tried to hack the database.'],
      ['n.', '妙招', 'x', 'This travel hack saves money.'],
      ['v.', '砍；劈', 'x', 'They hacked a path through the bushes.']
    ] },
    '6|enable': { head: 'enable', list: [
      ['v.', '使能够', 't', 'The card enables people to open accounts.'],
      ['v.', '启用（功能）', 'x', 'Enable notifications in the settings.']
    ] },
    '6|merchant': { head: 'merchant', list: [
      ['n.', '商人', 't', 'Online merchants need to know their buyers.'],
      ['adj.', '商业的（merchant bank）', 'x', 'He works for a merchant bank.']
    ] },
    '6|promising': { head: 'promising / promise', list: [
      ['adj.', '有前景的', 't', 'This is a promising initiative.'],
      ['n.', '前途；潜力', 'x', 'The new recruit shows promise.'],
      ['n.', '承诺', 'x', 'The company kept its promise.'],
      ['v.', '许诺', 'x', 'They promise to protect our data.']
    ] },

    '7|glimpse': { head: 'glimpse', list: [
      ['n.', '一瞥；初步感受', 't', 'The visit gave us a glimpse of office life.'],
      ['v.', '瞥见', 'x', 'I glimpsed her in the lobby.']
    ] },
    '7|forge': { head: 'forge', list: [
      ['v.', '缔造', 't', 'The two teams forged a close relationship.'],
      ['v.', '伪造', 'x', 'It is a crime to forge a signature.'],
      ['v.', '锻造', 'x', 'The smith forged a sword.'],
      ['v.', '稳步前进（forge ahead）', 'x', 'The company is forging ahead with its plan.']
    ] },
    '7|virtue': { head: 'virtue', list: [
      ['n.', '美德', 't', 'Loyalty is often treated as a virtue.'],
      ['n.', '优点', 'x', 'The great virtue of this plan is its low cost.'],
      ['phr.', '由于（by virtue of）', 'x', 'He got the role by virtue of his experience.']
    ] },
    '7|complex': { head: 'complex', list: [
      ['adj.', '复杂的', 't', 'Work relationships are complex.'],
      ['n.', '综合建筑群', 'x', 'The sports complex has two pools.'],
      ['n.', '情结', 'x', 'He has an inferiority complex.']
    ] },
    '7|impose': { head: 'impose', list: [
      ['v.', '施加；使承受', 't', 'The change imposes costs on workers.'],
      ['v.', '打扰；麻烦（impose on）', 'x', 'I do not want to impose on your time.']
    ] },
    '7|bump': { head: 'bump', list: [
      ['n.', '增长', 't', 'Job-hoppers often get a wage bump.'],
      ['v.', '撞', 'x', 'Be careful not to bump your head.'],
      ['v.', '偶遇（bump into）', 'x', 'I bumped into my old boss.'],
      ['n.', '肿块；颠簸', 'x', 'The car hit a bump in the road.']
    ] },
    '7|dump': { head: 'dump', list: [
      ['v.', '推卸；丢下', 't', 'Do not dump your work on a colleague.'],
      ['v.', '倾倒', 'x', 'The factory dumped waste into the river.'],
      ['v.', '倾销', 'x', 'They dumped goods abroad below cost.'],
      ['n.', '垃圾场', 'x', 'The old sofa went to the dump.']
    ] },
    '7|admission': { head: 'admission', list: [
      ['n.', '承认', 't', 'His silence was an admission of guilt.'],
      ['n.', '录取；准入', 'x', 'Admission to the programme is competitive.'],
      ['n.', '入场；入场费', 'x', 'Admission is ten dollars.']
    ] },
    '7|nudge': { head: 'nudge', list: [
      ['n.', '轻推；推动', 't', 'A small raise was the nudge she needed to stay.'],
      ['v.', '轻推；鼓励', 't', 'The bonus nudged him to stay.']
    ] },
    '7|prevail': { head: 'prevail', list: [
      ['v.', '盛行', 't', 'This attitude still prevails.'],
      ['v.', '占上风；战胜', 't', 'Common sense will prevail.'],
      ['v.', '说服（prevail on）', 'x', 'We prevailed on him to speak.']
    ] },
    '7|blend': { head: 'blend', list: [
      ['n.', '混合；结合', 't', 'The job needs a blend of skills.'],
      ['v.', '使混合', 'x', 'Blend the butter with the sugar.'],
      ['v.', '融入（blend in）', 'x', 'New staff soon blend in.']
    ] },
    '7|co-author': { head: 'co-author', list: [
      ['n.', '合著者', 't', 'He is a co-author of the study.'],
      ['v.', '合著', 'x', 'They co-authored a textbook.']
    ] },
    '7|committed': { head: 'committed / commit', list: [
      ['adj.', '投入的；坚定的', 't', 'She is a committed employee.'],
      ['v.', '犯（错、罪）（commit）', 'x', 'He committed a serious error.'],
      ['v.', '承诺（commit to）', 'x', 'We cannot commit to a date yet.']
    ] },
    '7|warrant': { head: 'warrant', list: [
      ['v.', '使有必要；值得', 't', 'The complaint warrants a closer look.'],
      ['n.', '搜查令；逮捕令', 'x', 'A judge issued a warrant.'],
      ['n.', '权证（金融）', 'x', 'Investors received warrants to buy shares.']
    ] },
    '7|chunk': { head: 'chunk', list: [
      ['n.', '相当大的量', 't', 'Rent takes a chunk of my salary.'],
      ['n.', '厚块', 'x', 'Cut the cheese into chunks.'],
      ['v.', '把（信息）分块', 'x', 'Chunk the lesson into short parts.']
    ] },
    '7|contingent': { head: 'contingent', list: [
      ['adj.', '取决于条件的', 't', 'The raise is contingent on performance.'],
      ['n.', '一批人；代表团', 'x', 'A contingent of engineers visited the plant.']
    ] }
  };

  /* ---------- 一词多义：[编号, 单元, 核心词, 正确义项序号, 句子（{}内为考查词）, 判断依据, 干扰项（义项序号或文字）] ---------- */
  var POLY = [
    ['101', 1, 'herald', 0, 'The arrival of short video {heralded} a new era of brand communication.', 'heralded 是谓语动词，后接 a new era，表示预示新时代的到来。', [1, 2, 'adj. 著名的']],
    ['102', 1, 'herald', 1, 'Falling newspaper sales were a {herald} of bigger changes in the industry.', '冠词 a 之后是名词，of 引出所预示的事。', [0, 2, 'adj. 预先的']],
    ['103', 1, 'hub', 1, 'Our flight was delayed at a major airline {hub} in Dubai.', '航班在此中转，指航空公司的交通枢纽。', [0, 2, 3]],
    ['104', 1, 'arena', 1, 'More than 18,000 fans filled the {arena} for the final game.', '容纳观众看比赛，指实际的场馆。', [0, 'v. 争论', 'adj. 热门的']],
    ['105', 1, 'bind', 2, 'The contract {binds} both companies to keep the data confidential.', 'bind sb. to do：合同约束双方承担义务。', [0, 1, 3]],
    ['106', 1, 'bind', 3, 'With two large orders due on the same day, the supplier is in a {bind}.', 'in a bind 表示处于两难的困境。', [0, 1, 2]],
    ['107', 1, 'coordinate', 1, 'Each store on the map is marked with a pair of {coordinates}.', 'a pair of 之后是名词复数，地图上的一对数值是坐标。', [0, 2, 'adj. 合作的']],
    ['108', 1, 'critique', 1, 'At the weekly meeting, the team {critiques} each draft advertisement.', '主语 the team 后是谓语动词，对象是广告草稿。', [0, 'n. 评论家', 'adj. 关键的']],
    ['109', 1, 'tap into', 1, '{Tap} the icon twice to open the shopping cart.', '祈使句，对象是屏幕图标。', [0, 2, 3]],
    ['110', 1, 'tap into', 0, 'The new campaign {taps into} young people’s concern about waste.', 'taps into 后接可利用的情绪或资源。', [1, 2, 3]],
    ['111', 1, 'pitch in', 1, 'She has only ten minutes to {pitch} her idea to the investors.', 'to 之后接动词原形，对象是 her idea，听者是投资人。', [0, 2, 3]],
    ['112', 1, 'call the shots', 1, 'We have never sold online before, but let’s give it a {shot}.', 'give it a shot 表示试一试。', [0, 2, 3]],

    ['201', 2, 'prompt', 1, 'Thank you for your {prompt} reply to our order.', '修饰名词 reply，用形容词。', [0, 2, 3]],
    ['202', 2, 'prompt', 0, 'A sharp fall in sales {prompted} the company to cut prices.', 'prompt sb. to do：促使某人做某事。', [1, 2, 3]],
    ['203', 2, 'prompt', 2, 'Type your question after the {prompt} appears on the screen.', '冠词 the 之后是名词，指屏幕上出现的提示。', [0, 1, 3]],
    ['204', 2, 'incumbent', 1, 'The start-up took many customers away from the {incumbent} within a year.', 'the 之后是名词，指原本占据市场的企业。', [0, 2, 'v. 任命']],
    ['205', 2, 'incumbent', 2, 'It is {incumbent} on managers to protect customer data.', 'It is incumbent on sb. to do：某人有责任做某事。', [0, 1, 'v. 任命']],
    ['206', 2, 'crush', 2, 'He has had a {crush} on that singer since high school.', 'have a crush on sb.：迷恋某人。', [0, 1, 3]],
    ['207', 2, 'bolt', 1, 'The machine stopped because a {bolt} had come loose.', '冠词 a 之后是名词，会松动的零件是螺栓。', [0, 2, 3]],
    ['208', 2, 'snag', 1, 'She managed to {snag} the last two tickets for the show.', 'managed to 后接动词，对象是最后两张票。', [0, 2, 'adj. 舒适的']],
    ['209', 2, 'hamper', 1, 'Each employee received a food {hamper} before the holiday.', '节前收到的 food hamper 是装食品的礼品篮。', [0, 'n. 障碍', 'adj. 丰盛的']],
    ['210', 2, 'swipe', 1, 'Please {swipe} your card at the entrance.', '对象是 card，在入口处刷卡。', [0, 2, 3]],
    ['211', 2, 'across the board', 1, 'The {board} will vote on the merger next Monday.', '能对并购投票的是董事会。', [0, 2, 3]],
    ['212', 2, 'handful', 2, 'Their three-year-old is a real {handful} when she is tired.', 'a real handful 形容某人很难照看。', [0, 1, 'adj. 灵巧的']],

    ['301', 3, 'potential', 1, 'The sales team made a list of {potential} buyers.', '修饰名词 buyers，用形容词。', [0, 'v. 吸引', 'adv. 可能地']],
    ['302', 3, 'potential', 0, 'The new battery has the {potential} to change the industry.', 'have the potential to do：有做某事的潜力。', [1, 'v. 吸引', 'adv. 可能地']],
    ['303', 3, 'credit', 2, 'This course is worth three {credits}.', '课程“值 3 个 credits”，指学分。', [0, 1, 3]],
    ['304', 3, 'credit', 1, 'The supplier agreed to sell us the goods on {credit}.', 'on credit 表示赊账。', [0, 2, 3]],
    ['305', 3, 'credit', 0, 'Many people {credit} the young engineer with the original idea.', 'credit sb. with sth.：认为某事是某人的功劳。', [1, 2, 3]],
    ['306', 3, 'crown', 1, 'The museum displays a gold {crown} once worn by a king.', '国王戴过的金质物品是王冠。', [0, 2, 3]],
    ['307', 3, 'assemble', 1, 'All staff were asked to {assemble} in the main hall at nine.', 'assemble 后没有宾语，主语是人，表示集合。', [0, 'v. 类似', 'n. 议会']],
    ['308', 3, 'humanity', 1, 'The manager treated the laid-off workers with great {humanity}.', 'treat sb. with humanity：以仁慈的态度对待某人。', [0, 2, 'n. 湿度']],
    ['309', 3, 'usher in', 1, 'An {usher} showed us to our seats just before the play began.', '冠词 an 之后是名词，带观众入座的人。', [0, 2, 'adj. 时髦的']],
    ['310', 3, 'on the horizon', 2, 'Working abroad for a year broadened her {horizons}.', 'broaden one’s horizons：开阔眼界。', [0, 1, 'adj. 横向的']],
    ['311', 3, 'to the benefit of', 1, 'The job offers health insurance and other {benefits}.', '与 health insurance 并列，是员工福利。', [0, 2, 'adj. 仁慈的']],
    ['312', 3, 'attribute', 1, 'Reliability is the {attribute} that customers value most.', 'the 之后是名词，Reliability 是一种特征。', [0, 'v. 贡献', 'adj. 归属的']],

    ['601', 6, 'issue', 1, 'Data privacy has become a major {issue} for online banks.', 'a major issue 指重要问题。', [0, 2, 3]],
    ['602', 6, 'issue', 2, 'The latest {issue} of the magazine focuses on financial technology.', '杂志最新的一“期”。', [0, 1, 3]],
    ['603', 6, 'issue', 0, 'The bank will {issue} new cards to all affected customers.', 'will 之后接动词原形，issue sth. to sb. 表示发放。', [1, 2, 3]],
    ['604', 6, 'critical', 1, 'Several users were highly {critical} of the new log-in system.', 'be critical of：批评。', [0, 2, 'n. 评论家']],
    ['605', 6, 'critical', 2, 'The patient remained in a {critical} condition overnight.', '形容病情，表示危急。', [0, 1, 3]],
    ['606', 6, 'critical', 0, 'Customer trust is {critical} to the success of mobile payments.', 'be critical to：对……至关重要。', [1, 2, 3]],
    ['607', 6, 'dynamic', 1, 'The arrival of two new rivals changed the {dynamic} of the market.', 'the 之后是名词，指各方相互作用的格局。', [0, 2, 'n. 炸药']],
    ['608', 6, 'inclusive', 1, 'The hotel charges an {inclusive} price, with breakfast and tax.', '价格里含早餐和税，表示费用全包。', [0, 'adj. 独家的', 'adj. 确定的']],
    ['609', 6, 'lean into', 1, 'After the cuts, the company became a {lean} and efficient business.', '与 efficient 并列形容企业，表示精简的。', [0, 2, 'adj. 倾斜的']],
    ['610', 6, 'hack', 1, 'Here is a simple {hack} for remembering strong passwords.', 'a simple hack for doing：做某事的小妙招。', [0, 2, 'n. 黑客']],
    ['611', 6, 'promising', 1, 'The young designer shows great {promise}.', 'show promise：显示出发展潜力。', [0, 2, 3]],
    ['612', 6, 'identity', 1, 'The new logo gives the brand a clear {identity}.', '标志让品牌有鲜明的个性特征。', [0, 'v. 识别', 'adj. 相同的']],

    ['701', 7, 'forge', 1, 'He was arrested for trying to {forge} his manager’s signature.', '对象是签名，且导致被捕，表示伪造。', [0, 2, 3]],
    ['702', 7, 'forge', 0, 'Mentors help new staff {forge} relationships across departments.', 'forge a relationship：建立关系。', [1, 2, 3]],
    ['703', 7, 'complex', 1, 'The company is moving to a new office {complex} near the airport.', 'office complex 指办公建筑群。', [0, 2, 'v. 使复杂化']],
    ['704', 7, 'admission', 2, '{Admission} to the job fair is free for students.', '“对学生免费”的是入场。', [0, 1, 'v. 允许']],
    ['705', 7, 'admission', 1, 'She applied for {admission} to a graduate programme.', 'apply for admission to：申请进入某项目。', [0, 2, 'v. 允许']],
    ['706', 7, 'dump', 2, 'The firm was accused of {dumping} cheap steel on foreign markets.', 'dump goods on a market：向市场低价倾销。', [0, 1, 3]],
    ['707', 7, 'warrant', 1, 'The police cannot search the office without a {warrant}.', '警方搜查需要搜查令。', [0, 2, 'v. 警告']],
    ['708', 7, 'contingent', 1, 'A large {contingent} of graduates attended the job fair.', 'a large contingent of：一大批（来自同一群体的人）。', [0, 'n. 大陆', 'adj. 持续的']],
    ['709', 7, 'committed', 1, 'Employees who {commit} fraud will be dismissed.', 'commit fraud：实施欺诈。', [0, 2, 'n. 委员会']],
    ['710', 7, 'virtue', 2, 'She joined the committee by {virtue} of her position.', 'by virtue of：由于。', [0, 1, 'adj. 虚拟的']],
    ['711', 7, 'impose', 1, 'I hate to {impose} on you, but could you cover my shift?', 'impose on sb.：打扰、麻烦某人。', [0, 'v. 模仿', 'v. 打动']],
    ['712', 7, 'bump', 2, 'I {bumped} into a former colleague at the airport.', 'bump into sb.：偶然遇见。', [0, 1, 3]]
  ];

  /* ---------- 易混词：[单元, 句子, [正确项, 干扰项×3], [对应解释×4], 拓展短句, 义项键（可省）] ---------- */
  var CONF = [
    [1, 'The magazine published a sharp ______ of the brand’s new advertisement.', ['critique', 'critic', 'critical', 'criticize'], ['critique n. 评论文章；评析。', 'critic n. 评论家，指人。', 'critical adj. 批评的；关键的。', 'criticize v. 批评。'], 'The critic wrote a detailed critique.', '1|critique'],
    [1, 'Her story about her late father was deeply ______.', ['touching', 'touched', 'touchy', 'touchable'], ['touching adj. 感人的，形容事物。', 'touched adj. 受感动的，形容人。', 'touchy adj. 易怒的；敏感的。', 'touchable adj. 可触摸的。'], 'We were touched by the touching story.', '1|touching'],
    [1, 'The singer rose to ______ after appearing in a viral commercial.', ['fame', 'famous', 'familiar', 'familiarity'], ['fame n. 名声；rise to fame 表示成名。', 'famous adj. 出名的，不能放在 rise to 后。', 'familiar adj. 熟悉的。', 'familiarity n. 熟悉程度。'], 'The product brought the company fame.'],
    [1, 'The two teams meet every Monday to ______ their schedules.', ['coordinate', 'cooperate', 'correspond', 'collaborate'], ['coordinate v. 协调，可直接接宾语。', 'cooperate v. 合作，不直接接 schedules。', 'correspond v. 相符；通信，这里不合。', 'collaborate v. 合作，需接 with / on。'], 'We coordinate our plans and collaborate on the launch.', '1|coordinate'],
    [1, 'Sales ______ changed last year: they rose by only 0.1%.', ['barely', 'bare', 'merely', 'broadly'], ['barely adv. 几乎不。', 'bare adj. 光秃的；仅有的。', 'merely adv. 仅仅，不表示“几乎没有变化”。', 'broadly adv. 大体上。'], 'The firm barely survived its first year.'],
    [1, 'The company has no ______ of leaving the Chinese market.', ['intention', 'intensity', 'intension', 'attention'], ['intention n. 打算；have no intention of doing。', 'intensity n. 强度；激烈程度。', 'intension n. 内涵（逻辑学术语）。', 'attention n. 注意。'], 'Our intention is to reduce the intensity of the price war.'],
    [1, '“Call the shots” is an ______: its meaning is not clear from the separate words.', ['idiom', 'ideology', 'ideal', 'identity'], ['idiom n. 习语。', 'ideology n. 意识形态；观念体系。', 'ideal n. 理想。', 'identity n. 身份。'], '“Grease the wheels” is another business idiom.'],
    [1, 'Rivals were quick to ______ the brand’s successful style.', ['imitate', 'initiate', 'intimate', 'irritate'], ['imitate v. 模仿。', 'initiate v. 发起。', 'intimate adj. 亲密的；v. 暗示。', 'irritate v. 激怒。'], 'They did not initiate the trend; they imitated it.'],

    [2, 'Poor network coverage can ______ the growth of mobile advertising.', ['hamper', 'hammer', 'pamper', 'hanger'], ['hamper v. 阻碍。', 'hammer v. 锤打；n. 锤子。', 'pamper v. 娇惯。', 'hanger n. 衣架。'], 'High costs hamper small firms.', '2|hamper'],
    [2, 'She got married last year, so her ______ status has changed.', ['marital', 'martial', 'material', 'marginal'], ['marital adj. 婚姻的。', 'martial adj. 军事的；武术的。', 'material adj. 物质的。', 'marginal adj. 边缘的；微小的。'], 'The form asks for your marital status.'],
    [2, 'After weeks of talks, the ______ was that both firms agreed to share data.', ['upshot', 'uptake', 'upkeep', 'output'], ['upshot n. 最终结果。', 'uptake n. 吸收；采用率。', 'upkeep n. 保养；维护费。', 'output n. 产量。'], 'The upshot is that we need a new plan.'],
    [2, 'The city wants to ______ commuters off private cars gradually.', ['wean', 'win', 'warn', 'weigh'], ['wean sb. off sth. 使某人逐步戒除。', 'win v. 赢得。', 'warn v. 警告，常与 about / against 搭配。', 'weigh v. 称重；权衡。'], 'Parents try to wean children off sugary drinks.', '2|wean ... off'],
    [2, 'The marketing plan is too ______; please cut it to two pages.', ['lengthy', 'long-term', 'longing', 'length'], ['lengthy adj. 冗长的。', 'long-term adj. 长期的，指时间跨度。', 'longing n. 渴望。', 'length n. 长度，too 后需要形容词。'], 'A lengthy report may not serve a long-term plan.'],
    [2, 'The app must find a way to ______ its free audience, turning attention into income.', ['monetize', 'monitor', 'monopolize', 'modernize'], ['monetize v. 使变现。', 'monitor v. 监测。', 'monopolize v. 垄断。', 'modernize v. 使现代化。'], 'Many sites monetize traffic through ads.'],
    [2, 'The new rules apply ______ the board, from interns to directors.', ['across', 'among', 'above', 'aboard'], ['across the board 全面地。', 'among prep. 在……之中，不构成此短语。', 'above board 意为光明正大，不合句意。', 'aboard adv. 在船（车、机）上。'], 'Budgets were cut across the board.', '2|across the board'],
    [2, 'A bigger rival with lower prices could ______ the small app.', ['crush', 'crash', 'clash', 'brush'], ['crush v. 彻底击败；压碎。', 'crash v. 撞毁；（系统）崩溃。', 'clash v. 冲突，不直接这样接宾语。', 'brush v. 刷；轻拂。'], 'The website may crash, but competition can crush a firm.', '2|crush'],

    [3, 'A clear map helps visitors ______ the huge exhibition hall.', ['navigate', 'nominate', 'narrate', 'neglect'], ['navigate v. 找到方向；穿行。', 'nominate v. 提名。', 'narrate v. 叙述。', 'neglect v. 忽视。'], 'Users can navigate the site easily.', '3|navigate'],
    [3, 'Loudspeakers ______ the sound so that everyone in the square can hear.', ['amplify', 'simplify', 'qualify', 'verify'], ['amplify v. 放大；增强。', 'simplify v. 简化。', 'qualify v. 使具备资格。', 'verify v. 核验。'], 'Social media can amplify a complaint.', '3|amplify'],
    [3, 'Better training ______ to higher productivity.', ['contributes', 'attributes', 'distributes', 'tributes'], ['contribute to 促成；有助于。', 'attribute A to B 是“把 A 归因于 B”，需要宾语。', 'distribute v. 分发。', 'tribute n. 致敬，不作动词。'], 'Many factors contribute to success.'],
    [3, 'Experts ______ the rise in sales to the new design.', ['attribute', 'contribute', 'distribute', 'tribute'], ['attribute A to B：把 A 归因于 B。', 'contribute 表示贡献、促成，不能表示“归因”。', 'distribute v. 分发。', 'tribute n. 致敬，不作动词。'], 'She attributes her success to her team.', '3|attribute'],
    [3, 'The inventors hope the technology will serve all of ______.', ['humanity', 'humility', 'humidity', 'humane'], ['humanity n. 人类。', 'humility n. 谦逊。', 'humidity n. 湿度。', 'humane adj. 仁慈的。'], 'The founder’s humility won respect.', '3|humanity'],
    [3, 'Too many choices on one screen increase the user’s ______ load.', ['cognitive', 'cooperative', 'conservative', 'cohesive'], ['cognitive load 认知负荷。', 'cooperative adj. 合作的。', 'conservative adj. 保守的。', 'cohesive adj. 有凝聚力的。'], 'The test measures cognitive ability.'],
    [3, 'Over the years, the firm has managed to ______ a large amount of customer data.', ['accumulate', 'accelerate', 'accommodate', 'accompany'], ['accumulate v. 积累。', 'accelerate v. 加速。', 'accommodate v. 容纳；适应。', 'accompany v. 陪同。'], 'Interest accumulates every year.'],
    [3, 'The new dome is designed to ______ the famous one in Florence.', ['resemble', 'assemble', 'reassemble', 'dissemble'], ['resemble v. 像；类似。', 'assemble v. 组装；聚集。', 'reassemble v. 重新组装。', 'dissemble v. 掩饰。'], 'We assembled a model that resembles the original.', '3|assemble'],

    [6, 'Please check whether your passport is still ______ before you book.', ['valid', 'valuable', 'value', 'vivid'], ['valid adj. 有效的。', 'valuable adj. 贵重的；有价值的。', 'value n. 价值。', 'vivid adj. 生动的。'], 'The ticket is valid for one month.', '6|valid'],
    [6, 'The new system will ______ customers to open accounts online.', ['enable', 'able', 'unable', 'ensure'], ['enable sb. to do 使某人能够做某事。', 'able adj. 能够的，不作动词。', 'unable adj. 不能的。', 'ensure v. 确保，不用 ensure sb. to do。'], 'The tool enables users to pay quickly.', '6|enable'],
    [6, 'Banks send a code to ______ that users are who they claim to be.', ['verify', 'vary', 'versify', 'testify'], ['verify v. 核实。', 'vary v. 变化。', 'versify v. 改写成诗。', 'testify v. 作证。'], 'Please verify your email address.'],
    [6, 'Some patients order their ______ through a verified online pharmacy.', ['medication', 'meditation', 'mediation', 'motivation'], ['medication n. 药物。', 'meditation n. 冥想。', 'mediation n. 调解。', 'motivation n. 动机。'], 'Take your medication after meals.'],
    [6, 'A truly ______ payment system serves people with and without smartphones.', ['inclusive', 'exclusive', 'conclusive', 'intensive'], ['inclusive adj. 包容的。', 'exclusive adj. 独有的；排他的。', 'conclusive adj. 决定性的。', 'intensive adj. 密集的。'], 'We want an inclusive workplace.', '6|inclusive'],
    [6, 'The company’s ______ on a single supplier is risky.', ['reliance', 'resilience', 'residence', 'resistance'], ['reliance on 对……的依赖。', 'resilience n. 韧性；恢复力。', 'residence n. 住所。', 'resistance n. 抵抗。'], 'Less reliance on one market builds resilience.'],
    [6, 'The museum shop sells T-shirts, mugs and other ______.', ['merchandise', 'merchants', 'commerce', 'mercy'], ['merchandise n. 商品（不可数）。', 'merchant n. 商人。', 'commerce n. 商业；贸易。', 'mercy n. 仁慈。'], 'The merchant displays the merchandise.'],
    [6, 'Tickets are cheaper if you buy them in ______.', ['advance', 'advanced', 'advantage', 'advancement'], ['in advance 提前。', 'advanced adj. 先进的；高级的。', 'advantage n. 优势。', 'advancement n. 进步；晋升。'], 'Please let us know in advance.', '6|advanced'],

    [7, 'The visit gave students a ______ of life inside a global company.', ['glimpse', 'glance', 'gleam', 'glitch'], ['a glimpse of 对……的初步了解。', 'glance 常用 glance at，指匆匆看一眼的动作。', 'gleam n. 微光。', 'glitch n. 小故障。'], 'She took a glance at the report.', '7|glimpse'],
    [7, 'The two firms have a ______ arrangement: each promotes the other.', ['reciprocal', 'receptive', 'recipe', 'receptionist'], ['reciprocal adj. 互惠的。', 'receptive adj. 乐于接受的。', 'recipe n. 食谱；秘诀。', 'receptionist n. 接待员。'], 'Trust is usually reciprocal.'],
    [7, 'Repeated complaints about safety ______ an investigation.', ['warrant', 'warranty', 'warn', 'wander'], ['warrant v. 使有必要。', 'warranty n. 保修（单）。', 'warn v. 警告。', 'wander v. 漫步。'], 'The product has a two-year warranty.', '7|warrant'],
    [7, 'The job offer is ______ on a successful background check.', ['contingent', 'continent', 'consistent', 'constant'], ['be contingent on 取决于。', 'continent n. 大陆。', 'consistent 常与 with 搭配，意为一致的。', 'constant adj. 持续的。'], 'Success is contingent on teamwork.', '7|contingent'],
    [7, 'Changing jobs for better pay is not ______.', ['immoral', 'immortal', 'immense', 'immune'], ['immoral adj. 不道德的。', 'immortal adj. 不朽的。', 'immense adj. 巨大的。', 'immune adj. 免疫的；不受影响的。'], 'It would be immoral to hide the risk.'],
    [7, 'She has been ______ to the same employer for twenty years.', ['committed', 'commuted', 'commented', 'committee'], ['be committed to 忠于；投入于。', 'commute v. 通勤。', 'comment v. 评论。', 'committee n. 委员会。'], 'He commutes two hours and is still committed.', '7|committed'],
    [7, 'The two airlines formed an ______ to share routes.', ['alliance', 'allegiance', 'allowance', 'allergy'], ['alliance n. 联盟。', 'allegiance n. 忠诚；拥护。', 'allowance n. 津贴。', 'allergy n. 过敏。'], 'Fans show allegiance to their team.'],
    [7, 'The company now holds ______ interviews for applicants abroad.', ['virtual', 'virtue', 'virtuous', 'visible'], ['virtual adj. 虚拟的；线上的。', 'virtue n. 美德。', 'virtuous adj. 品德高尚的。', 'visible adj. 看得见的。'], 'Patience is a virtue, even in a virtual meeting.']
  ];

  /* ---------- 词族变形补充：[单元, 提示词, 句子, 可接受答案, 理由, 词族链, [原词释义, 答案词释义, 句意], 易错点] ---------- */
  var WF = [
    [1, 'coordinate', 'The agency hired a ______ to manage the schedules of five teams.', ['coordinator', 'co-ordinator'], '冠词 a 之后用名词，指负责协调的人。', 'coordinate → coordination / coordinator', ['v. 协调', 'n. 协调员', '这家代理公司聘了一名协调员来管理五个团队的日程。']],
    [1, 'fame', 'The founder, who ______ refused to buy TV ads, built the brand through word of mouth.', ['famously'], '修饰动词 refused，用副词。', 'fame → famous → famously', ['n. 名声', 'adv. 众所周知地', '这位创始人以拒绝投放电视广告而出名，靠口碑打造了品牌。']],
    [1, 'intense', 'Competition is likely to ______ when the new platform arrives.', ['intensify'], 'likely to 之后用动词原形。', 'intense → intensity / intensify / intensely', ['adj. 激烈的', 'v. 加剧', '新平台进入后，竞争很可能加剧。']],
    [1, 'intense', 'Consumers reacted ______ to the change of the famous logo.', ['intensely'], '修饰动词 reacted，用副词。', 'intense → intensity / intensify / intensely', ['adj. 强烈的', 'adv. 强烈地', '消费者对这个知名标志的改动反应强烈。']],
    [1, 'bind', 'Once both sides sign, the agreement becomes legally ______.', ['binding'], 'become 之后用形容词，legally binding 指有法律约束力。', 'bind → bound → binding', ['v. 约束', 'adj. 有约束力的', '双方签字后，协议就具有法律约束力。']],
    [1, 'initiate', 'The company launched a green ______ to reduce plastic packaging.', ['initiative'], '冠词和形容词之后用名词，指一项行动计划。', 'initiate → initiation / initiative', ['v. 发起', 'n. 倡议；行动', '公司发起了一项减少塑料包装的环保行动。'], 'initiation 多指开始或入会，“一项倡议”用 initiative。'],
    [1, 'flourish', 'Online fan communities ______ after the platform added group chats last year.', ['flourished'], 'last year 说明用一般过去时。', 'flourish → flourished → flourishing', ['v. 蓬勃发展', 'v. 蓬勃发展（过去式）', '去年平台增加群聊后，线上粉丝社群蓬勃发展。']],
    [1, 'chaos', 'Without a clear plan, messages were posted ______ across different accounts.', ['chaotically'], '修饰动词 were posted，用副词。', 'chaos → chaotic → chaotically', ['n. 混乱', 'adv. 混乱地', '由于缺乏清晰计划，各账号发布的信息一片混乱。']],
    [1, 'touch', 'Many viewers were deeply ______ by the story.', ['touched'], '人“被感动”，用过去分词 touched。', 'touch → touching / touched', ['v. 感动', 'adj. 受感动的', '许多观众被这个故事深深打动。'], '人感到感动用 touched，事物令人感动用 touching。'],
    [1, 'seamless', 'Customers praise the ______ of moving from the app to the store.', ['seamlessness'], 'the ______ of 结构需要名词。', 'seamless → seamlessly → seamlessness', ['adj. 无缝的', 'n. 顺畅衔接', '顾客称赞从应用到门店的顺畅衔接。']],
    [1, 'ideology', 'The two brands have clear ______ differences about what healthy food means.', ['ideological'], '修饰名词 differences，用形容词。', 'ideology → ideological', ['n. 意识形态；观念', 'adj. 观念上的', '两个品牌对何为健康食品有明显的观念分歧。']],
    [1, 'critic', 'Last week several bloggers ______ the brand for using a narrow beauty ideal.', ['criticized', 'criticised'], '句子缺谓语，Last week 要求过去式。', 'critic → critique / critical / criticize', ['n. 评论家', 'v. 批评（过去式）', '上周几位博主批评该品牌采用单一的审美标准。']],
    [1, 'mediocrity', 'The product is not bad, just ______, so nobody talks about it.', ['mediocre'], '与形容词 bad 并列，用形容词。', 'mediocre → mediocrity', ['n. 平庸', 'adj. 平庸的', '这款产品不差，只是平庸，所以无人谈论。']],
    [1, 'burgeon', 'Since 2015 the number of independent brands has ______.', ['burgeoned'], 'has 之后用过去分词。', 'burgeon → burgeoned → burgeoning', ['v. 迅速发展', 'v. 迅速增长（过去分词）', '2015 年以来独立品牌数量激增。']],

    [2, 'money', 'The data has little ______ value unless advertisers are willing to pay for it.', ['monetary'], '修饰名词 value，用形容词。', 'monetize → monetization；money → monetary', ['n. 钱', 'adj. 货币的；金钱的', '除非广告主愿意付费，否则这些数据没有多少金钱价值。']],
    [2, 'astonish', 'Industry experts were ______ at how quickly the app grew.', ['astonished'], '人“感到惊讶”，用 -ed 形容词。', 'astonish → astonishing / astonished / astonishment', ['v. 使惊讶', 'adj. 感到惊讶的', '业内专家对这款应用增长之快感到惊讶。'], '人感到惊讶用 astonished，事物令人惊讶用 astonishing。'],
    [2, 'astonish', 'The platform grew ______ fast in its first year.', ['astonishingly'], '修饰副词 fast，用副词。', 'astonish → astonishing → astonishingly', ['v. 使惊讶', 'adv. 惊人地', '该平台第一年增长得惊人地快。']],
    [2, 'astonish', 'To the managers’ ______, the cheapest ad performed best.', ['astonishment'], 'to one’s ______ 结构需要名词。', 'astonish → astonishing / astonishment', ['v. 使惊讶', 'n. 惊讶', '让经理们惊讶的是，最便宜的广告效果最好。']],
    [2, 'mature', 'The market for short video has not yet reached ______.', ['maturity'], 'reach 之后需要名词作宾语。', 'mature → maturity ↔ immaturity', ['adj. 成熟的', 'n. 成熟', '短视频市场尚未成熟。']],
    [2, 'personalize', 'Users worry about how their ______ information is collected.', ['personal'], '修饰名词 information，指“个人的”信息。', 'personalize → personal / personalized', ['v. 个性化处理', 'adj. 个人的', '用户担心自己的个人信息是如何被收集的。'], '“个人信息”是 personal，不是“个性化的”personalized。'],
    [2, 'specialize', 'The firm hired a ______ in short-video advertising.', ['specialist'], 'hire 的对象是人，用表示人的名词。', 'specialize → specialization / specialist', ['v. 专门从事', 'n. 专家', '公司聘请了一位短视频广告专家。']],
    [2, 'specialize', 'Selling equipment to hospitals requires highly ______ knowledge.', ['specialized', 'specialised'], '副词 highly 之后、名词之前用形容词。', 'specialize → specialized', ['v. 专门从事', 'adj. 专业的', '向医院销售设备需要高度专业的知识。']],
    [2, 'length', 'The platform plans to ______ the maximum video time from one to three minutes.', ['lengthen'], 'plans to 之后用动词原形。', 'length → lengthy / lengthen', ['n. 长度', 'v. 延长', '平台计划把视频时长上限从一分钟延长到三分钟。']],
    [2, 'prompt', 'The support team replied ______ to every complaint.', ['promptly'], '修饰动词 replied，用副词。', 'prompt → promptly', ['adj. 迅速的', 'adv. 迅速地；及时地', '客服团队及时回复了每一条投诉。']],
    [2, 'marital', 'The app no longer asks users about their ______ or income.', ['marriage', 'marriages'], '与名词 income 并列，用名词。', 'marry → marriage → marital', ['adj. 婚姻的', 'n. 婚姻', '应用不再询问用户的婚姻或收入情况。']],
    [2, 'immature', 'The ______ of its advertising system explains the low revenue.', ['immaturity'], 'the ______ of 结构需要名词。', 'mature → maturity ↔ immaturity', ['adj. 不成熟的', 'n. 不成熟', '广告系统不成熟解释了收入偏低的原因。']],
    [2, 'reinvent', 'The old network needs a complete ______ to win back young users.', ['reinvention'], '冠词和形容词之后用名词。', 'reinvent → reinvention', ['v. 彻底改造', 'n. 彻底改造', '这家老牌社交网络需要彻底改造才能赢回年轻用户。']],
    [2, 'tricky', 'Targeting is becoming even ______ than it was before.', ['trickier'], 'than 提示用比较级。', 'trick → tricky → trickier', ['adj. 棘手的', 'adj. 更棘手的', '精准投放变得比以前更棘手。']],
    [2, 'personalize', 'Good ______ depends on knowing what users like.', ['personalization', 'personalisation'], '形容词 Good 之后用名词作主语。', 'personalize → personalization', ['v. 个性化处理', 'n. 个性化', '好的个性化取决于了解用户喜好。']],
    [2, 'inescapably', 'Rising production costs are hard to ______.', ['escape'], 'be hard to 之后用动词原形。', 'escape → inescapable → inescapably', ['adv. 不可避免地', 'v. 逃避；避开', '不断上涨的制作成本很难避免。']],

    [3, 'navigation', 'The new menu makes the website much easier to ______.', ['navigate'], 'easy to 之后用动词原形。', 'navigate → navigation', ['n. 导航', 'v. 浏览；找到路径', '新菜单让网站浏览起来方便多了。']],
    [3, 'cognition', 'Switching between many tasks is ______ demanding.', ['cognitively'], '修饰形容词 demanding，用副词。', 'cognition → cognitive → cognitively', ['n. 认知', 'adv. 在认知上', '在多项任务间切换很耗费脑力。']],
    [3, 'potential', 'The new system could ______ save the firm millions of dollars.', ['potentially'], '修饰动词 save，用副词。', 'potential → potentially', ['n. 潜力', 'adv. 潜在地；可能', '新系统可能为公司节省数百万美元。']],
    [3, 'amplify', 'The speaker’s voice was so weak that we needed an ______.', ['amplifier'], '冠词 an 之后用名词，指放大声音的设备。', 'amplify → amplification / amplifier', ['v. 放大', 'n. 扩音器；放大器', '演讲者声音太小，我们需要一台扩音器。']],
    [3, 'accelerate', 'The start-up joined an ______ programme that helps new firms grow.', ['accelerator'], '名词修饰 programme，指创业加速项目。', 'accelerate → acceleration / accelerator', ['v. 加速', 'n. 加速器；孵化加速项目', '这家初创公司加入了一个帮助新企业成长的加速器项目。']],
    [3, 'revolution', 'Cloud storage was a ______ idea twenty years ago.', ['revolutionary'], '修饰名词 idea，用形容词。', 'revolution → revolutionary → revolutionize', ['n. 革命', 'adj. 革命性的', '二十年前，云存储是一个革命性的想法。']],
    [3, 'reinforce', 'The outer walls are made of ______ concrete.', ['reinforced'], '混凝土是“被加固的”，用过去分词作定语。', 'reinforce → reinforcement / reinforced', ['v. 加固', 'adj. 加固的', '外墙由钢筋混凝土建造。']],
    [3, 'orient', 'We want to become a more customer-______ company.', ['oriented', 'orientated'], 'customer-oriented 表示以客户为导向的。', 'orient → orientation / oriented', ['v. 使朝向', 'adj. 以……为导向的', '我们希望成为一家更以客户为导向的公司。']],
    [3, 'humanity', 'The company promised a more ______ way of handling job cuts.', ['humane'], '修饰名词 way，用形容词。', 'humanity → human / humane', ['n. 人类；仁慈', 'adj. 人道的', '公司承诺以更人道的方式处理裁员。'], 'human 是“人的”，humane 是“人道的、仁慈的”。'],
    [3, 'utopia', 'A plan for a city with no traffic at all sounds rather ______.', ['utopian'], 'sound 之后用形容词。', 'utopia → utopian', ['n. 乌托邦', 'adj. 空想的；理想化的', '一个完全没有车流的城市规划听起来颇为理想化。']],
    [3, 'attribute', 'The ______ of the success to one person ignores the whole team.', ['attribution'], 'The ______ of 结构需要名词。', 'attribute → attribution', ['v. 归因', 'n. 归因', '把成功归于一个人忽视了整个团队。']],
    [3, 'contemplate', 'The board is ______ a move into renewable energy.', ['contemplating'], 'is 之后接现在分词构成进行时。', 'contemplate → contemplation / contemplating', ['v. 考虑', 'v. 考虑（现在分词）', '董事会正在考虑进军可再生能源。']],
    [3, 'benefit', 'Open standards are especially ______ to smaller firms.', ['beneficial'], 'are 之后用形容词，be beneficial to。', 'benefit → beneficial / beneficiary', ['n. 益处', 'adj. 有益的', '开放标准对较小的企业尤其有益。']],
    [3, 'benefit', 'Small firms will be the main ______ of the new policy.', ['beneficiaries'], '主语 Small firms 是复数，表语用复数名词。', 'benefit → beneficial / beneficiary', ['n. 益处', 'n. 受益者（复数）', '小企业将是新政策的主要受益者。']],

    [6, 'verify', 'Only ______ users can send money above the daily limit.', ['verified'], '修饰 users，表示“经过核验的”。', 'verify → verification / verified', ['v. 核验', 'adj. 经过核验的', '只有通过核验的用户才能超过每日限额转账。']],
    [6, 'authentic', 'The app uses a thumbprint to ______ each payment.', ['authenticate'], 'to 之后用动词原形。', 'authentic → authenticate → authentication', ['adj. 真实的', 'v. 验证', '该应用用指纹验证每一笔付款。']],
    [6, 'authentic', 'Two-step ______ makes an account much harder to hack.', ['authentication'], 'Two-step 之后用名词作主语。', 'authentic → authenticate → authentication', ['adj. 真实的', 'n. 身份验证', '两步验证让账户难以被攻破得多。']],
    [6, 'identify', 'Please bring a passport or another form of ______.', ['identification'], 'a form of 之后用名词，指身份证明。', 'identify → identity / identification / identifiable', ['v. 识别', 'n. 身份证明', '请携带护照或其他身份证明。'], '证明材料用 identification，身份本身用 identity。'],
    [6, 'identify', 'The report removes any ______ personal details.', ['identifiable'], '修饰 details，表示“可识别出身份的”。', 'identify → identification / identifiable', ['v. 识别', 'adj. 可识别的', '报告删除了所有可识别个人身份的细节。']],
    [6, 'exclusion', 'People without official documents are often ______ from banking services.', ['excluded'], 'are 之后用过去分词构成被动语态。', 'include ↔ exclude → excluded / exclusion', ['n. 排斥', 'v. 排除（过去分词）', '没有正式证件的人常被排除在银行服务之外。']],
    [6, 'digitize', 'More small shops now accept ______ payments.', ['digital'], '修饰名词 payments，用形容词。', 'digitize → digitization / digital', ['v. 使数字化', 'adj. 数字的', '越来越多小店接受数字支付。']],
    [6, 'valid', 'The system needs a few seconds to ______ your password.', ['validate'], 'to 之后用动词原形。', 'valid → validity / validate / invalid', ['adj. 有效的', 'v. 验证；使生效', '系统需要几秒钟验证你的密码。']],
    [6, 'valid', 'The log-in failed because the code was ______.', ['invalid'], '登录失败说明代码“无效”，需要否定前缀 in-。', 'valid ↔ invalid', ['adj. 有效的', 'adj. 无效的', '因为验证码无效，登录失败了。'], '注意语境要求反义词。'],
    [6, 'advanced', 'Recent ______ in biometrics have made log-ins faster.', ['advances', 'advancements'], 'Recent 之后用名词，谓语 have 说明是复数。', 'advance → advanced → advancement', ['adj. 先进的', 'n. 进展（复数）', '生物识别技术的最新进展让登录更快。']],
    [6, 'promising', 'The new verification technology shows great ______.', ['promise'], 'show great ______ 需要名词。', 'promise → promising', ['adj. 有前景的', 'n. 前景；潜力', '新的核验技术显示出很大潜力。']],
    [6, 'medication', 'Patients can now view their ______ records online.', ['medical'], '修饰名词 records，用形容词。', 'medicate → medication / medical', ['n. 药物', 'adj. 医疗的', '患者现在可以在线查看病历。']],
    [6, 'enable', 'If your card is stolen, you can ______ it from the app at once.', ['disable'], '卡被盗后应“停用”，需要否定前缀 dis-。', 'enable ↔ disable', ['v. 启用；使能够', 'v. 停用', '卡被盗时，可以立刻在应用中停用。'], '注意语境要求反义词。'],
    [6, 'scammer', 'The message was a ______ designed to steal passwords.', ['scam'], '冠词 a 之后用名词，指骗局（不是人）。', 'scam → scammer', ['n. 骗子', 'n. 骗局', '那条信息是一个盗取密码的骗局。']],

    [7, 'reciprocal', 'When a firm invests in its staff, employees often ______ with greater effort.', ['reciprocate'], '副词 often 之后缺谓语动词。', 'reciprocal → reciprocity / reciprocate', ['adj. 互惠的', 'v. 回报', '公司投资员工时，员工常以更多努力回报。']],
    [7, 'complication', 'Adding more interview rounds would only ______ the hiring process.', ['complicate'], 'would 之后用动词原形。', 'complex → complexity；complicate → complication', ['n. 复杂情况', 'v. 使复杂化', '增加面试轮次只会让招聘流程更复杂。']],
    [7, 'fiction', 'The scammer advertised jobs at a ______ company that did not exist.', ['fictitious', 'fictional'], '修饰 company，用形容词。', 'fiction → fictional / fictitious', ['n. 虚构', 'adj. 虚构的；假的', '骗子发布了一家并不存在的虚假公司的招聘信息。']],
    [7, 'admit', '______, the salary is low, but the training is excellent.', ['admittedly'], '修饰整个句子，用副词。', 'admit → admission / admittedly', ['v. 承认', 'adv. 诚然', '诚然薪水不高，但培训非常好。']],
    [7, 'admit', 'Yesterday he ______ that he had been looking for another job.', ['admitted'], 'Yesterday 要求过去式，且词尾双写 t。', 'admit → admitted → admission', ['v. 承认', 'v. 承认（过去式）', '昨天他承认自己一直在找别的工作。']],
    [7, 'commit', 'A ______ of five people will review the complaint.', ['committee'], '冠词 A 之后用名词，指一组人。', 'commit → commitment / committee', ['v. 投入；承诺', 'n. 委员会', '一个五人委员会将审查这项投诉。']],
    [7, 'occasion', 'She enjoys the ______ business trip but would not like to travel every week.', ['occasional'], '修饰名词 trip，用形容词。', 'occasion → occasional → occasionally', ['n. 场合', 'adj. 偶尔的', '她喜欢偶尔出差，但不愿每周奔波。']],
    [7, 'moral', 'Unpaid overtime can seriously damage staff ______.', ['morale'], 'damage 的宾语是名词，指士气。', 'moral → morale / morally', ['adj. 道德的', 'n. 士气', '无偿加班会严重损害员工士气。'], 'morale（士气）与 moral（道德的）拼写相近、词义不同。'],
    [7, 'moral', 'Leaving for a better job is not ______ wrong.', ['morally'], '修饰形容词 wrong，用副词。', 'moral → morally ↔ immoral', ['adj. 道德的', 'adv. 在道德上', '为更好的工作离职在道德上并无过错。']],
    [7, 'loyal', 'Employee ______ should not be taken for granted.', ['loyalty'], '名词 Employee 之后是主语中心词，用名词。', 'loyal → loyalty / disloyal', ['adj. 忠诚的', 'n. 忠诚', '不应把员工忠诚视为理所当然。']],
    [7, 'loyal', 'He was unfairly called ______ for joining a rival firm.', ['disloyal'], '加入竞争对手被指责为“不忠”，需要否定前缀 dis-。', 'loyal → loyalty / disloyal', ['adj. 忠诚的', 'adj. 不忠的', '他因加入竞争对手而被不公正地指为不忠。'], '注意语境要求反义词。'],
    [7, 'impose', 'Asking staff to work every weekend is a serious ______.', ['imposition'], '冠词和形容词之后用名词。', 'impose → imposition', ['v. 强加', 'n. 强加的负担', '要求员工每个周末加班是很大的负担。']],
    [7, 'prevail', 'Remote work is now ______ in the technology industry.', ['prevalent'], 'is 之后用形容词。', 'prevail → prevalent / prevailing', ['v. 盛行', 'adj. 普遍的', '远程办公现在在科技行业很普遍。']],
    [7, 'unfaithful', 'Some long-serving staff remain ______ to the firm despite low pay.', ['faithful'], 'remain 之后用形容词；despite low pay 说明他们仍然忠诚。', 'faith → faithful ↔ unfaithful', ['adj. 不忠的', 'adj. 忠诚的', '尽管薪水低，一些老员工仍对公司忠心。'], '注意语境要求去掉否定前缀。']
  ];

  /* ---------- 并入总题库 ---------- */
  var D = window.REVIEW_DATA;
  D.senses = SENSES;

  POLY.forEach(function (q) {
    var entry = SENSES[q[1] + '|' + q[2]];
    var label = function (s) { return s[0] + ' ' + s[1]; };
    var m = q[4].match(/^(.*?)\{(.+?)\}(.*)$/);
    var correct = entry.list[q[3]];
    var options = [label(correct)];
    var why = [q[5]];
    q[6].forEach(function (d) {
      if (typeof d === 'number') {
        options.push(label(entry.list[d]));
        why.push('这是 ' + entry.head + ' 的另一个常见用法，例如：' + entry.list[d][3] + ' 本句不是这样用。');
      } else {
        options.push(d);
        why.push('不是 ' + m[2] + ' 在本句中的意思。');
      }
    });
    D.usage.push({
      id: 'ux-p' + q[0], unit: q[1], source: correct[2] === 't' ? 'Text 1' : '拓展义', type: '一词多义',
      sentence: m[1] + m[2] + m[3], parts: [m[1], m[2], m[3]], options: options, why: why,
      senseKey: q[1] + '|' + q[2], key: q[1] + '|' + q[2]
    });
  });

  CONF.forEach(function (q) {
    D.usage.push({
      id: 'ux-c' + q[0] + '-' + q[2][0], unit: q[0], source: '词汇拓展', type: '易混词',
      sentence: q[1], options: q[2], why: q[3], more: q[4],
      senseKey: q[5] || '', key: q[5] || q[0] + '|' + q[2][0]
    });
  });

  WF.forEach(function (w) {
    D.wordForms.push({
      id: 'wx' + w[0] + '-' + w[3][0], unit: w[0], source: 'Text 1',
      base: w[1], sentence: w[2], answers: w[3], reason: w[4], chain: w[5], more: '', pitfall: w[7] || '', zh: w[6]
    });
  });
})();
