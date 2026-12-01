// 図は添付PDFの問題ページに基づいて描き直したベクター図。
// 元の問題にある軸・波形・点名・寸法を、スマホでも見やすい形で再現しています。
function physicsSvg(body) {
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 420">' +
    '<rect width="600" height="420" fill="#fff"/>' +
    '<style>text{font-family:Arial,"Noto Sans JP",sans-serif;fill:#222} .axis{stroke:#333;stroke-width:2;fill:none} .wave{stroke:#151515;stroke-width:4;fill:none} .dash{stroke:#777;stroke-width:3;fill:none;stroke-dasharray:8 7} .thin{stroke:#444;stroke-width:2;fill:none} .label{font-size:18px} .small{font-size:14px}</style>' +
    body + '</svg>';
}
const PHYSICS_FIGURES = {
  "phy16-1": physicsSvg(
    '<path class="thin" d="M70 110H530M70 110V330M530 110V330"/>' +
    '<circle cx="100" cy="110" r="18" fill="#fff" stroke="#222" stroke-width="3"/><circle cx="500" cy="110" r="18" fill="#fff" stroke="#222" stroke-width="3"/>' +
    '<path class="thin" d="M100 92V55H500V92M100 128V210M500 128V210"/>' +
    '<rect x="72" y="210" width="56" height="70" fill="#eee" stroke="#222" stroke-width="3"/><rect x="472" y="210" width="56" height="70" fill="#eee" stroke="#222" stroke-width="3"/>' +
    '<text x="53" y="304" class="label">3.0 kg</text><text x="462" y="304" class="label">3.0 kg</text>' +
    '<rect x="190" y="160" width="220" height="175" fill="#f7fbff" stroke="#222" stroke-width="4"/><path class="thin" d="M190 235H410"/>' +
    '<path class="thin" d="M300 110V285M270 285H330"/><path class="thin" d="M255 270l45 28 45-28"/>' +
    '<text x="286" y="215" class="label">水</text><text x="205" y="355" class="small">羽根車を回す装置</text><text x="270" y="390" class="small">落下距離 2.0 m</text>'
  ),
  "phy16-2": physicsSvg(
    '<text x="70" y="48" class="label">(1) 加熱・膨張</text><text x="335" y="48" class="label">(2) 放熱・収縮</text>' +
    '<rect x="60" y="85" width="205" height="245" fill="#fafafa" stroke="#222" stroke-width="4"/><rect x="335" y="85" width="205" height="245" fill="#fafafa" stroke="#222" stroke-width="4"/>' +
    '<rect x="75" y="135" width="175" height="180" fill="#edf5ff" stroke="#222" stroke-width="2"/><rect x="350" y="205" width="175" height="110" fill="#edf5ff" stroke="#222" stroke-width="2"/>' +
    '<rect x="72" y="128" width="181" height="20" fill="#bbb" stroke="#222" stroke-width="3"/><rect x="347" y="198" width="181" height="20" fill="#bbb" stroke="#222" stroke-width="3"/>' +
    '<path class="thin" d="M160 126V74M435 200V150"/><path d="M150 86l10-16 10 16" fill="none" stroke="#222" stroke-width="3"/><path d="M425 162l10-16 10 16" fill="none" stroke="#222" stroke-width="3"/>' +
    '<circle cx="110" cy="185" r="6" fill="#555"/><circle cx="145" cy="215" r="6" fill="#555"/><circle cx="190" cy="185" r="6" fill="#555"/><circle cx="220" cy="260" r="6" fill="#555"/><circle cx="390" cy="250" r="6" fill="#555"/><circle cx="465" cy="270" r="6" fill="#555"/>' +
    '<text x="88" y="365" class="small">気体が膨張して外部に仕事</text><text x="353" y="365" class="small">気体が収縮して外部から仕事</text>'
  ),
  "phy17-1": physicsSvg(
    '<path class="axis" d="M55 210H555M90 355V55"/><path class="wave" d="M90 210 C125 110 160 110 195 210 S265 310 300 210 S370 110 405 210 S475 310 510 210"/>' +
    '<path class="dash" d="M90 110H195M90 310H195"/><path class="thin" d="M80 110H105M80 310H105M195 185V235M300 185V235"/>' +
    '<text x="15" y="115" class="label">+1.0</text><text x="15" y="315" class="label">−1.0</text><text x="505" y="242" class="small">x</text><text x="68" y="65" class="small">y</text>' +
    '<path class="thin" d="M195 90V75M300 90V75M195 82H300"/><text x="225" y="65" class="label">1.5 cm</text>'
  ),
  "phy17-3": physicsSvg(
    '<path class="axis" d="M55 220H555M95 365V50"/><path class="wave" d="M55 220 C90 105 125 105 160 220 S230 335 265 220 S335 105 370 220 S440 335 475 220 S545 105 580 220"/>' +
    '<g class="label"><text x="95" y="245">A</text><text x="126" y="120">B</text><text x="160" y="245">C</text><text x="195" y="350">D</text><text x="230" y="245">E</text><text x="300" y="120">F</text><text x="335" y="245">G</text><text x="370" y="350">H</text><text x="405" y="245">I</text><text x="475" y="120">J</text></g>' +
    '<text x="535" y="248" class="small">x</text><text x="70" y="62" class="small">y</text>'
  ),
  "phy17-4": physicsSvg(
    '<path class="axis" d="M55 330H555M80 365V50"/><path class="wave" d="M80 220 C130 75 180 75 230 220 S330 365 380 220 S480 75 530 220"/>' +
    '<path class="dash" d="M130 220 C180 75 230 75 280 220 S380 365 430 220 S530 75 580 220"/>' +
    '<path class="thin" d="M130 165V280M180 165V280"/><text x="98" y="150" class="label">P</text><text x="192" y="150" class="label">P′</text>' +
    '<text x="100" y="355" class="small">0.30 m</text><text x="190" y="355" class="small">0.60 m</text><text x="405" y="395" class="small">0.20 s 後の波形（破線）</text>'
  ),
  "phy17-5a": physicsSvg(
    '<path class="axis" d="M55 210H555M80 365V50"/><path class="wave" d="M80 210 C120 80 160 80 200 210 S280 340 320 210 S400 80 440 210 S520 340 560 210"/>' +
    '<path class="dash" d="M80 80H555M80 340H555"/><g class="small"><text x="25" y="84">4.0</text><text x="25" y="344">−4.0</text><text x="185" y="240">1.0</text><text x="315" y="240">2.0</text><text x="445" y="240">3.0</text></g><text x="535" y="242">x [m]</text>'
  ),
  "phy17-5b": physicsSvg(
    '<path class="axis" d="M55 210H555M80 365V50"/><path class="wave" d="M80 95 C145 95 145 325 210 325 S275 95 340 95 S405 325 470 325 S535 95 600 95"/>' +
    '<path class="dash" d="M80 95H555M80 325H555"/><g class="small"><text x="20" y="100">4.0</text><text x="15" y="330">−4.0</text><text x="190" y="240">0.12</text><text x="335" y="240">0.36</text><text x="485" y="240">0.60</text><text x="535" y="390">t [s]</text></g>'
  ),
  "phy17-6": physicsSvg(
    '<path class="axis" d="M55 210H555M80 365V50"/><path class="wave" d="M80 210 C120 75 160 75 200 210 S280 345 320 210 S400 75 440 210 S520 345 560 210"/>' +
    '<path class="dash" d="M130 210 C170 75 210 75 250 210 S330 345 370 210 S450 75 490 210 S570 345 610 210"/>' +
    '<path class="thin" d="M90 390H140M130 380L140 390L130 400"/><text x="185" y="390" class="small">5.0 s 後：右へ 0.50 m</text>'
  ),
  "phy17-7": physicsSvg(
    '<path class="axis" d="M55 210H555M80 365V50"/><path class="wave" d="M80 210 C130 80 180 80 230 210 S330 340 380 210 S480 80 530 210"/>' +
    '<path class="dash" d="M80 210H555M80 100H555M80 320H555"/><text x="22" y="105" class="small">2.5</text><text x="15" y="325" class="small">−2.5</text><text x="260" y="240" class="small">3.0</text><text x="455" y="240" class="small">6.0</text><text x="525" y="390" class="small">t [s]</text>'
  ),
  "phy18-2": physicsSvg(
    '<path class="axis" d="M50 330H560"/><g fill="none" stroke="#222" stroke-width="3"><path d="M70 170q10-65 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0"/><path d="M70 240q10-65 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0"/></g>' +
    '<path class="dash" d="M100 80V320M180 80V320M260 80V320M340 80V320M420 80V320M500 80V320"/><text x="70" y="60" class="label">波の進む向き →</text><text x="520" y="360" class="label">x</text>'
  ),
  "phy18-3": physicsSvg(
    '<path class="axis" d="M55 220H555M80 360V55"/><g class="thin"><path d="M80 100H540M80 150H540M80 200H540M80 250H540M80 300H540M130 70V340M180 70V340M230 70V340M280 70V340M330 70V340M380 70V340M430 70V340M480 70V340"/></g>' +
    '<path class="wave" d="M100 220L200 95L300 220"/><path class="dash" d="M300 220L400 345L500 220"/><path class="thin" d="M200 75H255M245 65L255 75L245 85M400 365H345M355 355L345 365L355 375"/>' +
    '<text x="185" y="80" class="label">A →</text><text x="395" y="395" class="label">← B</text>'
  ),
  "phy18-4": physicsSvg(
    '<path class="axis" d="M55 220H555M80 365V50"/><path class="wave" d="M80 220 C130 80 180 80 230 220 S330 360 380 220 S480 80 530 220"/>' +
    '<g class="label"><text x="135" y="95">A</text><text x="225" y="235">B</text><text x="300" y="360">C</text><text x="385" y="235">D</text><text x="475" y="95">E</text></g><text x="530" y="252" class="small">x</text>'
  ),
  "phy19-1": physicsSvg(
    '<path class="axis" d="M55 220H555M80 365V50"/><path class="wave" d="M80 220 C125 90 170 90 215 220 S305 350 350 220 S440 90 485 220"/>' +
    '<path class="dash" d="M80 220 C125 350 170 350 215 220 S305 90 350 220 S440 350 485 220"/><path class="thin" d="M500 80V350"/>' +
    '<text x="495" y="55" class="label">P 自由端</text><text x="80" y="390" class="small">反射波は上下を反転しない</text>'
  ),
  "phy19-2": physicsSvg(
    '<path class="axis" d="M55 220H555M80 365V50"/><path class="wave" d="M80 220 C125 90 170 90 215 220 S305 350 350 220 S440 90 485 220"/>' +
    '<path class="dash" d="M80 220 C125 350 170 350 215 220 S305 90 350 220 S440 350 485 220"/><path class="thin" d="M500 80V350"/>' +
    '<text x="495" y="55" class="label">P 固定端</text><text x="80" y="390" class="small">反射波は上下が反転する</text>'
  ),
  "phy19-3": physicsSvg(
    '<path class="axis" d="M55 220H555M80 365V50"/><path class="wave" d="M80 220 C125 90 170 90 215 220 S305 350 350 220 S440 90 485 220"/>' +
    '<path class="dash" d="M80 220 C125 350 170 350 215 220 S305 90 350 220 S440 350 485 220"/>' +
    '<path d="M80 220 C125 10 170 10 215 220 S305 430 350 220 S440 10 485 220" stroke="#4f52d9" stroke-width="4" fill="none"/>' +
    '<g fill="#4f52d9"><circle cx="80" cy="220" r="6"/><circle cx="215" cy="220" r="6"/><circle cx="350" cy="220" r="6"/><circle cx="485" cy="220" r="6"/></g>' +
    '<text x="80" y="70" class="label">A →</text><text x="445" y="70" class="label">← B</text><text x="240" y="395" class="small">定在波：節と腹</text>'
  )
};
