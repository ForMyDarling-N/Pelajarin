// Avatar dosen Mbak You: SVG buatan sendiri, tanpa aset eksternal.
// state: 'idle' | 'thinking' | 'speaking'
export default function Avatar({state='idle',size=120}){
  return <svg className={`avatar-svg ${state}`} width={size} height={size} viewBox="0 0 200 200" role="img" aria-label="Mbak You, dosen AI">
    <circle cx="100" cy="100" r="96" className="av-bg"/>
    <g className="av-body">
      {/* badan/blazer */}
      <path d="M40 200 C45 158 70 142 100 142 C130 142 155 158 160 200 Z" className="av-blazer"/>
      <path d="M84 146 L100 178 L116 146 L108 142 L100 156 L92 142 Z" className="av-shirt"/>
      <circle cx="100" cy="166" r="4" className="av-pin"/>
      {/* lengan gesture */}
      <g className="av-arm left"><path d="M52 162 C34 168 26 182 28 196 L46 198 C46 186 50 176 58 170 Z" className="av-blazer"/></g>
      <g className="av-arm right"><path d="M148 162 C166 156 176 144 174 130 L156 128 C154 140 148 150 140 156 Z" className="av-blazer"/><circle cx="168" cy="126" r="9" className="av-skin"/></g>
      {/* leher + kepala */}
      <rect x="90" y="122" width="20" height="26" rx="8" className="av-skin"/>
      <g className="av-head">
        <ellipse cx="100" cy="88" rx="42" ry="46" className="av-skin"/>
        {/* rambut */}
        <path d="M56 92 C50 40 74 26 100 26 C126 26 150 40 144 92 C142 66 128 50 112 46 C124 58 128 66 129 74 C116 54 78 52 66 74 C67 64 72 54 82 47 C66 54 58 68 56 92 Z" className="av-hair"/>
        <path d="M56 88 C54 118 58 136 66 148 L78 142 C68 126 64 108 64 88 Z" className="av-hair"/>
        <path d="M144 88 C146 118 142 136 134 148 L122 142 C132 126 136 108 136 88 Z" className="av-hair"/>
        <circle cx="140" cy="52" r="7" className="av-pin"/>
        {/* alis */}
        <path d="M72 82 Q82 77 92 82" className="av-brow"/><path d="M108 82 Q118 77 128 82" className="av-brow"/>
        {/* mata berkedip */}
        <g className="av-eyes"><ellipse cx="82" cy="92" rx="5.5" ry="6.5" className="av-eye"/><ellipse cx="118" cy="92" rx="5.5" ry="6.5" className="av-eye"/>
        <circle cx="84" cy="90" r="1.8" fill="#fff"/><circle cx="120" cy="90" r="1.8" fill="#fff"/></g>
        {/* pipi + hidung */}
        <ellipse cx="70" cy="106" rx="8" ry="4.5" className="av-cheek"/><ellipse cx="130" cy="106" rx="8" ry="4.5" className="av-cheek"/>
        <path d="M100 96 Q103 104 99 107" className="av-nose"/>
        {/* mulut: senyum idle, membuka saat speaking */}
        <path d="M86 116 Q100 126 114 116" className="av-mouth-smile"/>
        <ellipse cx="100" cy="119" rx="9" ry="6" className="av-mouth-open"/>
        {/* kacamata */}
        <g className="av-glasses"><rect x="66" y="82" width="32" height="22" rx="9"/><rect x="102" y="82" width="32" height="22" rx="9"/><path d="M98 90 L102 90"/></g>
      </g>
    </g>
    {state==='thinking'&&<g className="av-think"><circle cx="158" cy="42" r="5"/><circle cx="172" cy="30" r="7"/><circle cx="188" cy="16" r="4"/></g>}
    {state==='speaking'&&<g className="av-sound"><path d="M160 78 q10 12 0 24"/><path d="M172 68 q16 22 0 44"/></g>}
  </svg>
}
