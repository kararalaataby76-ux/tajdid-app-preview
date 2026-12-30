// A new editorial front page for the preview. Navigation and local drafts remain in app-v5.js.
home=()=>{
  const ar=state.lang==='ar';
  const say=(a,b)=>ar?a:b;
  return `<div class="folio-home">
    <section class="folio-hero">
      <div class="folio-meta"><span>TAJDID / ${say('البصرة','BASRA')}</span><span>${say('الفكر · الثقافة · البحث','THOUGHT · CULTURE · RESEARCH')}</span><span>2026</span></div>
      <div class="folio-lead">
        <div class="folio-intro"><span class="folio-eyebrow">${say('مركز تجديد للفكر والثقافة','TAJDID CENTER FOR THOUGHT & CULTURE')}</span><h1>${say('الفكر والثقافة<br><em>من البصرة.</em>','Thought and culture<br><em>from Basra.</em>')}</h1><p>${say('مساحة للبحث، والكتاب، والحوار. تابع نشاطات المركز ومجلاته وإصداراته من مكان واحد.','A space for research, books and dialogue. Explore the Center’s work in one place.')}</p><button class="folio-link" data-section="about">${say('تعرّف على المركز','About the Center')} <span>↗</span></button></div>
        <div class="folio-visual"><img src="${officialImages.conference}" alt="${say('من نشاطات مركز تجديد','A Tajdid Center event')}" fetchpriority="high"><div class="folio-photo-label"><span>01 / ${say('من أرشيف المركز','FROM THE CENTER')}</span><strong>${say('حوارٌ يتجدد','An ongoing conversation')}</strong></div></div>
      </div>
      <div class="folio-hero-foot"><span>01 — 04</span><span>${say('تصفّح لتكتشف المزيد','SCROLL TO EXPLORE')} ↓</span></div>
    </section>
    <section class="folio-section folio-activity">
      <div class="folio-section-head"><span>02 / ${say('الحياة الثقافية','CULTURAL LIFE')}</span><h2>${say('النشاطات','Activities')}</h2><button class="folio-link" data-section="activities">${say('جميع النشاطات','All activities')} <span>↗</span></button></div>
      <div class="folio-activity-grid"><button class="folio-activity-image" data-section="activities"><img loading="lazy" src="${officialImages.visit}" alt="${say('زيارة وفد المركز لمكتبة الروضة الحيدرية','A Center delegation visit')}"><span>${say('زيارات وشراكات','VISITS & PARTNERSHIPS')}</span></button><div class="folio-activity-copy"><span class="folio-rule-num">01 / TAJDID</span><h3>${say('المعرفة تلتقي<br>بالناس.','Knowledge meets<br>people.')}</h3><p>${say('لقاءات وندوات وزيارات تنقل النقاش من قاعة الندوة إلى الفضاء الثقافي الأوسع.','Meetings, seminars and visits carry conversation beyond the lecture hall.')}</p><button class="folio-link" data-section="activities">${say('اقرأ عن النشاطات','Explore activities')} <span>↗</span></button></div></div>
    </section>
    <section class="folio-section folio-journals"><div class="folio-journal-copy"><span>03 / RESEARCH JOURNALS</span><h2>${say('المجلات<br>العلمية','Research<br>journals')}</h2><p>${say('ثلاث مجلات، ومساحات مختلفة للبحث والنقاش العلمي.','Three journals and distinct spaces for academic discussion.')}</p><div class="folio-journal-links"><button data-section="ethics">${say('مجلة أخلاق','Ethics')} <span>↗</span></button><button data-section="quran">${say('مجلة قرآنيات','Quraniyat')} <span>↗</span></button><button data-section="semiramis">${say('مجلة سميراميس','Semiramis')} <span>↗</span></button></div></div><button class="folio-journal-cover" data-section="ethics"><img loading="lazy" src="${officialImages.ethics}" alt="${say('غلاف العدد العاشر من مجلة أخلاق','Ethics journal cover')}"><span>${say('العدد العاشر / مجلة أخلاق','ISSUE 10 / ETHICS')}</span></button></section>
    <section class="folio-section folio-publishing"><div class="folio-section-head"><span>04 / DAR TAJDID</span><h2>${say('دار تجديد<br>للطباعة والنشر','Dar Tajdid<br>Publishing')}</h2></div><div class="folio-publishing-grid"><div><p>${say('من الفكرة إلى الصفحة: كتب ودراسات ومجلات وترجمات ضمن مشروع الدار الثقافي.','From idea to page: books, studies, journals and translations.')}</p><button class="folio-link" data-section="dar">${say('هوية الدار','The house')} <span>↗</span></button><button class="folio-link" data-section="publications">${say('الإصدارات','Publications')} <span>↗</span></button></div><img loading="lazy" src="${officialImages.book}" alt="${say('أحد إصدارات دار تجديد','A Dar Tajdid publication')}"></div></section>
    <div class="folio-end"><span>TAJDID CENTER · BASRA</span><button data-nav="contact">${say('تواصل معنا','Contact us')} ↗</button></div>
  </div>`;
};
render();
