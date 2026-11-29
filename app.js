// Profile Coffee — полное React-приложение
const { useState, useEffect, useRef, useMemo } = React;

// ==== DATA ====
const COFFEES = window.COFFEES;
const POSTS = window.POSTS;
const COURSES = window.COURSES;
const TIMELINE = window.TIMELINE;
const TEAM = window.TEAM;

// ==== COMPONENTS ====

function NavBar({ route, navigate, theme, setTheme }) {
  const [open, setOpen] = useState(false);
  const links = [
    { id: "catalog", label: "Каталог" },
    { id: "wholesale", label: "Кофейням" },
    { id: "about", label: "О бренде" },
    { id: "blog", label: "Журнал" },
    { id: "delivery", label: "Доставка" },
    { id: "brandbook", label: "Бренд-бук", external: "https://disk.yandex.ru/d/-9tauXgm8REhzQ" },
    { id: "contacts", label: "Контакты" }
  ];

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  function go(id, external) {
    setOpen(false);
    if (external) {
      window.open(external, "_blank", "noopener");
    } else {
      navigate(id);
    }
  }

  return (
    <React.Fragment>
      <header className="nav">
        <div className="nav-inner">
          <a className="nav-logo" href="#" onClick={(e) => { e.preventDefault(); navigate("home"); }}>
            <div>
              <div>profile</div>
              <small>roasters · est. 2020</small>
            </div>
          </a>
          <nav className="nav-links nav-links-desktop">
            {links.map(l => (
              l.external ? (
                <a key={l.id} className="nav-link" href={l.external} target="_blank" rel="noopener">
                  {l.label} ↗
                </a>
              ) : (
                <a key={l.id} className={"nav-link" + (route === l.id ? " is-active" : "")}
                   href="#"
                   onClick={(e) => { e.preventDefault(); navigate(l.id); }}>
                  {l.label}
                </a>
              )
            ))}
          </nav>
          <div className="nav-actions">
            <button className="nav-btn nav-btn-theme" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} title="Тема">
              {theme === "dark" ? "☀" : "☾"}
            </button>
            <a className="nav-btn nav-btn-cta" href="tel:+7XXXXXXXXXX" title="Позвонить">
              <span style={{fontSize: 13}}>☎</span>
              <span className="nav-btn-label">Заказать</span>
            </a>
            <button className={"nav-burger" + (open ? " is-open" : "")} aria-label="Меню" onClick={() => setOpen(!open)}>
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>
      </header>

      <div className={"mob-menu" + (open ? " open" : "")} onClick={() => setOpen(false)}>
        <div className="mob-menu-panel" onClick={(e) => e.stopPropagation()}>
          <nav className="mob-links">
            {links.map(l => (
              <a key={l.id}
                 className={"mob-link" + (!l.external && route === l.id ? " is-active" : "")}
                 href={l.external || "#"}
                 target={l.external ? "_blank" : undefined}
                 rel={l.external ? "noopener" : undefined}
                 onClick={(e) => {
                   if (!l.external) {
                     e.preventDefault();
                     go(l.id);
                   } else {
                     setOpen(false);
                   }
                 }}>
                <span>{l.label}</span>
                <span className="mob-arrow">{l.external ? "↗" : "→"}</span>
              </a>
            ))}
          </nav>
          <div className="mob-contact">
            <div className="mob-eyebrow">Связь</div>
            <a className="mob-cta-row" href="tel:+7XXXXXXXXXX">
              <span>+7 XXX XXX-XX-XX</span><span>☎</span>
            </a>
            <a className="mob-cta-row" href="https://t.me/example_coffee" target="_blank" rel="noopener">
              <span>@example_coffee</span><span>✈</span>
            </a>
            <a className="mob-cta-row" href="mailto:info@example.ru">
              <span>info@example.ru</span><span>✉</span>
            </a>
          </div>
          <div className="mob-contact">
            <div className="mob-eyebrow">Купить онлайн</div>
            <a className="mob-cta-row" href="https://www.ozon.ru/seller/profile/" target="_blank" rel="noopener">
              <span>OZON</span><span>↗</span>
            </a>
            <a className="mob-cta-row" href="https://www.wildberries.ru/brands/profile/kofe-zernovoy" target="_blank" rel="noopener">
              <span>Wildberries</span><span>↗</span>
            </a>
          </div>
        </div>
      </div>
    </React.Fragment>
  );
}

function MarqueeStrip() {
  const items = [
    "обжарка вторник + пятница",
    "доставка по рф · 1–3 дня",
    "бесплатно от 2 500 ₽",
    "specialty · score 85+",
    "direct trade · 7 ферм"
  ];
  return (
    <div className="strip">
      <div className="strip-track">
        {items.concat(items).map((t, i) => <span key={i}>{t}</span>)}
      </div>
    </div>
  );
}

