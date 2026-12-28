import type { IdeaId } from './ideas'

const paper = '#fffdf4'
const gold = '#ffda54'

const sketches = {
  tanjoo: <>
    <path d="M51 59h81v56H51z" fill={paper}/>
    <path d="M58 59h67v31H58z" fill="#a0ddba"/>
    <path d="M64 89v-9h13v9m-15-9h17m-9-4q-4-3 0-6m6 6q-4-3 0-6" fill={paper}/>
    <path d="M86 88V77q0-6 6-6h14q6 0 6 6v11" fill={gold}/>
    <circle cx="99" cy="65" r="10" fill={paper}/>
    <path d="M101 64h1m-7 0h1m-5-4h18" />
    <path d="M48 90h87v22H48z" fill="#43b880"/>
    <path d="M43 88h97v6H43z" fill={paper}/>
    <circle cx="61" cy="115" r="6" fill={paper}/><circle cx="121" cy="115" r="6" fill={paper}/>
    <path d="M43 48l10-19h77l10 19v5q-8 13-16 0-8 13-16 0-8 13-16 0-8 13-16 0-8 13-16 0-9 13-17 0Z" fill={paper}/>
    <path d="M43 48l10-19h13l-6 19v5q-9 13-17 0ZM76 48l2-19h14v24q-8 13-16 0ZM108 48l-3-19h13l6 19v5q-8 13-16 0Z" fill="#39ba82"/>
    <path d="M43 48h97" />
    <g transform="rotate(12 139 91)">
      <path d="M116 73h47v13a5 5 0 0 0 0 10v13h-47V96a5 5 0 0 0 0-10Z" fill={gold}/>
      <path d="M125 81h29" strokeDasharray="2 4"/>
      <text x="139" y="101" fontSize="16" fontWeight="700" fontFamily="monospace" textAnchor="middle" fill="currentColor" stroke="none">028</text>
    </g>
    <path d="M32 52h-8m10-8-7-4m118-5 6-8"/>
  </>,
  nianjia: <>
    <g transform="rotate(-7 92 72)">
      <rect x="58" y="17" width="68" height="109" rx="12" fill="#ffac83"/>
      <rect x="63" y="22" width="58" height="99" rx="9" fill={paper}/>
      <path d="M85 27h14m-14 89h14" strokeWidth="3"/>
      <path d="M71 41h27m-27 8h17m-17 9h21M71 74h18m-18 8h27m-27 8h31m-31 8h23" strokeWidth="2.8" opacity=".58"/>
    </g>
    <path d="M122 72l27 31" strokeWidth="12"/>
    <path d="M122 72l27 31" stroke="#ff8452" strokeWidth="7"/>
    <circle cx="119" cy="56" r="29" fill={gold}/>
    <circle cx="119" cy="56" r="24" fill={paper}/>
    <path d="m102 65 8-21 8 21m-13-7h10m8-5q11-5 11 3v9m0-7q-13-1-11 5 2 5 11-1" strokeWidth="3.3"/>
    <g transform="rotate(-9 54 91)">
      <path d="M41 74h23q10 0 10 10v12q0 9-10 9h-4l-12 9v-9h-7q-10 0-10-9V84q0-10 10-10Z" fill="#ff8959"/>
      <path d="M52 98C32 85 47 77 52 86c6-9 20-1 0 12Z" fill={paper}/>
    </g>
    <path d="M33 49h10m-5-5v10m110-21 6-6m-1 15h9m-1 38h8m-4-4v8"/>
  </>,
  salesgym: <>
    <path d="M53 31h72q12 0 12 12v35q0 12-12 12H84l-22 15V90h-9q-12 0-12-12V43q0-12 12-12Z" fill={paper}/>
    <path d="M56 49h46m-46 12h66M56 73h28" strokeWidth="4"/>
    <path d="M99 61h22" stroke="#f3785c" strokeWidth="5"/>
    <path d="M98 70q2-3 5 0t5 0 5 0 5 0 5 0" stroke="#e35b47" strokeWidth="1.5"/>
    <path d="M105 83h43q10 0 10 10v12q0 10-10 10h-4v9l-15-9h-24q-11 0-11-10V93q0-10 11-10Z" fill="#6594f8"/>
    <path d="M136 102a10 10 0 1 1-2-10l2 3m-8-1 8 1 1-8" stroke={paper} strokeWidth="3"/>
    <g transform="rotate(15 139 41)">
      <path d="M134 25q5-9 10 0l14 24q5 9-5 9h-28q-10 0-5-9Z" fill={gold}/>
      <path d="M139 34v10m0 6v.5" strokeWidth="3.5"/>
    </g>
    <path d="M30 48h-7m11-8-7-5m56 59 2 5m-9 7 6 1"/>
  </>,
  ruchu: <>
    <path d="M36 57q34-9 64 6 30-15 64-6v58q-33-8-64 7-31-15-64-7Z" fill="#d28357"/>
    <path d="M42 51q34-8 58 8 24-16 58-8v57q-33-6-58 10-25-16-58-10Z" fill={paper}/>
    <path d="M100 59v59m12-49q15-8 35-7m-35 17q15-8 35-7m-35 17q15-8 35-7m-35 17 17-6" />
    <path d="M134 88l11-1v28l-6-5-5 6Z" fill="#ed7e54"/>
    <g transform="rotate(-12 73 60)">
      <rect x="51" y="29" width="46" height="62" rx="2" fill={paper}/>
      <path d="M57 35h34v41H57z" fill="#add7ed"/>
      <circle cx="80" cy="46" r="5" fill={gold}/>
      <path d="m57 65 11-12 13 13 10-7v17H57Z" fill="#8cbfa0"/>
      <path d="M61 83h12" />
    </g>
    <path d="M119 20q0 11 11 11-11 0-11 11 0-11-11-11 11 0 11-11Z" fill={gold}/>
    <path d="M35 36l-6-4m13-2-2-7m125 19 6-7"/>
  </>,
  flowfit: <>
    <g transform="rotate(-31 94 74)">
      <rect x="26" y="68" width="136" height="13" rx="4" fill={paper}/>
      <rect x="37" y="53" width="13" height="43" rx="5" fill="#97d6ed"/>
      <rect x="50" y="41" width="19" height="67" rx="6" fill="#49b9ce"/>
      <rect x="119" y="41" width="19" height="67" rx="6" fill="#49b9ce"/>
      <rect x="138" y="53" width="13" height="43" rx="5" fill="#97d6ed"/>
      <path d="M56 49v39m69-39v39" stroke={paper} strokeWidth="3"/>
      <path d="M79 73l3 4m6-4 3 4m6-4 3 4m6-4 3 4" strokeWidth="1.4"/>
    </g>
    <g transform="rotate(8 143 100)">
      <rect x="122" y="79" width="42" height="42" rx="6" fill={paper}/>
      <path d="M129 86h10v10h-10zM147 86h10v10h-10zM129 104h10v10h-10z" strokeWidth="3"/>
      <path d="M147 104h5v6h6m-11 4h1m9-11h1" strokeWidth="3"/>
    </g>
    <path d="M64 22 48 43h11l-3 13 18-22H63Z" fill={gold}/>
    <path d="M37 65l-6-4m71 44 4 7m0-16 8 3"/>
  </>,
}

export function IdeaArt({ id }: { id: IdeaId }) {
  return <svg aria-hidden viewBox="0 0 200 144" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="100" cy="72" r="56" fill="#fff" opacity=".38" stroke="none" />
    <ellipse cx="101" cy="123" rx="65" ry="5" fill="currentColor" opacity=".09" stroke="none" />
    {sketches[id]}
  </svg>
}
