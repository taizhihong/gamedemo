"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";

type Hero = {
  id: string;
  name: string;
  initials: string;
  era: string;
  nation: string;
  role: string;
  line: string;
  trait: string;
  ability: string;
  secret: string;
  art: string;
};

type Choice = {
  label: string;
  hint: string;
  truth?: number;
  bond?: number;
  danger?: number;
  clue?: string;
};

const HEROES: Hero[] = [
  {
    id: "lan",
    name: "闻岚",
    initials: "岚",
    era: "霜历四一七年",
    nation: "澜诏 · 已亡之国",
    role: "流亡藏家 / 词章师",
    line: "器物不会说谎。说谎的是替它写名字的人。",
    trait: "敏锐、克制，擅长从器物辨认被删去的来历。",
    ability: "辨伪：每幕可看见一件物品被覆盖的旧名。",
    secret: "她携带的半枚国印，正是今夜灾难缺失的钥匙。",
    art: "/art/wen-lan.png",
  },
  {
    id: "aina",
    name: "艾娜·索里斯",
    initials: "艾",
    era: "圣潮历八十九年",
    nation: "烛冠城邦",
    role: "修院学者 / 禁书诗人",
    line: "如果沉默是美德，他们为何如此害怕我开口？",
    trait: "机锋明亮，以问题拆穿权威，却习惯独自承担代价。",
    ability: "诘问：逼迫证词中的矛盾自行显形。",
    secret: "她曾亲手签下停笔书，以换取修院中女孩们的安全。",
    art: "/art/aina-solis.png",
  },
  {
    id: "vio",
    name: "薇奥拉·罗恩",
    initials: "薇",
    era: "雾历二三三年",
    nation: "北岬共和国",
    role: "独立出版人 / 意识记录者",
    line: "一座城真正的街道，在每个人的意识里流动。",
    trait: "感受纤细而意志锋利，能同时听见现实的多重节奏。",
    ability: "复调：短暂进入同伴的记忆，拼合被切断的因果。",
    secret: "她听见过失名潮的未来，却隐瞒了其中一人的死亡。",
    art: "/art/viola-roen.png",
  },
  {
    id: "azra",
    name: "阿兹拉·恩科萨",
    initials: "兹",
    era: "归航纪六十一年",
    nation: "赤沙共同体",
    role: "广播诗人 / 归档工程师",
    line: "没有写进档案的人，也在创造历史。",
    trait: "直接、热烈，善于把私人伤痕变成共同语言。",
    ability: "众声：借城中广播召回普通人对彼此的记忆。",
    secret: "她来自这场灾难之后，并知道官方记载的胜利是伪造的。",
    art: "/art/azra-nkosa.png",
  },
];

