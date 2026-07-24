import os

logo_svg = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="100%" height="100%">
  <defs>
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,600&amp;display=swap');
      .brand-title {
        font-family: 'Playfair Display', 'Cinzel', 'Georgia', serif;
        font-size: 38px;
        font-weight: 800;
        fill: #1F3A6D;
        letter-spacing: 0.18em;
        text-anchor: middle;
      }
      .brand-subtitle {
        font-family: 'Playfair Display', 'Cinzel', 'Georgia', serif;
        font-size: 19px;
        font-weight: 700;
        fill: #C9A227;
        letter-spacing: 0.32em;
        text-anchor: middle;
      }
    </style>
  </defs>

  <!-- TOP GOPURAM (TEMPLE TOWER) -->
  <g id="gopuram" fill="#C9A227" stroke="#C9A227" stroke-linecap="round" stroke-linejoin="round">
    <!-- Spire / Kalasha -->
    <path d="M 250 35 L 250 54 M 246 42 L 254 42 M 244 48 L 256 48" stroke-width="2" />
    <circle cx="250" cy="33" r="3" />
    <!-- Side Kalashas -->
    <path d="M 235 52 L 235 60 M 265 52 L 265 60" stroke-width="1.8" />
    <circle cx="235" cy="50" r="2" />
    <circle cx="265" cy="50" r="2" />

    <!-- Tier 1 -->
    <path d="M 233 60 L 267 60 L 264 74 L 236 74 Z" stroke-width="1.2" />
    <line x1="240" y1="60" x2="240" y2="74" stroke-width="1" />
    <line x1="247" y1="60" x2="247" y2="74" stroke-width="1" />
    <line x1="253" y1="60" x2="253" y2="74" stroke-width="1" />
    <line x1="260" y1="60" x2="260" y2="74" stroke-width="1" />
    <rect x="230" y="74" width="40" height="5" rx="0.8" />

    <!-- Tier 2 -->
    <path d="M 227 79 L 273 79 L 269 98 L 231 98 Z" stroke-width="1.2" />
    <path d="M 236 98 L 236 86 Q 240 82 244 86 L 244 98" fill="none" stroke-width="1.2" />
    <path d="M 247 98 L 247 84 Q 250 78 253 84 L 253 98" fill="none" stroke-width="1.2" />
    <path d="M 256 98 L 256 86 Q 260 82 264 86 L 264 98" fill="none" stroke-width="1.2" />
    <rect x="224" y="98" width="52" height="6" rx="0.8" />

    <!-- Tier 3 Base -->
    <path d="M 220 104 L 280 104 L 276 130 L 224 130 Z" stroke-width="1.2" />
    <!-- Center Shrine Arch -->
    <rect x="244" y="112" width="12" height="18" rx="1.5" fill="#1F3A6D" stroke="#C9A227" stroke-width="1.2" />
    <path d="M 244 112 Q 250 106 256 112" fill="none" stroke-width="1.2" />
    <line x1="230" y1="104" x2="230" y2="130" stroke-width="1" />
    <line x1="237" y1="104" x2="237" y2="130" stroke-width="1" />
    <line x1="263" y1="104" x2="263" y2="130" stroke-width="1" />
    <line x1="270" y1="104" x2="270" y2="130" stroke-width="1" />
    
    <!-- Plinth base -->
    <rect x="210" y="130" width="80" height="5" rx="1" />
  </g>

  <!-- DECORATIVE ARCHWAY & PILLARS -->
  <g id="archway" fill="none" stroke="#C9A227" stroke-linecap="round" stroke-linejoin="round">
    <!-- Left Pillar -->
    <g fill="#C9A227">
      <rect x="148" y="260" width="22" height="6" rx="0.8" />
      <rect x="151" y="255" width="16" height="5" />
      <rect x="148" y="156" width="22" height="6" rx="0.8" />
      <path d="M 146 151 L 172 151 L 168 156 L 150 156 Z" />
      <!-- Finial -->
      <path d="M 159 140 L 154 151 L 164 151 Z" />
      <circle cx="159" cy="137" r="2.5" />
      <!-- Rings -->
      <line x1="154" y1="185" x2="164" y2="185" stroke="#C9A227" stroke-width="2.5" />
      <line x1="154" y1="220" x2="164" y2="220" stroke="#C9A227" stroke-width="2.5" />
    </g>
    <!-- Left Shaft -->
    <line x1="159" y1="156" x2="159" y2="255" stroke="#C9A227" stroke-width="2.2" />

    <!-- Right Pillar -->
    <g fill="#C9A227">
      <rect x="330" y="260" width="22" height="6" rx="0.8" />
      <rect x="333" y="255" width="16" height="5" />
      <rect x="330" y="156" width="22" height="6" rx="0.8" />
      <path d="M 328 151 L 354 151 L 350 156 L 332 156 Z" />
      <!-- Finial -->
      <path d="M 341 140 L 336 151 L 346 151 Z" />
      <circle cx="341" cy="137" r="2.5" />
      <!-- Rings -->
      <line x1="336" y1="185" x2="346" y2="185" stroke="#C9A227" stroke-width="2.5" />
      <line x1="336" y1="220" x2="346" y2="220" stroke="#C9A227" stroke-width="2.5" />
    </g>
    <!-- Right Shaft -->
    <line x1="341" y1="156" x2="341" y2="255" stroke="#C9A227" stroke-width="2.2" />

    <!-- Arch Curves -->
    <path d="M 159 156 
             C 159 135 180 115 205 105 
             C 218 100 230 102 238 92
             M 341 156 
             C 341 135 320 115 295 105 
             C 282 100 270 102 262 92" stroke-width="2.2" />

    <!-- Scalloped Inner Trim -->
    <path d="M 166 160 C 180 135 210 120 250 120 C 290 120 320 135 334 160" 
          stroke-width="1.2" stroke-dasharray="6 3" />
  </g>

  <!-- CENTRAL EMBLEM: ORNATE ROYAL BLUE 'R' WITH GOLD FLORAL INLAY -->
  <g id="central-r">
    <!-- Dark Blue 'R' Body -->
    <path d="M 188 155 
             C 180 144 196 142 220 142 
             L 262 142 
             C 298 142 320 155 320 180 
             C 320 202 302 218 276 222 
             C 292 230 306 245 322 272 
             C 334 292 346 298 362 294 
             C 372 290 378 280 370 272 
             C 365 265 354 270 354 278 
             C 354 284 360 288 352 290 
             C 338 294 326 285 310 260 
             L 290 228 
             C 280 228 268 228 256 228 
             L 256 200 
             C 272 200 288 195 288 178 
             C 288 164 276 158 252 158 
             L 232 158 
             L 232 255 
             C 232 272 220 284 198 290 
             C 178 295 164 282 168 265 
             C 172 252 186 250 192 258 
             C 198 265 194 275 184 273 
             C 179 272 176 266 180 261 
             C 185 256 196 260 204 270 
             C 210 278 216 274 216 260 
             L 216 180 
             C 202 180 192 168 188 155 Z" 
          fill="#1F3A6D" />

    <!-- Gold Filigree / Leaf Flourish Overlay on 'R' -->
    <g fill="#C9A227">
      <path d="M 232 235 C 220 222 238 205 244 196 C 238 208 224 216 232 235 Z" />
      <path d="M 232 215 C 218 203 234 184 242 175 C 235 188 222 196 232 215 Z" />
      <path d="M 232 195 C 220 184 235 166 244 157 C 237 170 226 178 232 195 Z" />
      <path d="M 232 252 C 222 240 240 226 246 215 C 240 228 228 237 232 252 Z" />
      <!-- Swirl Leaf Accent -->
      <path d="M 195 284 C 182 292 166 284 176 270 C 184 260 200 270 208 278 C 201 275 190 270 185 276 C 182 281 190 286 195 284 Z" />
      <!-- Fine Leaf Tendrils -->
      <path d="M 240 188 Q 252 180 246 168 Q 240 178 240 188 Z" />
      <path d="M 240 210 Q 254 200 248 188 Q 241 198 240 210 Z" />
      <path d="M 240 232 Q 256 222 250 210 Q 242 220 240 232 Z" />
    </g>
  </g>

  <!-- MID DIVIDER ORNAMENT -->
  <g id="divider" fill="#C9A227" stroke="#C9A227">
    <line x1="150" y1="324" x2="350" y2="324" stroke-width="1" />
    <path d="M 250 312 L 254 321 Q 260 323 256 327 L 250 321 L 244 327 Q 240 323 246 321 Z" />
    <circle cx="250" cy="310" r="2.2" />
    <circle cx="215" cy="324" r="2.2" />
    <circle cx="195" cy="324" r="1.5" />
    <circle cx="285" cy="324" r="2.2" />
    <circle cx="305" cy="324" r="1.5" />
  </g>

  <!-- BRAND TEXT: RAJATHADRI -->
  <text x="250" y="372" class="brand-title">RAJATHADRI</text>

  <!-- SUBTITLE TEXT: — GUEST HOUSE — -->
  <g id="subtitle">
    <line x1="120" y1="398" x2="165" y2="398" stroke="#C9A227" stroke-width="1.2" />
    <text x="250" y="404" class="brand-subtitle">GUEST HOUSE</text>
    <line x1="335" y1="398" x2="380" y2="398" stroke="#C9A227" stroke-width="1.2" />
  </g>

  <!-- BOTTOM FLOURISH ORNAMENT -->
  <g id="bottom-flourish" fill="#C9A227" stroke="#C9A227" stroke-linecap="round">
    <path d="M 250 422 L 254 430 Q 260 434 250 445 Q 240 434 246 430 Z" />
    <path d="M 242 430 C 228 423 210 432 198 422 C 193 418 200 412 205 416 C 214 422 226 419 236 427 Z" />
    <circle cx="195" cy="420" r="2.2" />
    <path d="M 258 430 C 272 423 290 432 302 422 C 307 418 300 412 295 416 C 286 422 274 419 264 427 Z" />
    <circle cx="305" cy="420" r="2.2" />
  </g>
