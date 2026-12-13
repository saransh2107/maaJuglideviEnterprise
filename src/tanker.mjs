// Side elevation of an acid tanker. The liquid level is set in CSS (--level) to the real acid strength.
const wheel = (x) => `<g class="wheel"><circle cx="${x}" cy="266" r="34" fill="#070e15" stroke="#4d6679"/><circle cx="${x}" cy="266" r="21" fill="url(#steel)" stroke="#8ba4b5"/><circle cx="${x}" cy="266" r="7" fill="#0b1620" stroke="#8ba4b5"/>${[0, 60, 120, 180, 240, 300].map((a) => `<circle cx="${(x + 14 * Math.cos(a * Math.PI / 180)).toFixed(1)}" cy="${(266 + 14 * Math.sin(a * Math.PI / 180)).toFixed(1)}" r="2" fill="#0b1620"/>`).join('')}</g>`;
const tankShape = 'M78 60H802C838 60 852 98 852 135S838 210 802 210H78C42 210 28 172 28 135S42 60 78 60Z';
let wave = 'M-300 0';
for (let x = -300; x < 1300; x += 200) wave += `q50 -7 100 0t100 0`;
wave += 'V240H-300Z';

export const tanker = `<svg class="rig" viewBox="0 0 1130 312" preserveAspectRatio="xMaxYMid slice" role="img" aria-label="Side view of an acid tanker, filled to the strength of the selected acid">
<defs>
<linearGradient id="steel" x2="0" y2="1"><stop stop-color="#5f7a8c"/><stop offset=".3" stop-color="#a9bdca"/><stop offset=".55" stop-color="#4a6273"/><stop offset="1" stop-color="#1d2f3d"/></linearGradient>
<linearGradient id="shell" x2="0" y2="1"><stop stop-color="#2a3f50"/><stop offset=".22" stop-color="#3b5466"/><stop offset="1" stop-color="#142431"/></linearGradient>
<linearGradient id="sheen" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".1"/><stop offset=".17" stop-color="#fff" stop-opacity=".34"/><stop offset=".36" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></linearGradient>
<linearGradient id="cab" x2="0" y2="1"><stop stop-color="#e9f0f4"/><stop offset=".55" stop-color="#b9c8d2"/><stop offset="1" stop-color="#788d9c"/></linearGradient>
<linearGradient id="glass" x2="1" y2="1"><stop stop-color="#35505f"/><stop offset="1" stop-color="#0c1a25"/></linearGradient>
<clipPath id="tank-clip"><path d="${tankShape}"/></clipPath>
</defs>
<ellipse cx="560" cy="301" rx="545" ry="9" fill="#03080d" opacity=".75"/>
<g stroke-width="1.5" stroke-linejoin="round">
<path d="M18 74V246M8 74V246M8 92H18M8 114H18M8 136H18M8 158H18M8 180H18M8 202H18M8 224H18M18 110H33M18 162H33M18 219H44" fill="none" stroke="#7b94a5"/>
<path d="M120 50H770M140 50V62M260 50V62M380 50V62M500 50V62M620 50V62M750 50V62" fill="none" stroke="#7b94a5"/>
${[210, 430, 650].map((x) => `<rect x="${x}" y="44" width="58" height="18" rx="4" fill="url(#steel)" stroke="#8ba4b5"/><rect x="${x + 14}" y="37" width="30" height="8" rx="3" fill="#2a3f50" stroke="#8ba4b5"/>`).join('')}
<path d="${tankShape}" fill="url(#shell)"/>
<g clip-path="url(#tank-clip)"><g class="rig-level"><g class="rig-slosh"><path class="rig-wave back" d="${wave}"/><path class="rig-wave" d="${wave}"/></g></g><rect x="20" y="60" width="840" height="150" fill="url(#sheen)"/></g>
<path d="M110 60V210M222 60V210M334 60V210M446 60V210M558 60V210M800 60V210" fill="none" stroke="#06101a" stroke-opacity=".5" stroke-width="3"/><path d="M112.500 60V210M224.500 60V210M336.500 60V210M448.500 60V210M560.500 60V210M802.500 60V210" fill="none" stroke="#fff" stroke-opacity=".2"/>
<path d="${tankShape}" fill="none" stroke="#9db3c2"/>
<text class="rig-no" x="584" y="178" data-swap="98%">75%</text>
<g transform="translate(246 135)"><rect x="-13" y="-16" width="84" height="38" rx="2" fill="#f28a1c" stroke="#111" stroke-width="2"/><text class="rig-un" x="29" y="11" text-anchor="middle" data-swap="1830">1832</text></g>
<path d="M44 212H862V226H44Z" fill="#1b2c39" stroke="#5d7789"/>
<path d="M712 228H1086V240H712Z" fill="#101d28" stroke="#5d7789"/>
<path d="M350 244H610M350 258H610M372 226V262M480 226V262M588 226V262" fill="none" stroke="#7b94a5" stroke-width="3"/>
<path d="M650 226V278M662 226V278M642 280H670" fill="none" stroke="#7b94a5" stroke-width="3"/>
<path d="M86 250Q92 226 130 226H290Q326 226 332 250" fill="none" stroke="#5d7789" stroke-width="3"/>
<path d="M716 250Q722 236 756 236H838Q876 236 882 250" fill="none" stroke="#5d7789" stroke-width="3"/>
<rect x="892" y="246" width="62" height="34" rx="7" fill="url(#steel)" stroke="#8ba4b5"/>
<path d="M902 72Q950 44 1020 46Q1040 48 1044 72Z" fill="#93a6b3" stroke="#d5e0e7"/>
<path d="M898 240V88Q898 72 914 72H1042Q1059 72 1064 88L1084 152Q1088 164 1088 178V240H1046A46 46 0 0 0 954 240Z" fill="url(#cab)" stroke="#e3ebf0"/>
<path d="M962 92H1036Q1045 92 1048 100L1062 146H962Z" fill="url(#glass)" stroke="#52697a"/>
<path d="M952 84V206M952 84H1044L1070 160V222M964 168H988" fill="none" stroke="#5d7486"/>
<path d="M910 96V220M920 96V220M930 96V220" fill="none" stroke="#8296a4"/>
<path d="M1062 98H1078V134H1068" fill="none" stroke="#c8d5dd" stroke-width="3"/><rect x="1073" y="102" width="9" height="36" rx="3" fill="#13222e" stroke="#8ba4b5"/>
<path d="M1050 240H1096V262Q1096 270 1088 270H1056Z" fill="#1b2c39" stroke="#8ba4b5"/><rect x="1076" y="214" width="12" height="16" rx="3" fill="#fff4d6" stroke="#8296a4"/>
</g>
${[130, 209, 288, 758, 838, 1000].map(wheel).join('')}
</svg>`;