const SCENES: { eyebrow: string; title: string; time: string; text: string; choices: Choice[] }[] = [
  {
    eyebrow: "第一幕 · 相遇",
    title: "钟楼少了一次报时",
    time: "夜潮前 · 23 分钟",
    text: "雨落在晦港的石板路上。四种年代的月亮同时悬在钟楼背后。一个送报女孩冲进旧印局：她记得母亲的脸，却无论如何也想不起母亲的名字。窗外，巡夜员正撕下第一批空白门牌。",
    choices: [
      { label: "拦住巡夜员，保住门牌", hint: "先保护正在消失的人", bond: 2, danger: 1, clue: "被撕下的门牌" },
      { label: "登上钟楼，检查漏掉的报时", hint: "追查异象的源头", truth: 2, danger: 1, clue: "倒走的钟簧" },
      { label: "让女孩复述母亲最后一句话", hint: "从私人记忆寻找入口", truth: 1, bond: 1, clue: "半句摇篮诗" },
    ],
  },
  {
    eyebrow: "第二幕 · 裂隙",
    title: "印局地下的第五块铅版",
    time: "夜潮前 · 11 分钟",
    text: "地下室里，四国文字被熔在同一块铅版上。每印一次，城里便有一位女人从户籍、书信与亲友记忆中消失。守版人却说：停机就会令四个时代互相坍塌。铅版背面刻着一句无人承认写过的话——‘历史从不缺席，只是被安排了座位。’",
    choices: [
      { label: "使用主控能力，读取铅版", hint: "秘密会回应你的天赋", truth: 2, danger: 2, clue: "铅版里的四重笔迹" },
      { label: "相信同伴，四人同时触碰铅版", hint: "共享代价，也共享秘密", bond: 3, danger: 1, clue: "同伴未说出口的记忆" },
      { label: "假意与守版人交易", hint: "用一份名字换取机器图纸", truth: 1, danger: 3, clue: "潮汐机结构图" },
    ],
  },
  {
    eyebrow: "第三幕 · 抉择",
    title: "十三分钟开始倒流",
    time: "夜潮发生 · 00:00",
    text: "钟声终于落下。街上的人群像被雨水洗淡的墨迹。印盒在你掌心裂开，里面没有印章，只有一小块能够承接任何名字的空白。你们终于明白：失名潮不是天灾，而是枢密院为了让四国历史变得可管理而制造的删改术。现在只能选择一种保存真相的方式。",
    choices: [
      { label: "把真相印遍全城", hint: "人人知晓，追捕也将开始", truth: 3, bond: 1, danger: 3 },
      { label: "用印盒保存所有失名者", hint: "救回姓名，但暂不揭露元凶", bond: 3, truth: 1, danger: 1 },
      { label: "击碎潮汐机，让四个时代自由相撞", hint: "拒绝被管理的稳定", truth: 1, bond: 1, danger: 4 },
    ],
  },
];

const endingCopy: Record<string, { title: string; tag: string; text: string }> = {
  broadcast: { title: "万城皆闻", tag: "真相结局", text: "印刷机吞下最后一张空白纸。黎明之前，枢密院的罪证出现在每一道门上。你们没能保住安全的身份，却让所有人重新拥有提问的权利。四国从此以通缉令互相认识。" },
  reliquary: { title: "名字有了容身之处", tag: "守护结局", text: "你将失名者逐一收进印盒。城市忘记了灾难，送报女孩却重新喊出了母亲的名字。你们成为秘密的保管人，约定在下一次逆页风来临时，把证据送往另一个国家。" },
  rupture: { title: "自由的废墟", tag: "激变结局", text: "潮汐机碎裂，四种月色泼进同一条街。历史不再整齐，亡者、未生者与此刻的人彼此看见。没有人知道新世界会走向哪里，但它第一次不由枢密院替所有人决定。" },
  lost: { title: "第十三张空白页", tag: "失落结局", text: "你触到了真相，却没有足够的线索让城里的人相信。印刷声停下时，队伍中少了一个位置。其余三人只记得：这里本来应该有人。空白页仍在等待下一次选择。" },
};

function Sigil({ hero, large = false }: { hero: Hero; large?: boolean }) {
  return <div className={`sigil sigil-${hero.id} ${large ? "large" : ""}`}><span>{hero.initials}</span><i /></div>;
}