</svg>
'''

favicon_svg = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 250 250" width="100%" height="100%">
  <!-- GOPURAM -->
  <g id="gopuram" fill="#C9A227" stroke="#C9A227" stroke-linecap="round" stroke-linejoin="round">
    <path d="M 125 15 L 125 28 M 122 20 L 128 20 M 120 24 L 130 24" stroke-width="1.5" />
    <circle cx="125" cy="13" r="2" />
    <path d="M 112 28 L 138 28 L 136 38 L 114 38 Z" stroke-width="1" />
    <rect x="110" y="38" width="30" height="4" rx="0.5" />
    <path d="M 106 42 L 144 42 L 141 58 L 109 58 Z" stroke-width="1" />
    <rect x="102" y="58" width="46" height="4" rx="0.5" />
    <rect x="120" y="62" width="10" height="14" rx="1" fill="#1F3A6D" stroke="#C9A227" stroke-width="1" />
    <rect x="95" y="76" width="60" height="4" rx="0.5" />
  </g>

  <!-- ARCH & PILLARS -->
  <g fill="none" stroke="#C9A227" stroke-linecap="round">
    <line x1="68" y1="90" x2="68" y2="175" stroke-width="2" />
    <line x1="182" y1="90" x2="182" y2="175" stroke-width="2" />
    <path d="M 68 90 C 68 70 85 58 125 58 C 165 58 182 70 182 90" stroke-width="2" />
    <circle cx="68" cy="85" r="2" fill="#C9A227" />
    <circle cx="182" cy="85" r="2" fill="#C9A227" />
  </g>

  <!-- CENTRAL DARK BLUE 'R' -->
  <g id="r-emblem">
    <path d="M 88 90 
             C 82 82 94 80 110 80 
             L 138 80 
             C 162 80 178 90 178 108 
             C 178 124 165 135 148 138 
             C 160 144 170 155 182 175 
             C 190 190 198 194 208 192 
             C 215 188 218 182 212 176 
             C 202 178 194 172 182 152 
             L 168 130 
             L 132 130 
             L 132 110 
             C 144 110 156 106 156 94 
             C 156 86 148 82 130 82 
             L 116 82 
             L 116 155 
             C 116 168 108 178 92 182 
             C 78 186 68 176 72 162 
             C 75 152 86 150 90 156 
             C 95 162 92 170 84 168 
             C 88 152 98 156 104 165 
             C 108 172 112 168 112 158 
             L 112 108 
             C 100 108 92 98 88 90 Z" 
          fill="#1F3A6D" />

    <!-- Gold Filigree on 'R' -->
    <g fill="#C9A227">
      <path d="M 116 138 C 108 128 122 115 126 108 C 122 118 110 124 116 138 Z" />
      <path d="M 116 122 C 108 112 120 98 124 92 C 118 102 108 108 116 122 Z" />
      <path d="M 116 106 C 108 98 120 84 124 78 C 118 88 110 94 116 106 Z" />
      <path d="M 94 174 C 84 180 72 174 80 162 C 86 154 98 162 104 168 C 98 166 90 162 86 167 Z" />
    </g>
  </g>
</svg>
'''

os.makedirs('public', exist_ok=True)
os.makedirs('src/assets', exist_ok=True)

with open('public/logo.svg', 'w') as f:
    f.write(logo_svg)

with open('src/assets/logo.svg', 'w') as f:
    f.write(logo_svg)

with open('public/favicon.svg', 'w') as f:
    f.write(favicon_svg)

with open('src/assets/favicon.svg', 'w') as f:
    f.write(favicon_svg)

with open('public/logo_mark.svg', 'w') as f:
    f.write(favicon_svg)

with open('src/assets/logo_mark.svg', 'w') as f:
    f.write(favicon_svg)

print("Created public/logo.svg, src/assets/logo.svg, public/favicon.svg, public/logo_mark.svg")