function Footer({ navigate }) {
  const [consent, setConsent] = React.useState(false);

  function sendToFormspree(data, onOk, onErr) {
    fetch("https://formspree.io/f/xvzeebyz", {
      method: "POST",
      headers: {"Content-Type": "application/json", "Accept": "application/json"},
      body: JSON.stringify(data)
    })
    .then(function(r) { return r.json().then(function(d) { return {ok: r.ok, d: d}; }); })
    .then(function(x) { if (x.ok) onOk(); else onErr(x.d.error || "Ошибка"); })
    .catch(function() { onErr("Нет соединения"); });
  }

  function handleSubscribe(e) {
    e.preventDefault();
    const email = e.target.email.value.trim();
    if (!email) return;
    var btn = e.target.querySelector("button[type=submit]");
    btn.textContent = "..."; btn.disabled = true;
    sendToFormspree(
      {email: email, _subject: "Подписка на рассылку Profile Coffee", source: "footer"},
      function() { btn.textContent = "✓"; },
      function(err) { btn.textContent = "→"; btn.disabled = false; alert(err); }
    );
  }

  return (
    <footer className="footer">
      <div className="footer-big">варим, обжариваем,<br/>отправляем по&nbsp;стране</div>
      <div className="footer-grid">
        <div>
          <h4>Подписка на письма</h4>
          <div>
            <form style={{display:"flex", gap: 8, marginTop: 8}} onSubmit={handleSubscribe}>
              <input name="email" type="email" required style={{flex:1, padding:"10px 12px", background:"transparent", border:"1px solid var(--line)", color:"var(--ink)", borderRadius:8, fontFamily:"var(--font-sans)"}} placeholder="email@адрес.ру" />
              <button type="submit" disabled={!consent} className="btn btn-primary btn-sm" style={{opacity: consent ? 1 : 0.45, cursor: consent ? "pointer" : "not-allowed"}}>→</button>
            </form>
            <label style={{display:"flex", alignItems:"flex-start", gap:8, marginTop:10, cursor:"pointer"}}>
              <input type="checkbox" checked={consent} onChange={e => setConsent(e.target.checked)} style={{marginTop:3, accentColor:"var(--accent)", flexShrink:0}} />
              <span style={{fontSize:12, color:"var(--ink-2)", lineHeight:1.5}}>
                Согласен(а) на{" "}
                <a href="#" onClick={(e)=>{e.preventDefault();navigate("legal");}} style={{color:"var(--accent)", textDecoration:"underline"}}>обработку персональных данных</a>
              </span>
            </label>
          </div>
          <p style={{fontSize:13, color:"var(--ink-2)", marginTop:14, maxWidth:"38ch"}}>
            Раз в две недели — свежие лоты, заметки с каппинга и редкие микропартии.
          </p>
        </div>
        <div>
          <h4>Купить онлайн</h4>
          <a href="https://www.ozon.ru/seller/profile/" target="_blank" rel="noopener">OZON ↗</a>
          <a href="https://www.wildberries.ru/brands/profile/kofe-zernovoy" target="_blank" rel="noopener">Wildberries ↗</a>
          <a href="tel:+7XXXXXXXXXX">Позвонить → +7 XXX XXX-XX-XX</a>
        </div>
        <div>
          <h4>Магазин</h4>
          <a href="#" onClick={(e)=>{e.preventDefault();navigate("catalog");}}>Каталог</a>
          <a href="#" onClick={(e)=>{e.preventDefault();navigate("wholesale");}}>Кофейням</a>
          <a href="https://disk.yandex.ru/d/-9tauXgm8REhzQ" target="_blank" rel="noopener">Бренд-бук ↗</a>
        </div>
        <div>
          <h4>Бренд</h4>
          <a href="#" onClick={(e)=>{e.preventDefault();navigate("about");}}>О нас</a>
          <a href="#" onClick={(e)=>{e.preventDefault();navigate("blog");}}>Журнал</a>
          <a href="#" onClick={(e)=>{e.preventDefault();navigate("contacts");}}>Контакты</a>
        </div>
        <div>
          <h4>Связь</h4>
          <a href="mailto:info@example.ru">info@example.ru</a>
          <a href="tel:+7XXXXXXXXXX">+7 XXX XXX-XX-XX</a>
          <a href="https://t.me/example_coffee" target="_blank" rel="noopener">telegram · @example_coffee</a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2020–2026 profile coffee · ИП Покровский Данила · ИНН 7700000000</span>
        <a href="#" onClick={(e)=>{e.preventDefault();navigate("legal");}} style={{textDecoration:"underline"}}>оферта · конфиденциальность · реквизиты</a>
      </div>
    </footer>
  );
}