export default function Home() {
  const [screen, setScreen] = useState<"cover" | "select" | "story" | "ending" | "codex">("cover");
  const [heroId, setHeroId] = useState("lan");
  const [scene, setScene] = useState(0);
  const [truth, setTruth] = useState(0);
  const [bond, setBond] = useState(0);
  const [danger, setDanger] = useState(0);
  const [clues, setClues] = useState<string[]>([]);
  const [ending, setEnding] = useState("reliquary");
  const [panel, setPanel] = useState<"world" | "clues" | "none">("none");
  const [muted, setMuted] = useState(false);
  const hero = HEROES.find((h) => h.id === heroId) || HEROES[0];

  useEffect(() => {
    try {
      const save = localStorage.getItem("nameless-tide-demo");
      if (save) {
        const data = JSON.parse(save);
        if (data.heroId) setHeroId(data.heroId);
      }
    } catch { /* local storage may be disabled */ }
  }, []);

  useEffect(() => {
    try { localStorage.setItem("nameless-tide-demo", JSON.stringify({ heroId, ending })); } catch { /* local storage may be disabled */ }
  }, [heroId, ending]);

  const progress = screen === "ending" ? 100 : screen === "story" ? 28 + scene * 30 : 0;
  const outcome = useMemo(() => endingCopy[ending], [ending]);

  function begin() {
    setScene(0); setTruth(0); setBond(0); setDanger(0); setClues([]); setPanel("none"); setScreen("story");
  }

  function choose(choice: Choice, index: number) {
    const nextTruth = truth + (choice.truth || 0);
    const nextBond = bond + (choice.bond || 0);
    const nextDanger = danger + (choice.danger || 0);
    setTruth(nextTruth); setBond(nextBond); setDanger(nextDanger);
    if (choice.clue) setClues((old) => [...old, choice.clue!]);
    if (scene < 2) { setScene(scene + 1); return; }
    let key = index === 0 ? "broadcast" : index === 1 ? "reliquary" : "rupture";
    if ((index === 0 && nextTruth < 5) || (index === 1 && nextBond < 5) || (index === 2 && nextDanger > 7 && nextBond < 3)) key = "lost";
    setEnding(key); setScreen("ending");
  }

  return (
    <main className={`app ${screen}`}>
      <div className="paper-noise" aria-hidden="true" />
      <header className="topbar">
        <button className="wordmark" onClick={() => setScreen("cover")} aria-label="返回标题页"><b>逆页录</b><span>THE PALIMPSEST</span></button>
        <div className="top-actions">
          <button onClick={() => setPanel("world")}>世界卷宗</button>
          <button onClick={() => setPanel("clues")}>随身线索 <i>{clues.length}</i></button>
          <button className="sound" onClick={() => setMuted(!muted)} aria-label={muted ? "开启声音" : "关闭声音"}>{muted ? "静" : "声"}</button>
        </div>
      </header>

      {screen === "cover" && <section className="cover-screen">
        <div className="cover-copy">
          <p className="kicker">大型多时空叙事游戏 · 第一章试玩</p>
          <h1><span>空名潮</span><small>THE NAMELESS TIDE</small></h1>
          <p className="lead">四个国家，四种年代，一场只持续十三分钟的历史删改。</p>
          <p className="intro">在万象层域，姓名不是称呼，而是一个人留在现实中的锚。每当“逆页风”吹过，不同时代会短暂重叠。今夜，晦港的钟声漏了一响，城里的人开始忘记女人们的名字。</p>
          <div className="cover-buttons">
            <button className="primary" onClick={() => setScreen("select")}><span>开始第一章</span><i>选择你的主控</i></button>
            <button className="text-button" onClick={() => setPanel("world")}>先读世界设定 →</button>
          </div>
        </div>
        <div className="cover-art">
          <Image src="/art/cover.png" alt="四位女性穿越不同年代，在晦港钟楼下追查失名潮" fill priority sizes="(max-width: 1000px) 86vw, 52vw" />
          <div className="art-caption"><b>晦港 · 四月重叠之夜</b><span>霜历 417 / 圣潮历 89 / 雾历 233 / 归航纪 61</span></div>
        </div>
        <div className="chapter-stamp"><span>卷一</span><b>晦港失名案</b><small>遗物：无名者印盒</small></div>
      </section>}

      {screen === "select" && <section className="select-screen">
        <div className="section-heading"><p>选择主控 · 你将成为她</p><h2>同一场夜潮，四种命运</h2><span>每位角色拥有独立能力、隐瞒之事与部分专属文本。你不会站在她们之外。</span></div>
        <div className="hero-grid">
          {HEROES.map((h) => <button key={h.id} className={`hero-card ${heroId === h.id ? "active" : ""}`} onClick={() => setHeroId(h.id)}>
            <div className="card-number">0{HEROES.indexOf(h) + 1}</div>
            <div className={`hero-portrait portrait-${h.id}`}><Image src={h.art} alt={`${h.name}角色设定图`} fill sizes="(max-width: 680px) 88vw, (max-width: 1000px) 44vw, 22vw" /></div>
            <div className="hero-meta"><span>{h.era}</span><span>{h.nation}</span></div>
            <h3>{h.name}</h3><p className="role">{h.role}</p><blockquote>“{h.line}”</blockquote>
            <p className="ability"><b>主控能力</b>{h.ability}</p>
            <span className="select-mark">{heroId === h.id ? "已选择" : "选择她"}</span>
          </button>)}
        </div>
        <div className="selection-footer"><div><b>{hero.name}</b><span>{hero.trait}</span></div><button className="primary" onClick={begin}>以她的视角进入晦港</button></div>
      </section>}

      {screen === "story" && <section className="story-screen">
        <aside className="hero-rail"><Sigil hero={hero} large /><p>当前主控</p><h3>{hero.name}</h3><span>{hero.role}</span><div className="secret"><b>未说出口的事</b><p>{hero.secret}</p></div></aside>
        <article className="story-panel">
          <div className="story-top"><span>{SCENES[scene].eyebrow}</span><time>{SCENES[scene].time}</time></div>
          <h2>{SCENES[scene].title}</h2>
          <div className={`scene-illustration scene-${scene}`}><Image src={["/art/scene-clocktower.png", "/art/scene-printing-plate.png", "/art/scene-reversal.png"][scene]} alt={scene === 0 ? "雨夜钟楼下巡夜员撕下空白门牌" : scene === 1 ? "四位女性在地下印局检查发光铅版" : "晦港时间逆流，无名者印盒发出光芒"} fill priority sizes="(max-width: 680px) 92vw, 760px" /><span>{scene === 0 ? "钟楼 / 雨夜 / 空白门牌" : scene === 1 ? "印局地下室 / 第五块铅版" : "逆流的十三分钟 / 无名者印盒"}</span></div>
          <p className="story-text">{SCENES[scene].text}</p>
          {scene === 1 && <p className="hero-interjection"><b>{hero.name}</b> · {hero.id === "lan" ? "我见过这道刻痕。它属于一个已经被历史否认的王朝。" : hero.id === "aina" ? "守版人的话里有一个漏洞：若稳定需要删去人，谁决定哪些人才算世界？" : hero.id === "vio" ? "铅版里有四种心跳。第五种……是机器在模仿我们。" : "我在未来听过这句话。教科书说，是枢密院拯救了所有人。"}</p>}
          <div className="choices" aria-label="剧情选择">
            {SCENES[scene].choices.map((c, i) => <button key={c.label} onClick={() => choose(c, i)}><span className="choice-letter">{String.fromCharCode(65 + i)}</span><span><b>{c.label}</b><small>{c.hint}</small></span><i>→</i></button>)}
          </div>
        </article>
        <aside className="state-rail"><p className="rail-title">此刻的你们</p><Meter label="见真" value={truth} /><Meter label="同盟" value={bond} /><Meter label="惊险" value={danger} /><div className="clue-mini"><b>已获线索</b>{clues.length ? clues.map((c) => <span key={c}>◆ {c}</span>) : <em>尚无</em>}</div></aside>
      </section>}

      {screen === "ending" && <section className="ending-screen">
        <div className="ending-sigil"><span>遗物解锁</span><div className="relic-art"><Image src="/art/relic-seal-box.png" alt="打开后发出金色光芒的无名者印盒" fill sizes="(max-width: 680px) 80vw, 480px" /></div><h3>无名者印盒</h3><p>可以暂存一个正被世界抹去的名字。印盒记得持有者在上一章作出的选择。</p></div>
        <div className="ending-copy"><p className="kicker">第一章结局 · {outcome.tag}</p><h2>{outcome.title}</h2><p>{outcome.text}</p><div className="ending-stats"><span>见真 <b>{truth}</b></span><span>同盟 <b>{bond}</b></span><span>惊险 <b>{danger}</b></span></div><div className="next-tease"><b>下一卷投影</b><span>盐镜国的海面浮起一座倒悬图书馆。馆内新出现一本书，作者署名正是你。</span></div><div className="ending-actions"><button className="primary" onClick={() => setScreen("select")}>换一个视角重玩</button><button className="text-button" onClick={() => setScreen("codex")}>查看已解锁档案 →</button></div></div>
      </section>}

      {screen === "codex" && <section className="codex-screen"><div className="section-heading"><p>异时空档案</p><h2>第一卷解锁记录</h2><span>每章获得一件遗物，并让下一国家的某段历史发生偏移。</span></div><div className="codex-layout"><div className="map-card"><Image src="/art/world-map.png" alt="连接澜诏、烛冠、北岬、赤沙和盐镜国的铭海地图" fill sizes="(max-width: 680px) 94vw, 700px"/><span className="place p1">澜诏<br/><i>霜历 417</i></span><span className="place p2">烛冠<br/><i>圣潮历 89</i></span><span className="place p3">北岬<br/><i>雾历 233</i></span><span className="place p4">赤沙<br/><i>归航纪 61</i></span><span className="place p5 locked">盐镜国<br/><i>未抵达</i></span></div><div className="archive-card"><p>遗物 01</p><h3>无名者印盒</h3><span>来源：晦港失名案</span><blockquote>“名字不是国家发给我们的许可证。”</blockquote><button className="primary" onClick={() => setScreen("select")}>再次进入第一章</button></div></div></section>}

      {panel !== "none" && <div className="drawer-backdrop" onClick={() => setPanel("none")}><aside className="drawer" onClick={(e) => e.stopPropagation()}><button className="close" onClick={() => setPanel("none")}>×</button>{panel === "world" ? <WorldPanel /> : <CluePanel clues={clues} />}</aside></div>}
      <footer><span>第一章 Demo · 当前进度</span><div><i style={{width: `${progress}%`}} /></div><b>{progress}%</b></footer>
    </main>
  );
}

