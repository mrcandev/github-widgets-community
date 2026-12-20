'use strict';
const appearanceCopy={
tr:'Tema|Vurgu rengi|Animasyonlar|Profil fotoğrafları ve logolar|Programlama dili simgeleri|Keskin köşeler|Renkli simgeler ve grafikler|Varsayılana dön|README’ye ekle|Seçimden çıkar',
en:'Theme|Accent color|Animations|Profile pictures and logos|Programming language icons|Square corners|Multicolor icons and charts|Reset|Add to README|Remove from selection',
de:'Design|Akzentfarbe|Animationen|Profilbilder und Logos|Programmiersprachen-Symbole|Eckige Kanten|Mehrfarbige Symbole und Diagramme|Zurücksetzen|Zur README hinzufügen|Auswahl aufheben',
fr:'Thème|Couleur d’accent|Animations|Photos de profil et logos|Icônes des langages|Angles droits|Icônes et graphiques multicolores|Réinitialiser|Ajouter au README|Retirer de la sélection',
es:'Tema|Color de acento|Animaciones|Fotos de perfil y logotipos|Iconos de lenguajes|Esquinas rectas|Iconos y gráficos multicolor|Restablecer|Añadir al README|Quitar de la selección',
pt:'Tema|Cor de destaque|Animações|Fotos de perfil e logotipos|Ícones de linguagens|Cantos retos|Ícones e gráficos coloridos|Redefinir|Adicionar ao README|Remover da seleção',
it:'Tema|Colore principale|Animazioni|Foto del profilo e loghi|Icone dei linguaggi|Angoli retti|Icone e grafici multicolore|Ripristina|Aggiungi al README|Rimuovi dalla selezione',
nl:'Thema|Accentkleur|Animaties|Profielfoto’s en logo’s|Pictogrammen voor programmeertalen|Rechte hoeken|Meerkleurige pictogrammen en grafieken|Herstellen|Aan README toevoegen|Selectie opheffen',
sv:'Tema|Accentfärg|Animationer|Profilbilder och logotyper|Språkikoner|Raka hörn|Flerfärgade ikoner och diagram|Återställ|Lägg till i README|Ta bort från urvalet',
nb:'Tema|Aksentfarge|Animasjoner|Profilbilder og logoer|Språkikoner|Rette hjørner|Flerfargede ikoner og diagrammer|Tilbakestill|Legg til i README|Fjern fra utvalget',
da:'Tema|Accentfarve|Animationer|Profilbilleder og logoer|Sprogikoner|Lige hjørner|Flerfarvede ikoner og diagrammer|Nulstil|Føj til README|Fjern fra udvalg',
fi:'Teema|Korostusväri|Animaatiot|Profiilikuvat ja logot|Ohjelmointikielten kuvakkeet|Suorat kulmat|Moniväriset kuvakkeet ja kaaviot|Palauta|Lisää README-tiedostoon|Poista valinnasta',
pl:'Motyw|Kolor akcentu|Animacje|Zdjęcia profilowe i logo|Ikony języków programowania|Proste rogi|Kolorowe ikony i wykresy|Przywróć|Dodaj do README|Usuń z wyboru',
cs:'Motiv|Barva zvýraznění|Animace|Profilové obrázky a loga|Ikony jazyků|Ostré rohy|Barevné ikony a grafy|Obnovit|Přidat do README|Odebrat z výběru',
ro:'Temă|Culoare de accent|Animații|Fotografii de profil și sigle|Pictograme pentru limbaje|Colțuri drepte|Pictograme și grafice colorate|Resetează|Adaugă în README|Elimină din selecție',
hu:'Téma|Kiemelőszín|Animációk|Profilképek és logók|Programnyelvek ikonjai|Szögletes sarkok|Színes ikonok és diagramok|Alaphelyzet|Hozzáadás a README-hez|Kijelölés megszüntetése',
el:'Θέμα|Χρώμα έμφασης|Κίνηση|Φωτογραφίες προφίλ και λογότυπα|Εικονίδια γλωσσών|Ορθές γωνίες|Πολύχρωμα εικονίδια και γραφήματα|Επαναφορά|Προσθήκη στο README|Αφαίρεση από επιλογή',
bg:'Тема|Основен цвят|Анимации|Профилни снимки и лога|Икони на езиците|Прави ъгли|Цветни икони и графики|Нулиране|Добавяне в README|Премахване от избора',
uk:'Тема|Колір акценту|Анімації|Фото профілю та логотипи|Піктограми мов програмування|Прямі кути|Кольорові піктограми й графіки|Скинути|Додати до README|Зняти вибір',
ru:'Тема|Цвет акцента|Анимация|Фото профиля и логотипы|Значки языков программирования|Прямые углы|Цветные значки и графики|Сбросить|Добавить в README|Снять выделение',
az:'Mövzu|Vurğu rəngi|Animasiyalar|Profil şəkilləri və loqolar|Proqramlaşdırma dili nişanları|Düz bucaqlar|Rəngli nişanlar və qrafiklər|Sıfırla|README-yə əlavə et|Seçimdən çıxar',
ar:'المظهر|لون التمييز|الحركة|صور الملفات الشخصية والشعارات|أيقونات لغات البرمجة|زوايا قائمة|أيقونات ورسوم متعددة الألوان|إعادة ضبط|إضافة إلى README|إزالة من التحديد',
fa:'پوسته|رنگ تأکیدی|پویانمایی|تصاویر نمایه و نشان‌ها|نماد زبان‌های برنامه‌نویسی|گوشه‌های صاف|نمادها و نمودارهای رنگی|بازنشانی|افزودن به README|حذف از انتخاب',
hi:'थीम|मुख्य रंग|ऐनिमेशन|प्रोफ़ाइल फ़ोटो और लोगो|प्रोग्रामिंग भाषाओं के आइकन|चौकोर कोने|रंगीन आइकन और चार्ट|रीसेट करें|README में जोड़ें|चयन से हटाएँ',
zh:'主题|强调色|动画|头像和标志|编程语言图标|直角|多彩图标和图表|重置|添加到 README|取消选择',
ja:'テーマ|アクセントカラー|アニメーション|プロフィール画像とロゴ|プログラミング言語のアイコン|角丸なし|アイコンとグラフを多色表示|リセット|README に追加|選択を解除',
ko:'테마|강조 색상|애니메이션|프로필 사진과 로고|프로그래밍 언어 아이콘|직각 모서리|여러 색상의 아이콘과 차트|초기화|README에 추가|선택 해제',
vi:'Giao diện|Màu nhấn|Hiệu ứng động|Ảnh đại diện và logo|Biểu tượng ngôn ngữ lập trình|Góc vuông|Biểu tượng và biểu đồ nhiều màu|Đặt lại|Thêm vào README|Bỏ chọn',
th:'ธีม|สีเน้น|ภาพเคลื่อนไหว|รูปโปรไฟล์และโลโก้|ไอคอนภาษาโปรแกรม|มุมฉาก|ไอคอนและแผนภูมิหลายสี|รีเซ็ต|เพิ่มใน README|ยกเลิกการเลือก',
id:'Tema|Warna aksen|Animasi|Foto profil dan logo|Ikon bahasa pemrograman|Sudut siku-siku|Ikon dan grafik berwarna|Atur ulang|Tambahkan ke README|Batalkan pilihan'
};
function appearanceWords(){return (appearanceCopy[lang]||appearanceCopy.en).split('|')}
function nameControls(){
 const names=appearanceWords();
 all('[data-ap]').forEach(x=>x.textContent=names[Number(x.dataset.ap)]);
 el('goalName').textContent=l[20];
 el('mode').ariaLabel=names[0];el('color').ariaLabel=names[1]+' RGB';el('square').ariaLabel=names[5];
 el('monoLabel').textContent=editorWord(1);
 el('detailHelp').textContent=tr('Keskin köşeler kartın dış çerçevesini düzleştirir. Yıldız hedefi sadece deponun hedef kartını etkiler.','Square corners remove the card’s outer rounding. The star target only affects the repository goal card.','');
 el('detailHelp').hidden=!el('detailHelp').textContent;
 document.querySelector('#how a').href=document.querySelector('footer a').href=lang==='tr'?'guide.html':'guide-en.html';
}
function resetAppearance(){
 custom=false;palette='Orbit';
 for(const id of ['motion','avatars','icons'])el(id).checked=true;
 el('square').checked=false;el('mono').checked=false;el('mode').value='auto';el('stars').value=100;paint()
}