function CookieBanner({ navigate }) {
  const [visible, setVisible] = React.useState(false);
  React.useEffect(() => {
    try { if (!localStorage.getItem("cookie-consent")) setVisible(true); } catch (e) { setVisible(true); }
  }, []);
  function accept() {
    try { localStorage.setItem("cookie-consent", "accepted"); } catch (e) {}
    document.dispatchEvent(new Event("pc:cookie:accept"));
    setVisible(false);
  }
  if (!visible) return null;
  return (
    <div className="cookie-banner">
      <p>
        Мы используем cookie и Яндекс.Метрику для аналитики посещаемости сайта. Продолжая пользоваться сайтом, вы соглашаетесь с их использованием — подробнее в{" "}
        <a href="#" onClick={(e) => { e.preventDefault(); navigate("legal"); }}>политике конфиденциальности</a>.
      </p>
      <button className="btn btn-ink btn-sm" onClick={accept}>Хорошо</button>
    </div>
  );
}

// ==== SCREENS ====

function HomeScreen({ navigate }) {
  const featured = COFFEES[0];
  return (
    <React.Fragment>
      <section className="heroPhoto">
        <div className="hero-scrim"></div>
        <div className="hero-top">
          <span>Ростерия · Москва</span>
          <span>est. 2020</span>
        </div>
        <div className="hero-content">
          <div className="eyebrow light">Спешелти-кофе · свежая обжарка</div>
          <h1 className="hero-big">
            Профиль<br/>
            <span className="serif-em">природы</span><br/>
            в чашке
          </h1>
          <div className="hero-actions">
            <button className="btn btn-primary btn-lg" onClick={() => navigate("catalog")}>Смотреть каталог</button>
            <button className="btn hero-btn-ghost btn-lg" onClick={() => navigate("wholesale")}>Кофейням →</button>
          </div>
        </div>
      </section>

      <MarqueeStrip />

      <section className="section">
        <div className="eyebrow">Каталог · {COFFEES.length} позиций</div>
        <h2 className="h2">Свежеобжаренный кофе</h2>
        <p className="lede" style={{marginTop: 16}}>Каждую неделю мы обжариваем небольшие партии зерна из Эфиопии, Бразилии, Колумбии, Коста-Рики и Уганды. Все лоты — specialty grade 85+.</p>
        <div style={{marginTop: 32}}>
          <button className="btn btn-primary" onClick={() => navigate("catalog")}>Весь каталог →</button>
        </div>
      </section>

      <section className="section">
        <div className="eyebrow">О бренде</div>
        <h2 className="h2">Обжариваем кофе небольшими партиями</h2>
        <p className="lede" style={{marginTop: 16}}>Profile Coffee — небольшая ростерия в Москве. Мы обжариваем кофе для дома, для кофеен и под чужие бренды, и каждую партию пробуем сами.</p>
        <div style={{marginTop: 32}}>
          <button className="btn btn-ghost" onClick={() => navigate("about")}>Наша история →</button>
        </div>
      </section>

      <section className="section">
        <div className="eyebrow">Журнал</div>
        <h2 className="h2">Пишем о кофе</h2>
        <div className="posts" style={{marginTop: 32}}>
          {POSTS.slice(0, 2).map(p => (
            <article key={p.slug} className="post" style={{cursor: "pointer"}} onClick={() => navigate("blog/" + p.slug)}>
              <div className={"cover alt-" + p.cover}>
                <div className="swatch">{p.tag}</div>
              </div>
              <div className="tag">{p.tag}</div>
              <div className="tt">{p.title}</div>
              <div className="meta">{p.date} · {p.read}</div>
            </article>
          ))}
        </div>
        <div style={{marginTop: 32}}>
          <button className="btn btn-ghost" onClick={() => navigate("blog")}>Все статьи →</button>
        </div>
      </section>
    </React.Fragment>
  );
}