function Meter({ label, value }: { label: string; value: number }) { return <div className="meter"><span>{label}</span><div>{[1,2,3,4,5,6,7,8].map((n) => <i key={n} className={n <= value ? "on" : ""}/>)}</div><b>{value}</b></div>; }

function WorldPanel() { return <><p className="drawer-kicker">WORLD DOSSIER · 001</p><h2>万象层域</h2><p>世界不是沿时间向前，而是像一本被反复书写的书：国家与年代叠在同一张“铭海”上。个人的姓名、记忆与作品是固定现实的锚。</p><dl><div><dt>逆页风</dt><dd>铭海翻动时形成的风，使不同国家、不同时代短暂重叠。书信、梦境、译本、广播和器物都可能成为跨时空通道。</dd></div><div><dt>枢密院</dt><dd>横跨诸国的隐秘机构。它以“维持历史稳定”为名，删去无法被统治的记忆，尤其恐惧不经许可便被传播的声音。</dd></div><div><dt>遗物</dt><dd>每场重大事件留下的现实碎片。它会保留玩家的选择，并在未来章节改变其他国家的命运。</dd></div><div><dt>晦港</dt><dd>不属于任何地图的中立港。每隔九十九年出现十三分钟，是所有逆页风的交汇处。</dd></div></dl><div className="world-rule"><b>首章事件</b><span>枢密院启动潮汐机，批量删除“无用姓名”。四位创作者在各自年代追踪异象，于同一夜抵达晦港。</span></div></>; }

function CluePanel({ clues }: { clues: string[] }) { return <><p className="drawer-kicker">POCKET ARCHIVE</p><h2>随身线索</h2>{clues.length ? <div className="drawer-clues">{clues.map((c, i) => <div key={c}><span>0{i + 1}</span><b>{c}</b><p>{c === "被撕下的门牌" ? "背面残留着尚未干透的金色官墨。" : c === "倒走的钟簧" ? "不是钟少响一次，而是十三分钟被重新放过一次。" : c === "半句摇篮诗" ? "它同时存在于四国语言中，韵脚完全一致。" : c === "铅版里的四重笔迹" ? "笔迹分别属于四位主角，却早于她们抵达。" : c === "同伴未说出口的记忆" ? "秘密一旦共享，就不再只是弱点。" : "图纸上标明：潮汐机需要一件失国遗物启动。"}</p></div>)}</div> : <p className="empty-note">你还没有获得线索。进入第一章并作出选择后，线索会保存在这里。</p>}</>; }
