import { useId } from "preact/hooks";

// Each palette runs from the sky to the far hills, water, and foreground.
const colors = [
  "282277 9667eb f7a0ab 6750b3 392577 1e174f",
  "0e4774 1dade0 a7ffdf 389eb8 256894 153260",
  "2543a3 628aff ffbd86 655ec9 3a388d 191a54",
  "702071 e4559f ffb282 9e468c 522774 281444",
  "133867 1d9e98 ffe097 257e84 165266 102541",
  "9c3d6c f78173 ffe8a6 b65279 783659 3a2049",
  "113973 3b8ddd 80ffda 387dc6 214895 132853",
  "362672 a76bd0 f7ccd2 905abe 4e3089 241750",
  "132052 375bc4 66f0fa 33549f 273582 131a49",
  "6f327e eb7c9a ffd99e b25f9b 673e91 32204e",
  "31307a de6684 ffbd66 a95386 522968 291946",
  "15455b 309487 e2efa0 489c86 196671 113d52",
  "194b9e 409be7 f2e7b0 3877bd 23569a 14295e",
  "5f2269 db659e ffced3 c26ca6 714494 3e2257",
  "202261 6950bc ff9b77 6e4bb2 45288a 251754",
  "1b2159 7842bd 79ebee 6853bd 3c3986 1d1946",
  "793868 f47882 ffe6b6 c56079 824268 421c4d",
  "154975 279ba6 f3da89 297883 1f496e 18234f",
  "523278 c76494 ffcb87 9a5989 633879 251947",
  "142d6f 3f6ad6 bdc6ff 484f9b 252d69 12163e",
  "323270 9562db ffb49d 7242ae 42307c 1b1949",
  "14447a 25a8bf f9ec96 4075aa 233776 161a43",
  "6e204e ef535d ffe071 c14b71 812c62 35173e",
  "163873 2f77c7 97efe9 3e64ac 293871 151f45",
  "156068 4dc398 fff6b0 26817b 175069 102647",
  "792966 e86796 ffcd93 b64f7d 743564 33173b",
  "382478 8265e8 f6adcd 5353bb 34357a 1c1e49",
  "134574 2778b0 e9deae 455c9d 283972 151c43",
  "632673 d56673 ffe06a a64778 603170 301547",
  "172671 4358d9 61f9ea 2744a2 232667 12103d",
].map((p) => p.split(" ").map((c) => "#" + c));
const titles = [
  "An hourglass in the mountains",
  "A lantern glowing in the mist",
  "An arch opening onto another landscape",
  "A spinning record",
  "A shield in the forest",
  "A gift tied with a bow",
  "A compass pointing northeast",
  "A magnifying glass and a star",
  "A lock with a private key",
  "A bowl repaired with gold",
  "A pocket watch at sunset",
  "A single feather and ink",
  "A sailboat setting out",
  "Two birds on a branch",
  "A fork in a mountain trail",
  "A gold mirror with a cracked reflection",
  "A heart on a balance scale",
  "Two arrows turning back",
  "A flag beside a target",
  "A bell with a slash",
  "Three gems forming a triangle",
  "A question inside a speech bubble",
  "An alarm clock",
  "A fishing hook and float",
  "Two drops of different sizes",
  "A heart wrapped in ribbon",
  "A castle on a cloud",
  "A bird leaving an open cage",
  "A purse of gold coins",
  "An eye on a phone",
];
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
function Star({ x, y, r = 1 }: { x: number; y: number; r?: number }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${r})`}
      stroke="none"
      fill="#fff5bd"
      d="M0-12Q1-1 9 0Q1 1 0 12Q-1 1-9 0Q-1-1 0-12"
    />
  );
}
function Landscape({ i, id }: { i: number; id: string }) {
  const [top, sky, haze, far, mid, ink] = colors[i];
  const x = i % 2 ? 109 : 398;
  const y = 55 + (i % 3) * 16;
  const pine = (n: number) => {
    const h = 32 + ((n * 71 + i * 37) % 77);
    return (
      <path
        key={n}
        transform={`translate(${n < 9 ? n * 17 : 512 - (n - 9) * 17} ${222 - h + (n % 3) * 7}) scale(${h / 95})`}
        d="M0 0L-10 30-6 28-17 52-10 49-23 74-15 70-30 98H30L15 70 23 74 10 49 17 52 6 28 10 30Z"
      />
    );
  };
  return (
    <>
      <defs>
        <linearGradient id={id + "sky"} x2="0" y2="1">
          <stop stop-color={top} />
          <stop offset=".54" stop-color={sky} />
          <stop offset=".85" stop-color={haze} />
        </linearGradient>
        <radialGradient id={id + "halo"}>
          <stop stop-color="#fff5c3" stop-opacity=".85" />
          <stop offset="1" stop-color="#ffce96" stop-opacity="0" />
        </radialGradient>
        <linearGradient id={id + "gold"} x1=".2" y1="0" x2=".6" y2="1">
          <stop stop-color="#fffad1" />
          <stop offset=".38" stop-color="#ffce5c" />
          <stop offset=".76" stop-color="#ff943e" />
          <stop offset="1" stop-color="#d65e47" />
        </linearGradient>
        <linearGradient id={id + "glass"} x2=".5" y2="1">
          <stop stop-color="#dcffff" />
          <stop offset=".34" stop-color="#76f9dc" />
          <stop offset="1" stop-color="#1682b1" />
        </linearGradient>
      </defs>
      <rect width="512" height="240" fill={`url(#${id}sky)`} />
      {range(42).map((n) => (
        <circle
          key={n}
          cx={(n * 127 + i * 27 + n * n * 13) % 510}
          cy={(n * 59 + n * n * 7) % 125}
          r={n % 4 === 0 ? 1.6 : 0.85}
          fill="#ffffffbb"
        />
      ))}
      <circle cx={x} cy={y} r={105} fill={`url(#${id}halo)`} />
      <circle cx={x} cy={y} r={i % 3 === 0 ? 29 : 39} fill="#fff2bf" />
      <g fill="#fff2da" opacity=".48" transform={`translate(${x} ${y})`}>
        <path d="M-112 14Q-105 8-77 8Q-56-14-36 11L13 14ZM-21 26Q3 25 12 20Q22 10 35 19Q60 18 68 23L107 26Z" />
      </g>
      <g transform={i % 2 ? "translate(512 0) scale(-1 1)" : ""}>
        <path
          fill={far}
          d={
            i % 3 === 1
              ? "M0 130Q60 67 126 116T270 147T430 114T520 80V240H0Z"
              : "M0 82L58 125 142 55 232 136 329 106 375 135 464 73 512 112V240H0Z"
          }
        />
        {i % 3 !== 1 && (
          <path
            fill="#f3e4ff"
            opacity=".55"
            d="M83 104L142 55 187 95 158 81 165 94 134 72 127 89 120 83ZM430 97L464 73 492 96 465 84 461 91 453 86Z"
          />
        )}
        <path
          fill={mid}
          d="M0 69L32 114 65 122 95 151 174 172 290 160 343 174 440 120 461 125 512 85V220H0Z"
        />
        <path fill={sky} d="M0 165H512V240H0Z" />
        {range(19).map((n) => (
          <path
            key={n}
            d={`M${(n * 93) % 470} ${167 + n * 3}h${15 + ((n * 19) % 58)}`}
            stroke={haze}
            stroke-width="2.5"
            opacity=".6"
            stroke-linecap="round"
          />
        ))}
        <path
          fill="none"
          stroke={ink}
          stroke-linecap="round"
          stroke-width="3"
          d="M55 56q8-1 12 6 3-9 11-9m-3-15q5 0 8 4 2-6 7-6M91 66q5 0 8 4 2-6 7-6"
        />
      </g>
      {i === 1 && (
        <g fill="#d2fff9" opacity=".45">
          <path d="M0 103Q70 126 102 111T235 136H0ZM512 126Q406 114 365 138L512 146ZM0 153H420L0 166Z" />
        </g>
      )}
      <g fill={ink}>
        {i % 3 !== 2 && i !== 12 && range(18).map(pine)}
        <path d="M0 144Q60 162 122 198Q212 182 310 198Q415 213 512 136V240H0Z" />
        {i % 3 === 2 &&
          range(12).map((n) => (
            <path
              key={n}
              transform={`translate(${n < 6 ? n * 20 : 512 - (n - 6) * 20} ${157 + (n % 6) * 7})`}
              d="M0 0q-35-32-14-50 13-9 17 22 17-28 25-16 5 18-21 44v30H0Z"
            />
          ))}
      </g>
      <path fill={mid} d="M105 240Q145 197 245 197T407 240" opacity=".75" />
      {range(22).map((n) => (
        <circle
          key={n}
          cx={n % 2 ? 12 + n * 6 : 502 - n * 6}
          cy={180 + ((n * 19) % 60)}
          r={1 + (n % 3)}
          fill={n % 3 ? haze : sky}
        />
      ))}
    </>
  );
}
function Relic({ i, id }: { i: number; id: string }) {
  const gold = `url(#${id}gold)`,
    glass = `url(#${id}glass)`,
    glow = `url(#${id}halo)`;
  const dark = "#271d4c",
    cream = "#fff0c7",
    red = "#ff6478";
  const ticks = range(12).map((n) => (
    <path
      key={n}
      transform={`rotate(${n * 30})`}
      d="M0-51v7"
      stroke-width="3"
    />
  ));
  switch (i) {
    case 0:
      return (
        <>
          <path d="M-58-70H58V70H-58Z" fill="none" stroke-width="12" />
          <path d="M-58-70V70M58-70V70" stroke={gold} stroke-width="6" />
          <path
            fill={glass}
            d="M-44-65H44Q44-20 8-4V4Q44 20 44 65H-44Q-44 20-8 4V-4Q-44-20-44-65Z"
          />
          <path
            fill={gold}
            stroke="none"
            d="M-35-41Q-5-26 35-41Q28-21 2-7V28H-2V-7Q-29-21-35-41M-39 60Q-10 31 0 34T39 60Z"
          />
          <path
            d="M-33-52q0 12 9 19m-9 74 10-13"
            fill="none"
            stroke="white"
            stroke-width="6"
          />
          {[-76, 60].map((y) => (
            <g key={y}>
              <rect x="-68" y={y} width="136" height="19" rx="8" fill={gold} />
              <path d={`M-53 ${y + 5}h45`} stroke={cream} stroke-width="3" />
            </g>
          ))}
        </>
      );
    case 1:
      return (
        <>
          <circle cy="-69" r="20" fill="none" stroke={dark} stroke-width="9" />
          <path d="M-42-34H42L49 52H-49Z" fill={gold} />
          <path
            fill="#fff4b4"
            stroke="none"
            d="M0 46Q-35 42-19 6L-16 17Q-5-2-9-24Q24-3 15 19L23 10Q32 37 0 46"
          />
          <path
            d="M-62-32L-34-49-22-65H22L34-49 62-32ZM-53 53H53L62 71H-62Z"
            fill="#454178"
          />
          <path
            d="M-59-31H59M-22-63H22M-53 51H53"
            stroke="#ffcb64"
            stroke-width="6"
          />
          <path
            d="M-42-27L-51 49M42-27L51 49M-22-27L-30 49M22-27L30 49"
            stroke-width="6"
          />
          <circle r="80" fill={glow} stroke="none" />
        </>
      );
    case 2:
      return (
        <>
          <path d="M-75 79V-8A75 75 0 0 1 75-8V79Z" fill={gold} />
          <path d="M-55 71V-9A55 55 0 0 1 55-9V71Z" fill="#372979" />
          <path
            fill="#d4fbff"
            stroke="none"
            d="M10-44a26 26 0 1 0 30 30Q3-8 10-44"
          />
          <path
            d="M-52 15L-19 33 12 14 53 39V71H-52Z"
            fill="#a87aff"
            stroke="none"
          />
          <path fill={glass} d="M-53 65Q-18 25 21 47L53 32V73H-53Z" />
          <path
            d="M-86 73H86V88H-86ZM-82-9H-49V2H-82ZM49-9H82V2H49Z"
            fill={gold}
          />
          <Star x={-23} y={-13} />
        </>
      );
    case 3:
      return (
        <g transform="rotate(-16)">
          <circle r="78" fill="#241938" />
          {[69, 62, 54, 46].map((r) => (
            <circle
              key={r}
              r={r}
              fill="none"
              stroke="#544775"
              stroke-width="2"
            />
          ))}
          <path
            fill="#ad9df6"
            opacity=".45"
            stroke="none"
            d="M0 0L-62-43Q-41-71-15-73ZM0 0L62 43Q41 71 15 73Z"
          />
          <circle r="34" fill={red} />
          <circle r="14" fill={gold} />
          <circle r="4" fill="white" />
          <path
            d="M76-62V13L45 44"
            fill="none"
            stroke={cream}
            stroke-width="10"
          />
          <circle cx="76" cy="-62" r="14" fill={gold} />
          <path d="M54 26l13 13-24 23-14-15Z" fill={glass} />
        </g>
      );
    case 4:
      return (
        <>
          <path
            fill={gold}
            d="M0-84Q33-58 72-57Q76 48 0 86Q-76 48-72-57Q-33-58 0-84Z"
          />
          <path
            fill={glass}
            d="M0-64Q24-45 54-43Q57 31 0 65Q-57 31-54-43Q-24-45 0-64Z"
          />
          <path
            stroke="none"
            fill="#107593"
            d="M0-60Q26-42 51-41Q54 28 0 61Z"
          />
          <path
            fill={cream}
            d="M0-40L12-10 34 0 12 11 0 40-12 11-34 0-12-10Z"
          />
        </>
      );
    case 5:
      return (
        <g transform="rotate(-7)">
          <rect x="-66" y="-20" width="132" height="90" rx="8" fill="#f75167" />
          <rect x="-76" y="-42" width="152" height="34" rx="7" fill="#ff8892" />
          <path d="M-12-43H12V70H-12Z" fill={gold} />
          <path
            fill={gold}
            d="M0-42Q-75-29-55-71Q-24-97 0-42Q26-98 56-71Q74-31 0-42Z"
          />
          <circle cy="-47" r="16" fill={cream} />
        </g>
      );
    case 6:
    case 10:
      return (
        <>
          <circle
            cy="-77"
            r="15"
            fill="none"
            stroke="#ffca68"
            stroke-width="9"
          />
          <circle r="73" fill={gold} />
          <circle r="58" fill={i === 6 ? "#263270" : cream} />
          <g stroke={i === 6 ? cream : dark}>{ticks}</g>
          {i === 6 ? (
            <g transform="rotate(32)">
              <path d="M0-56L15 0H-15Z" fill={red} />
              <path d="M0 56L15 0H-15Z" fill={glass} />
            </g>
          ) : (
            <path d="M-24-13L0 0 21-34" fill="none" stroke-width="8" />
          )}
          <circle r="8" fill={gold} />
        </>
      );
    case 7:
      return (
        <>
          <path d="M13 18L69 74" stroke-width="32" />
          <path d="M13 18L69 74" stroke="#e97746" stroke-width="20" />
          <circle cx="-16" cy="-19" r="61" fill={gold} />
          <circle cx="-16" cy="-19" r="48" fill={glass} />
          <path
            d="M-51-23Q-47-49-24-54"
            fill="none"
            stroke="white"
            stroke-width="7"
          />
          <Star x={-10} y={-13} r={2.8} />
        </>
      );
    case 8:
      return (
        <>
          <path
            d="M-38 0V-39A38 38 0 0 1 38-39V0"
            fill="none"
            stroke-width="27"
          />
          <path
            d="M-38 0V-39A38 38 0 0 1 38-39V0"
            fill="none"
            stroke="#c5e1fc"
            stroke-width="17"
          />
          <rect x="-65" y="-19" width="130" height="95" rx="20" fill={gold} />
          <path d="M-50 1H-29M-50 10H-40" stroke={cream} stroke-width="5" />
          <path d="M-6 30a15 15 0 1 1 12 0l6 20h-24Z" fill={dark} />
        </>
      );
    case 9:
      return (
        <>
          <path d="M-27 56H27V72H-27Z" fill={gold} />
          <path d="M-88-32Q-75 58 0 61Q75 58 88-32Z" fill={glass} />
          <ellipse cy="-32" rx="88" ry="22" fill="#387a9f" />
          <path
            d="M-21-11L-9 11-24 28-2 57M-9 11L23 18 42-12M23 18L38 44"
            fill="none"
            stroke="#ffe483"
            stroke-width="7"
          />
          <path d="M-58-2L-46 17" stroke="white" stroke-width="6" />
          <Star x={-21} y={-15} r={1.4} />
        </>
      );
    case 11:
      return (
        <>
          <path fill="#3c327c" d="M-68 70V36L-52 25V9H-9V25L5 39V70Z" />
          <rect x="-59" y="6" width="58" height="15" rx="6" fill={gold} />
          <path
            fill={glass}
            d="M-24 1Q-6-103 83-85L66-47 49-39 64-37 47-16 26-11 38-6Q11 9-24 1Z"
          />
          <path d="M-29 11L51-65" stroke="#fff1b2" stroke-width="5" />
          <Star x={-30} y={46} />
        </>
      );
    case 12:
      return (
        <>
          <path d="M0-85V47" stroke-width="8" />
          <path d="M-7-68L-80 27H-7Z" fill={cream} />
          <path d="M8-58Q62-18 72 27H8Z" fill="#ff8669" />
          <path fill={red} d="M0-86L43-72 0-59Z" />
          <path d="M-91 39H92L63 70H-61Z" fill={gold} />
          <path
            d="M-110 69Q-92 81-71 69T-31 69T9 69T49 69T89 69T129 69"
            stroke="#9ef7ff"
            stroke-width="8"
            fill="none"
          />
        </>
      );
    case 13:
      return (
        <>
          <path d="M-108 53Q-48 40 95 59" stroke="#522349" stroke-width="12" />
          {[1, -1].map((n) => (
            <g key={n} transform={`scale(${n} 1)`}>
              <path d="M-57 24L-105 43-58-17Z" fill={dark} />
              <path
                d="M-83-15A36 36 0 1 1-11-15V21Q-13 57-55 42Q-83 33-83-15Z"
                fill={n === 1 ? glass : red}
              />
              <path d="M-40 5Q-71-11-77 22Q-42 41-40 5" fill={cream} />
              <circle cx="-31" cy="-18" r="5" fill={dark} />
              <path d="M-13-15L0-10-13-5" fill={gold} />
            </g>
          ))}
          <path d="M0-36C-48-60-15-91 0-69C15-91 48-60 0-36" fill={red} />
        </>
      );
    case 15:
      return (
        <g transform="rotate(15)">
          <rect x="-10" y="12" width="20" height="78" rx="8" fill={gold} />
          <ellipse cy="-19" rx="60" ry="71" fill={gold} />
          <ellipse cy="-19" rx="48" ry="59" fill={glass} />
          <path d="M-8-76L13-34 -8-21 17 35M-8-21L-47-10" fill="none" />
          <Star x={-23} y={-45} />
        </g>
      );
    case 16:
      return (
        <>
          <path d="M-48 73H48L10 48V-55H-10V48Z" fill={gold} />
          <path d="M-76-40L-105 27H-47ZM76-65L47 2H105Z" fill="none" />
          <path d="M-90-43L88-73 90-60 -90-30Z" fill={gold} />
          <circle cy="-51" r="13" fill={glass} />
          <path
            d="M-112 25H-40Q-76 85-112 25M40 1H112Q76 61 40 1"
            fill={gold}
          />
          <path d="M-76 22C-128-12-85-32-76-14C-67-32-24-12-76 22" fill={red} />
        </>
      );
    case 17:
      return (
        <>
          {[0, 180].map((a) => (
            <path
              key={a}
              transform={`rotate(${a})`}
              d="M-80 8A80 80 0 0 1 43-66L57-82 68-22 8-24 23-43A49 49 0 0 0-49 8Z"
              fill={a ? glass : gold}
            />
          ))}
          <Star x={0} y={0} r={2} />
        </>
      );
    case 18:
      return (
        <>
          <path d="M37 78V-80H48V78Z" fill={gold} />
          <path d="M48-75L112-52 48-31Z" fill={red} />
          {[68, 51, 34, 17].map((r, n) => (
            <circle key={r} cx="-28" cy="8" r={r} fill={n % 2 ? red : cream} />
          ))}
          <path d="M-28 8L20-53M2-32V-58L26-81V-55H50L26-32Z" fill={gold} />
        </>
      );
    case 19:
      return (
        <>
          <circle cy="55" r="21" fill={gold} />
          <circle cy="-65" r="16" fill={cream} />
          <path
            d="M-70 48Q-50 24-50-12A50 50 0 0 1 50-12Q50 24 70 48Z"
            fill={gold}
          />
          <rect x="-75" y="39" width="150" height="18" rx="9" fill={cream} />
          <rect
            x="-10"
            y="-99"
            width="20"
            height="198"
            rx="10"
            transform="rotate(45)"
            fill={red}
          />
        </>
      );
    case 20:
      return (
        <>
          <path d="M0-67L-79 54H79Z" fill="none" stroke-width="14" />
          <path
            d="M0-67L-79 54H79Z"
            fill="none"
            stroke={gold}
            stroke-width="6"
          />
          {[
            [0, -63],
            [-76, 54],
            [76, 54],
          ].map(([x, y], n) => (
            <g key={n} transform={`translate(${x} ${y})`}>
              <circle r="30" fill={[red, glass, gold][n]} />
              <Star x={-5} y={-6} />
            </g>
          ))}
        </>
      );
    case 21:
      return (
        <>
          <path
            d="M-39 49Q-90 31-90-12A90 69 0 1 1 12 57L-50 85Z"
            fill={glass}
          />
          <path
            d="M-24-29C-24-66 39-55 20-21Q0-8 0 2"
            fill="none"
            stroke-width="14"
          />
          <circle cy="25" r="7" fill={dark} />
        </>
      );
    case 22:
      return (
        <>
          <path
            d="M-60-30Q-109-46-67-78Q-43-95-26-52M60-30Q109-46 67-78Q43-95 26-52M-38 49L-55 77H-38L-22 60M38 49L55 77H38L22 60"
            fill={red}
          />
          <circle r="68" fill={gold} />
          <circle r="56" fill={cream} />
          {ticks}
          <path d="M0-36V0L29 17" stroke-width="8" fill="none" />
          <circle r="7" fill={red} />
        </>
      );
    case 23:
      return (
        <>
          <path
            d="M-46-90V-20Q-46 22 17-28V41C17 93-64 93-64 35"
            stroke-width="9"
            fill="none"
          />
          <path d="M-72 47L-66 11-42 43Z" fill={gold} />
          <circle cx="-46" cy="-33" r="35" fill={cream} />
          <path d="M-81-33A35 35 0 0 1-11-33Z" fill={red} />
          <circle cx="17" cy="-32" r="11" fill={gold} />
          <Star x={54} y={14} />
        </>
      );
    case 24:
      return (
        <>
          {[1, 0.53].map((a, n) => (
            <g
              key={a}
              transform={`translate(${n ? 62 : -32} ${n ? 33 : 0}) scale(${a})`}
            >
              <path
                d="M0-83C-15-52-63-13-57 26C-46 96 46 96 57 26C63-13 15-52 0-83Z"
                fill={n ? gold : glass}
              />
              <Star x={-20} y={10} r={1.6} />
            </g>
          ))}
        </>
      );
    case 25:
      return (
        <>
          <path d="M0 80C-180-34-41-116 0-51C41-116 180-34 0 80Z" fill={red} />
          <path
            d="M-8-45H8V-14H81L72 6H8V73L0 80-8 73V6H-72L-81-14H-8Z"
            fill={gold}
          />
          <path d="M0-6C-66-75-72 39 0 1C72 39 66-75 0-6Z" fill={gold} />
          <circle cy="-4" r="12" fill={cream} />
        </>
      );
    case 26:
      return (
        <>
          {[-55, 55, 0].map((x) => (
            <g key={x} transform={`translate(${x} ${x ? 0 : -34})`}>
              <path d="M-23 59V-11H23V59" fill={cream} />
              <path d="M-33-10L0-56 33-10Z" fill={red} />
              <rect x="-5" width="10" height="22" rx="5" fill={dark} />
            </g>
          ))}
          <path
            d="M-76 75C-131 73-102 21-69 39Q-52 3-18 29Q20-13 52 33C105 4 131 75 78 75Z"
            fill={glass}
          />
        </>
      );
    case 27:
      return (
        <>
          <path
            d="M-83 62V-10A53 53 0 0 1 23-10M-30-63V62M-58-53V62M-83-10H23"
            fill="none"
            stroke-width="8"
            stroke={gold}
          />
          <rect x="-95" y="58" width="131" height="19" rx="8" fill={gold} />
          <path
            d="M-1 26Q22 26 38-15Q77-52 88-15L105-9 85-3Q68 46-1 26"
            fill={cream}
          />
          <path d="M49 10Q-6 10 5-44Q51-28 49 10" fill={glass} />
          <circle cx="71" cy="-15" r="3" fill={dark} />
        </>
      );
    case 28:
      return (
        <>
          <path
            d="M-32-37L-53-77Q-27-67 0-84L42-72 28-37C109 21 75 83 0 75C-75 83-109 21-32-37Z"
            fill="#b075db"
          />
          <rect x="-42" y="-44" width="82" height="14" rx="7" fill={gold} />
          {[0, 60].map((x) => (
            <g key={x} transform={`translate(${x} ${x ? 48 : 13})`}>
              <circle r="33" fill={gold} />
              <circle r="23" fill="none" stroke="#b86931" />
              <Star x={0} y={0} r={1.4} />
            </g>
          ))}
        </>
      );
    case 29:
      return (
        <>
          <rect x="-49" y="-87" width="98" height="174" rx="16" fill={dark} />
          <rect x="-42" y="-78" width="84" height="138" rx="10" fill={glass} />
          <circle cy="73" r="6" fill={cream} />
          <path d="M-88-8Q0-98 88-8Q0 82-88-8Z" fill={cream} />
          <circle cy="-8" r="38" fill={gold} />
          <circle cy="-8" r="22" fill={dark} />
          <Star x={-10} y={-19} />
        </>
      );
    default:
      return (
        <>
          <path d="M-10-85H10V88H-10Z" fill="#ae613c" />
          <path d="M-63-70H67L92-47 67-22H-63Z" fill={gold} />
          <path d="M64-10H-66L-92 14-66 37H64Z" fill={glass} />
          <path
            d="M-38-46H46L35-57M46-46L35-35M38 13H-46L-35 2M-46 13L-35 24"
            fill="none"
            stroke-width="6"
          />
        </>
      );
  }
}
export function Art({ i, story = false }: { i: number; story?: boolean }) {
  const id = "land" + useId().replace(/\W/g, "");
  return (
    <svg
      class="art"
      role="img"
      aria-label={story ? "Pip and a fox beside the lake" : titles[i]}
      viewBox="0 0 512 240"
      preserveAspectRatio="xMidYMid slice"
    >
      <Landscape i={i} id={id} />
      <ellipse cx="256" cy="210" rx="99" ry="12" fill="#130f39" opacity=".55" />
      <g
        transform={
          story ? "translate(254 174) scale(.43)" : "translate(256 117)"
        }
        stroke="#23183f"
        stroke-linejoin="round"
        stroke-linecap="round"
        stroke-width="5"
      >
        <circle r="137" fill={`url(#${id}halo)`} stroke="none" />
        <Relic i={i} id={id} />
        <Star x={-105} y={-38} r={1.25} />
        <Star x={87} y={-76} />
        <Star x={110} y={36} r={1.6} />
        <Star x={-95} y={50} r={0.8} />
      </g>
      {story && (
        <>
          <image href="./wizard.svg" x="49" y="20" width="200" height="211" />
          <image href="./fox.svg" x="292" y="38" width="184" height="188" />
        </>
      )}
    </svg>
  );
}