function CatalogScreen({ navigate }) {
  const [filter, setFilter] = useState("all");
  const categories = ["all", ...new Set(COFFEES.map(c => c.category))];
  const filtered = filter === "all" ? COFFEES : COFFEES.filter(c => c.category === filter);

  return (
    <React.Fragment>
      <section className="section tight">
        <div className="eyebrow">Каталог</div>
        <h1 className="h1">Кофе свежей обжарки</h1>
        <p className="lede" style={{marginTop: 16}}>{COFFEES.length} позиций · обжарка каждый вторник и пятница</p>
      </section>

      <section className="catalog">
        <div className="catalog-head">
          <div className="filters">
            {categories.map(cat => (
              <button key={cat} className={"filter" + (filter === cat ? " is-active" : "")} onClick={() => setFilter(cat)}>
                {cat === "all" ? "Все" : cat}
              </button>
            ))}
          </div>
          <span className="mono" style={{color: "var(--muted)", fontSize: 12}}>{filtered.length} позиций</span>
        </div>

        <div className="grid">
          {filtered.map(coffee => (
            <article key={coffee.id} className="card" onClick={() => navigate("product/" + coffee.id)}>
              <div className={"card-thumb tone-" + coffee.tone}>
                <div className="bag-mini">
                  <div>
                    <div className="b-no">{coffee.num}</div>
                    <div className="b-name">{coffee.name}</div>
                  </div>
                  <div>
                    <div style={{fontSize: 9, color: "var(--muted)"}}>{coffee.weight}</div>
                  </div>
                </div>
              </div>
              <div className="card-meta">
                <div className="row1">
                  <span className="name">{coffee.name}</span>
                  <span className="price">{coffee.price.toLocaleString()} ₽</span>
                </div>
                <div className="origin">{coffee.sub}</div>
                <div className="notes">{coffee.notes.join(" · ")}</div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </React.Fragment>
  );
}

function ProductScreen({ id, navigate }) {
  const coffee = COFFEES.find(c => c.id === id) || COFFEES[0];
  const [grind, setGrind] = useState("whole");
  const [weight, setWeight] = useState("1000");

  const weightMult = weight === "2000" ? 1.9 : 1;
  const price = Math.round(coffee.price * weightMult);

  return (
    <React.Fragment>
      <section className="pdp">
        <div className="pdp-image">
          <div className="label-top">{coffee.num}</div>
          <div className="label-top r">score {coffee.score}</div>
          <div className="bag">
            <div className="bag-top">
              <div className="b-no">{coffee.num} · {coffee.score}</div>
              <div className="b-name">{coffee.name}</div>
              <div className="b-origin">{coffee.sub}</div>
              <div className="b-origin">{coffee.country} · {coffee.region}</div>
            </div>
            <div className="bag-mid">
              <div className="note">{coffee.notes.join(" · ")}</div>
              <div className="note">{coffee.process} · {coffee.roast.split(",")[0]}</div>
            </div>
            <div className="bag-bot">
              масса нетто
              <b>{coffee.weight}</b>
            </div>
          </div>
          <div className="label-bot">{coffee.farm}</div>
          <div className="label-bot r">{coffee.altitude}</div>
        </div>

        <div className="pdp-info">
          <div className="crumb">
            <a href="#" onClick={(e) => {e.preventDefault(); navigate("catalog");}}>← Каталог</a>
          </div>
          <h1>{coffee.name}</h1>
          <p className="lede">{coffee.desc}</p>

          <div className="price-row">
            <span className="price">{price.toLocaleString()} ₽</span>
            <small>{weight === "2000" ? "2 кг" : "1 кг"}</small>
          </div>

          <div className="opt-group">
            <div className="lbl">Помол</div>
            <div className="opts">
              {window.GRIND_OPTIONS.map(g => (
                <button key={g.id} className={"opt" + (grind === g.id ? " is-active" : "")} onClick={() => setGrind(g.id)}>
                  {g.label}
                </button>
              ))}
            </div>
          </div>

          <div className="opt-group">
            <div className="lbl">Вес</div>
            <div className="opts">
              {window.WEIGHT_OPTIONS.map(w => (
                <button key={w.id} className={"opt" + (weight === w.id ? " is-active" : "")} onClick={() => setWeight(w.id)}>
                  {w.label}
                </button>
              ))}
            </div>
          </div>

          <div className="opt-group">
            <div className="lbl">Профиль вкуса</div>
            <div className="profile-chart">
              {Object.entries(coffee.profile).map(([key, val]) => (
                <React.Fragment key={key}>
                  <span>{key === "acidity" ? "Кислотность" : key === "sweetness" ? "Сладость" : key === "body" ? "Тело" : "Горечь"}</span>
                  <div className="bar"><div className="bar-fill" style={{width: (val * 20) + "%"}}></div></div>
                  <span className="val">{val}</span>
                </React.Fragment>
              ))}
            </div>
          </div>

          <table className="pdp-spec-table">
            <tbody>
              <tr><td>Регион</td><td>{coffee.region}</td></tr>
              <tr><td>Ферма</td><td>{coffee.farm}</td></tr>
              <tr><td>Высота</td><td>{coffee.altitude}</td></tr>
              <tr><td>Сорт</td><td>{coffee.variety}</td></tr>
              <tr><td>Обработка</td><td>{coffee.process}</td></tr>
              <tr><td>Обжарка</td><td>{coffee.roast}</td></tr>
              <tr><td>Метод</td><td>{coffee.method}</td></tr>
            </tbody>
          </table>

          <div style={{display: "flex", gap: 12, marginTop: 8}}>
            <a className="btn btn-primary btn-lg" href="https://www.ozon.ru/seller/profile/" target="_blank" rel="noopener" style={{flex: 1}}>Купить на OZON ↗</a>
            <a className="btn btn-ghost btn-lg" href="https://www.wildberries.ru/brands/profile/kofe-zernovoy" target="_blank" rel="noopener">WB ↗</a>
          </div>
        </div>
      </section>
    </React.Fragment>
  );
}

function AboutScreen({ navigate }) {
  return (
    <React.Fragment>
      <section className="section tight">
        <div className="eyebrow">О бренде</div>
        <h1 className="h1">Профиль природы в чашке</h1>
        <p className="lede" style={{marginTop: 16}}>
          Profile Coffee — небольшая ростерия в Москве. Мы обжариваем кофе для дома, 
          для кофеен и под чужие бренды, и каждую партию пробуем сами.
        </p>
      </section>

      <section className="section">
        <div className="eyebrow">Во что мы верим</div>
        <div className="split thirds" style={{marginTop: 24}}>
          <div className="fact">
            <div className="big-num">01</div>
            <h3 className="h3" style={{marginTop: 8}}>Свежесть — это дата</h3>
            <p style={{marginTop: 8, color: "var(--ink-2)"}}>На каждой пачке — дата обжарки. Никакого «годен до конца года».</p>
          </div>
          <div className="fact">
            <div className="big-num">02</div>
            <h3 className="h3" style={{marginTop: 8}}>Режим под зерно</h3>
            <p style={{marginTop: 8, color: "var(--ink-2)"}}>Нет «универсального» вкуса. Под каждое зерно мы подбираем свой режим обжарки.</p>
          </div>
          <div className="fact">
            <div className="big-num">03</div>
            <h3 className="h3" style={{marginTop: 8}}>Честный состав</h3>
            <p style={{marginTop: 8, color: "var(--ink-2)"}}>Если это смесь — мы так и пишем. Если это моносорт — значит, моносорт.</p>
          </div>
        </div>
        <div className="split thirds" style={{marginTop: 32}}>
          <div className="fact">
            <div className="big-num">04</div>
            <h3 className="h3" style={{marginTop: 8}}>Пробуем каждую партию</h3>
            <p style={{marginTop: 8, color: "var(--ink-2)"}}>Перед отправкой мы дегустируем кофе. Не понравилось нам — не уедет к вам.</p>
          </div>
          <div className="fact">
            <div className="big-num">05</div>
            <h3 className="h3" style={{marginTop: 8}}>Помол под вас</h3>
            <p style={{marginTop: 8, color: "var(--ink-2)"}}>Смелем под ваш способ заваривания: от эспрессо до френч-пресса.</p>
          </div>
          <div className="fact">
            <div className="big-num">06</div>
            <h3 className="h3" style={{marginTop: 8}}>Всегда на связи</h3>
            <p style={{marginTop: 8, color: "var(--ink-2)"}}>Подскажем, какой кофе выбрать и как его лучше приготовить.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="eyebrow">История</div>
        <div className="timeline" style={{marginTop: 24}}>
          {TIMELINE.map(t => (
            <div key={t.y} className="timeline-item">
              <div className="y">{t.y}</div>
              <div className="ev">
                <b>{t.b}</b>
                {t.t}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="eyebrow">Команда</div>
        <div className="team-grid" style={{marginTop: 24}}>
          {TEAM.map(m => (
            <div key={m.nm} className="team-card">
              <div className="ph"><span>{m.ph}</span></div>
              <div className="nm">{m.nm}</div>
              <div className="role">{m.role}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="eyebrow">Курсы</div>
        <div className="courses" style={{marginTop: 24}}>
          {COURSES.map(c => (
            <div key={c.name} className="course">
              <div className="lvl">{c.level}</div>
              <div className="nm">{c.name}</div>
              <div className="row"><span>{c.days}</span><span>{c.hours}</span></div>
              <p>{c.desc}</p>
              <div className="price">{c.price}</div>
            </div>
          ))}
        </div>
      </section>
    </React.Fragment>
  );
}

function WholesaleScreen({ navigate }) {
  return (
    <React.Fragment>
      <section className="section tight">
        <div className="eyebrow">Оптовым клиентам</div>
        <h1 className="h1">Кофейням и бизнесу</h1>
        <p className="lede" style={{marginTop: 16}}>
          Поставляем кофе свежей обжарки кофейням, ресторанам и офисам. 
          Обжарка под вашим брендом (СТМ). Стабильный профиль вкуса и стабильная цена.
        </p>
      </section>

      <section className="section">
        <div className="split">
          <div>
            <div className="eyebrow">Что предлагаем</div>
            <div className="fact" style={{marginTop: 16}}>
              <div className="big-num">01</div>
              <h3 className="h3" style={{marginTop: 8}}>СТМ · собственная торговая марка</h3>
              <p style={{marginTop: 8, color: "var(--ink-2)"}}>
                Кофе под вашим брендом — обжарим, смелем, упакуем. 
                Без покупки ростера, без поиска поставщиков зерна, без головной боли с пищевыми сертификациями.
              </p>
            </div>
            <div className="fact" style={{marginTop: 24}}>
              <div className="big-num">02</div>
              <h3 className="h3" style={{marginTop: 8}}>Стабильный профиль</h3>
              <p style={{marginTop: 8, color: "var(--ink-2)"}}>
                Мы фиксируем профиль обжарки для каждого сорта. 
                Ваша бразилия будет вкусить одинаково из недели в неделю.
              </p>
            </div>
            <div className="fact" style={{marginTop: 24}}>
              <div className="big-num">03</div>
              <h3 className="h3" style={{marginTop: 8}}>Обучение бариста</h3>
              <p style={{marginTop: 8, color: "var(--ink-2)"}}>
                Проводим обучение для вашей команды: эспрессо, молоко, альтернатива, сенсорика.
              </p>
            </div>
          </div>
          <div>
            <div className="eyebrow">Условия</div>
            <div style={{marginTop: 16, display: "flex", flexDirection: "column", gap: 12}}>
              <div className="contact-card">
                <h3>Старт</h3>
                <div className="line"><b>Минимальный заказ</b>5 кг</div>
                <div className="line"><b>Цена</b>от 1 800 ₽/кг</div>
                <div className="line"><b>Доставка</b>по Москве — бесплатно от 10 кг</div>
              </div>
              <div className="contact-card">
                <h3>Регулярным клиентам</h3>
                <div className="line"><b>Скидка</b>5–15% в зависимости от объёма</div>
                <div className="line"><b>Обжарка</b>под заказ, каждый вторник и пятница</div>
                <div className="line"><b>Персональный менеджер</b>да</div>
              </div>
            </div>
          </div>
        </div>
        <div className="stm-cta">
          <div>
            <h3 className="h3">Обсудить сотрудничество</h3>
            <p style={{marginTop: 8, color: "var(--ink-2)"}}>Напишите нам — расскажем про условия, пришлём образцы на дегустацию.</p>
          </div>
          <div style={{display: "flex", gap: 12, flexWrap: "wrap"}}>
            <a className="btn btn-primary" href="mailto:info@example.ru">info@example.ru</a>
            <a className="btn btn-ghost" href="tel:+7XXXXXXXXXX">+7 XXX XXX-XX-XX</a>
          </div>
        </div>
      </section>
    </React.Fragment>
  );
}

function ContactsScreen({ navigate }) {
  return (
    <React.Fragment>
      <section className="section tight">
        <div className="eyebrow">Контакты</div>
        <h1 className="h1">Приезжайте, пишите, звоните</h1>
      </section>

      <section className="section">
        <div className="contact-grid">
          <div className="contact-card">
            <h3>Шоурум</h3>
            <div className="line"><b>Адрес</b>Москва, ул. Примерная, 1 ()</div>
            <div className="line"><b>Режим</b>Пн–Пт 9:00–19:00, Сб 11:00–17:00</div>
            <div className="line"><b>Телефон</b><a href="tel:+7XXXXXXXXXX">+7 XXX XXX-XX-XX</a></div>
            <div className="line"><b>Email</b><a href="mailto:info@example.ru">info@example.ru</a></div>
            <div className="line"><b>Telegram</b><a href="https://t.me/example_coffee" target="_blank" rel="noopener">@example_coffee</a></div>
          </div>
          <div className="contact-card">
            <h3>Купить онлайн</h3>
            <div className="line"><b>OZON</b><a href="https://www.ozon.ru/seller/profile/" target="_blank" rel="noopener">продавец Profile ↗</a></div>
            <div className="line"><b>Wildberries</b><a href="https://www.wildberries.ru/brands/profile/kofe-zernovoy" target="_blank" rel="noopener">бренд Profile ↗</a></div>
            <div className="line"><b>Доставка</b>по России, 1–3 дня</div>
            <div className="line"><b>Бесплатно</b>от 2 500 ₽</div>
          </div>
        </div>

        <div className="map-card">
          <div className="map-canvas">
            <svg className="map-svg" viewBox="0 0 800 350" preserveAspectRatio="xMidYMid slice">
              <rect width="800" height="350" fill="var(--bg-2)"/>
              <g stroke="var(--line-soft)" strokeWidth="1">
                <line x1="0" y1="70" x2="800" y2="70"/>
                <line x1="0" y1="140" x2="800" y2="140"/>
                <line x1="0" y1="210" x2="800" y2="210"/>
                <line x1="0" y1="280" x2="800" y2="280"/>
                <line x1="100" y1="0" x2="100" y2="350"/>
                <line x1="200" y1="0" x2="200" y2="350"/>
                <line x1="300" y1="0" x2="300" y2="350"/>
                <line x1="400" y1="0" x2="400" y2="350"/>
                <line x1="500" y1="0" x2="500" y2="350"/>
                <line x1="600" y1="0" x2="600" y2="350"/>
                <line x1="700" y1="0" x2="700" y2="350"/>
              </g>
              <path d="M 0 175 Q 200 150 400 175 T 800 175" stroke="var(--accent)" strokeWidth="3" fill="none" opacity="0.3"/>
              <path d="M 300 0 Q 320 175 300 350" stroke="var(--accent)" strokeWidth="2" fill="none" opacity="0.2"/>
            </svg>
            <div className="map-pin-wrap">
              <div className="map-pin-label">
                <div style={{fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.08em"}}>Шоурум</div>
                <div style={{fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 16}}>ул. Примерная, 1</div>
              </div>
              <div className="map-pin-dot"></div>
              <div className="map-pin-pulse"></div>
            </div>
            <a className="map-cta" href="https://yandex.ru/maps/?text=Москва, ул. Примерная, 1" target="_blank" rel="noopener">
              <span style={{fontFamily: "var(--font-mono)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em"}}>Открыть в картах</span>
              <span>↗</span>
            </a>
          </div>
        </div>
      </section>
    </React.Fragment>
  );
}

function BlogScreen({ navigate }) {
  return (
    <React.Fragment>
      <section className="section tight">
        <div className="eyebrow">Журнал</div>
        <h1 className="h1">Пишем о кофе</h1>
      </section>
      <section className="section" style={{paddingTop: 0}}>
        <div className="posts">
          {POSTS.map(p => (
            <article key={p.slug} className="post" style={{cursor: "pointer"}} onClick={() => navigate("blog/" + p.slug)}>
              <div className={"cover alt-" + p.cover}>
                <div className="swatch">{p.tag}</div>
              </div>
              <div className="tag">{p.tag}</div>
              <div className="tt">{p.title}</div>
              <div className="meta">{p.date} · {p.read}</div>
            </article>
          ))}
        </div>
      </section>
    </React.Fragment>
  );
}

function BlogPostScreen({ slug, navigate }) {
  const post = POSTS.find(p => p.slug === slug) || POSTS[0];
  return (
    <React.Fragment>
      <section className="section tight">
        <div className="crumb" style={{marginBottom: 16}}>
          <a href="#" onClick={(e) => {e.preventDefault(); navigate("blog");}}>← Журнал</a>
        </div>
        <div className="eyebrow">{post.tag}</div>
        <h1 className="h1" style={{fontSize: "clamp(32px, 5vw, 56px)"}}>{post.title}</h1>
        <p className="lede" style={{marginTop: 16}}>{post.lede}</p>
        <div className="mono" style={{marginTop: 16, fontSize: 12, color: "var(--muted)"}}>{post.date} · {post.read}</div>
      </section>
      <section className="section" style={{paddingTop: 0, maxWidth: "720px"}}>
        {post.body.map((block, i) => {
          if (block[0] === "h") return <h2 key={i} className="h3" style={{marginTop: 32, marginBottom: 16}}>{block[1]}</h2>;
          return <p key={i} style={{marginBottom: 16, lineHeight: 1.7, color: "var(--ink-2)"}}>{block[1]}</p>;
        })}
        <div style={{marginTop: 48, paddingTop: 24, borderTop: "1px solid var(--line-soft)"}}>
          <a href="#" onClick={(e) => {e.preventDefault(); navigate("blog");}} style={{color: "var(--accent)"}}>← Все статьи</a>
        </div>
      </section>
    </React.Fragment>
  );
}

function DeliveryScreen({ navigate }) {
  return (
    <React.Fragment>
      <section className="section tight">
        <div className="eyebrow">Доставка</div>
        <h1 className="h1">Как мы доставляем</h1>
      </section>
      <section className="section">
        <div className="split">
          <div>
            <div className="eyebrow">Условия</div>
            <div className="fact" style={{marginTop: 16}}>
              <div className="big-num">01</div>
              <h3 className="h3" style={{marginTop: 8}}>По Москве</h3>
              <p style={{marginTop: 8, color: "var(--ink-2)"}}>Курьером за 1–2 дня. Бесплатно от 2 500 ₽, иначе — 350 ₽.</p>
            </div>
            <div className="fact" style={{marginTop: 24}}>
              <div className="big-num">02</div>
              <h3 className="h3" style={{marginTop: 8}}>По России</h3>
              <p style={{marginTop: 8, color: "var(--ink-2)"}}>СДЭК или Почта России, 2–5 дней. Бесплатно от 3 500 ₽.</p>
            </div>
            <div className="fact" style={{marginTop: 24}}>
              <div className="big-num">03</div>
              <h3 className="h3" style={{marginTop: 8}}>Самовывоз</h3>
              <p style={{marginTop: 8, color: "var(--ink-2)"}}>Из шоурума на Варшавке. Пн–Пт 9:00–19:00, Сб 11:00–17:00.</p>
            </div>
          </div>
          <div>
            <div className="eyebrow">Обжарка под заказ</div>
            <p style={{marginTop: 16, color: "var(--ink-2)", lineHeight: 1.7}}>
              Мы не держим склад готового кофе. Каждый заказ обжариваем под него: 
              вы оформляете заказ — мы жарим в ближайший вторник или пятницу — отправляем в тот же день.
            </p>
            <p style={{marginTop: 16, color: "var(--ink-2)", lineHeight: 1.7}}>
              Так вы получаете кофе максимально свежим: с момента обжарки до вашей чашки проходит 3–7 дней.
            </p>
          </div>
        </div>
      </section>
    </React.Fragment>
  );
}

function LegalScreen({ navigate }) {
  return (
    <React.Fragment>
      <section className="section tight">
        <div className="eyebrow">Правовая информация</div>
        <h1 className="h1">Оферта · Конфиденциальность · Реквизиты</h1>
      </section>
      <section className="section" style={{maxWidth: "720px"}}>
        <h2 className="h3" style={{marginBottom: 16}}>Реквизиты</h2>
        <p style={{marginBottom: 16, color: "var(--ink-2)"}}>
          ИП Покровский Данила<br/>
          ИНН 7700000000<br/>
          ОГРНИП 320774600000000<br/>
          Москва, ул. Примерная, 1 ()
        </p>
        <h2 className="h3" style={{marginTop: 32, marginBottom: 16}}>Политика конфиденциальности</h2>
        <p style={{marginBottom: 16, color: "var(--ink-2)"}}>
          Мы собираем только те данные, которые необходимы для обработки заказа: имя, телефон, email, адрес доставки. 
          Не передаём третьим лицам, кроме служб доставки. 
          Используем Яндекс.Метрику для аналитики посещаемости.
        </p>
        <h2 className="h3" style={{marginTop: 32, marginBottom: 16}}>Публичная оферта</h2>
        <p style={{marginBottom: 16, color: "var(--ink-2)"}}>
          Оформляя заказ на сайте, вы соглашаетесь с условиями продажи. 
          Оплата производится онлайн или при получении. 
          Возврат товара надлежащего качества в течение 14 дней.
        </p>
      </section>
    </React.Fragment>
  );
}

// ==== APP ====

function App() {
  const [route, setRoute] = useState("home");
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  function navigate(r) {
    setRoute(r);
    window.scrollTo(0, 0);
  }

  let screen;
  if (route.startsWith("blog/")) {
    screen = <BlogPostScreen slug={route.slice(5)} navigate={navigate} />;
  } else if (route.startsWith("product/")) {
    screen = <ProductScreen id={route.slice(8)} navigate={navigate} />;
  } else {
    switch (route) {
      case "home": screen = <HomeScreen navigate={navigate} />; break;
      case "catalog": screen = <CatalogScreen navigate={navigate} />; break;
      case "about": screen = <AboutScreen navigate={navigate} />; break;
      case "wholesale": screen = <WholesaleScreen navigate={navigate} />; break;
      case "contacts": screen = <ContactsScreen navigate={navigate} />; break;
      case "blog": screen = <BlogScreen navigate={navigate} />; break;
      case "delivery": screen = <DeliveryScreen navigate={navigate} />; break;
      case "legal": screen = <LegalScreen navigate={navigate} />; break;
      default: screen = <HomeScreen navigate={navigate} />;
    }
  }

  return (
    <div className="app">
      <NavBar route={route} navigate={navigate} theme={theme} setTheme={setTheme} />
      <main>{screen}</main>
      <Footer navigate={navigate} />
      <CookieBanner navigate={navigate} />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
