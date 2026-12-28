// Hakkında ekranı: sürüm, gizlilik ve kullanılan ücretsiz kaynakların lisansları.
// Gizlilik metni değişirse gizlilik.html'i de değiştir.
const SITE = 'https://dilatilla00.github.io/poyraz-hava/';
const GIZLILIK = [
  ['Bilgi toplamıyoruz', 'Oyun senden konum, rehber ya da başka bir kişisel bilgi istemez. Şirketine verdiğin ad da cihazından çıkmaz. Reklam ve takip yok.'],
  ['Kaydın sende kalır', 'Şirketinin kaydı yalnızca bu cihazda durur. Oyunu silersen kaydın da silinir. Ayarlar\'daki "Baştan başla" da kaydı siler.'],
  ...(YERLI ? [['Satın alma', 'Tam sürümün ödemesini Apple alır. Kart bilgilerin bize gelmez, biz yalnızca tam sürümün açık olup olmadığını biliriz.'], ['Game Center', 'Game Center açıksa kazandığın rozetler ve haftalık ligdeki en iyi puanın Apple\'a iletilir, onları Apple saklar. Puanın, Game Center takma adınla birlikte diğer oyunculara görünür. Game Center\'ı iPhone ya da iPad ayarlarından kapatabilirsin.']] : [['Tarayıcı sürümü', 'Oyunun sayfası GitHub\'da durur. GitHub, güvenlik için ziyaretçilerin IP adresini kendi kayıtlarında tutabilir.']]),
  ['Çocuklar', 'Kimseden bilgi toplamadığımız için çocuklardan da toplamıyoruz.'],
];
const LISANSLAR = [
  ['Yazı tipi: Barlow', `Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow)

This Font Software is licensed under the SIL Open Font License, Version 1.1. This license is copied below, and is also available with a FAQ at: http://scripts.sil.org/OFL

SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007

PREAMBLE

The goals of the Open Font License (OFL) are to stimulate worldwide development of collaborative font projects, to support the font creation efforts of academic and linguistic communities, and to provide a free and open framework in which fonts may be shared and improved in partnership with others.

The OFL allows the licensed fonts to be used, studied, modified and redistributed freely as long as they are not sold by themselves. The fonts, including any derivative works, can be bundled, embedded, redistributed and/or sold with any software provided that any reserved names are not used by derivative works. The fonts and derivatives, however, cannot be released under any other type of license. The requirement for fonts to remain under this license does not apply to any document created using the fonts or their derivatives.

DEFINITIONS

"Font Software" refers to the set of files released by the Copyright Holder(s) under this license and clearly marked as such. This may include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the copyright statement(s).

"Original Version" refers to the collection of Font Software components as distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting, or substituting -- in part or in whole -- any of the components of the Original Version, by changing formats or by porting the Font Software to a new environment.

"Author" refers to any designer, engineer, programmer, technical writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS

Permission is hereby granted, free of charge, to any person obtaining a copy of the Font Software, to use, study, copy, merge, embed, modify, redistribute, and sell modified and unmodified copies of the Font Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components, in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled, redistributed and/or sold with any software, provided that each copy contains the above copyright notice and this license. These can be included either as stand-alone text files, human-readable headers or in the appropriate machine-readable metadata fields within text or binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font Name(s) unless explicit written permission is granted by the corresponding Copyright Holder. This restriction only applies to the primary font name as presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font Software shall not be used to promote, endorse or advertise any Modified Version, except to acknowledge the contribution(s) of the Copyright Holder(s) and the Author(s) or with their explicit written permission.

5) The Font Software, modified or unmodified, in part or in whole, must be distributed entirely under this license, and must not be distributed under any other license. The requirement for fonts to remain under this license does not apply to any document created using the Font Software.

TERMINATION

This license becomes null and void if any of the above conditions are not met.

DISCLAIMER

THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM OTHER DEALINGS IN THE FONT SOFTWARE.`],
  ['Simgeler: Lucide', `ISC License

Copyright (c) 2026 Lucide Icons and Contributors

Permission to use, copy, modify, and/or distribute this software for any purpose with or without fee is hereby granted, provided that the above copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

Some Lucide icons are derived from the Feather project:

The MIT License (MIT)

Copyright (c) 2013-present Cole Bemis

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.`],
  ['Harita: Natural Earth', 'Türkiye ve yakın ülkeler haritası, kamu malı olan Natural Earth verisinden çizildi. naturalearthdata.com'],
];
const disBag = (sayfa, i, ad) => `<a class="dug" href="${SITE}${sayfa}${DIL === 'en' ? '#en' : ''}" target="_blank" rel="noopener">${ikon(i)}${ad}</a>`;
const paragraf = t => t.split('\n\n').map(p => `<p>${kac(p)}</p>`).join('');
const HAK = {
  oyun: () => `<div class="kart hakUst">${LOGO(RENKLER[0][0])}<div class="bos"><h3>Poyraz Hava</h3><p class="k">Havalimanı Simülatörü${YERLI ? ', sürüm ' + kac(YERLI.surum) : ''}</p></div></div>
    <div class="kart hakYazi"><p>Oyundaki havayolları, takımlar, firmalar, kişiler ve uçak modelleri uydurmadır. Gerçek kişi ve kurumlarla ilgisi yoktur.</p></div>
    <div class="hakDug">${disBag('destek.html', 'soru', 'Yardım ve destek')}${disBag('gizlilik.html', 'kilit', 'Gizlilik politikası')}</div>`,
  gizlilik: () => '<div class="kart hakYazi">' + GIZLILIK.map(([b, m]) => `<h3>${b}</h3><p>${m}</p>`).join('') + '</div>' + `<div class="hakDug">${disBag('gizlilik.html', 'kilit', 'Tamamını oku')}</div>`,
  lisans: () => LISANSLAR.map(([b, m]) => `<details class="kart hakLisans"><summary>${b}</summary><div${m.length > 500 ? ' lang="en"' : ''}>${paragraf(m)}</div></details>`).join(''),
};
const hakIc = () => { const s = H.hakSekme || 'oyun'; return `<div class="bolme">${[['oyun', 'Oyun'], ['gizlilik', 'Gizlilik'], ['lisans', 'Lisanslar']].map(([k, ad]) => `<button data-a="hakkinda:${k}" class="${s === k ? 'sec' : ''}" aria-pressed="${s === k}">${ad}</button>`).join('')}</div><div class="sut kaydir hakIc">${HAK[s]()}</div>`; };
// Oyunun içindeyken yan panelde, ana menüdeyken tam ekranda açılır
const HAK_EYLEM = {
  hakkinda: s => {
    H.hakSekme = s || 'oyun';
    if (!$('#sahne').hidden) { H.panel = 'hakkinda'; return katmanCiz(); }
    H.menu = 'hakkinda';
    koy($('#katman'), sahneArka(`<div class="nasil hak"><div class="sat"><button class="kapa" data-a="anaMenu" aria-label="Geri">${ikon('sol')}</button><h1 class="dar" style="font-size:3rem">Hakkında</h1></div>${hakIc()}</div>`));
  },
};
