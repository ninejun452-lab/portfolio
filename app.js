(function () {
  'use strict';

  function img(path) {
    return encodeURI(path);
  }

  var PROJECTS = [
    { title: 'รางวัลแข่งขันติวชิงทุนระดับป.2', tag: 'รางวัล', desc: 'ติวและนำนักเรียนระดับ ป.2 เข้าร่วมแข่งขันชิงทุนส่งเสริมการศึกษา', image: 'images/d14e3b86-767e-4830-8d83-e3747d715ab5.jfif' },
    { title: 'กิจกรรมนักคิดจิ๋วพิชิตเลขไว', tag: 'กิจกรรม', desc: 'มอบรางวัลและของขวัญให้นักเรียนที่เข้าร่วมกิจกรรมพัฒนาทักษะการคิดเลขเร็ว', image: 'images/LINE_ALBUM_รับรางวัลคณิตศาสตร์_260719_1.jpg' },
    { title: 'โครงงาน ตวงให้เป๊ะ เสิร์ฟให้ปัง', tag: 'โครงงาน', desc: 'ประกวดโครงงานวิชาการ ได้รับรางวัลรองชนะเลิศอันดับที่ 1 ระดับประถมตอนต้น', image: 'images/pasted-1784470933828-0.png' },
    { title: 'แผนการจัดการเรียนรู้', tag: 'แผนการสอน', desc: 'วิชาคณิตศาสตร์ ชั้นประถมศึกษาปีที่ 2 เรื่อง การบวกและการลบจำนวนนับไม่เกิน 1,000 ภาคเรียนที่ 1 ปีการศึกษา 2568', image: 'images/pasted-1784472248976-0.png' },
  ];

  var SLIDE_IMAGES = [
    'images/LINE_ALBUM_1422025_250720_1.jpg',
    'images/LINE_ALBUM_วันวิชาการวันวิทยาศาสตร์_250120_1.jpg',
    'images/323760_0.jpg',
    'images/6b56bfec-1863-4c7e-9386-d7053f8f74b3.jfif',
    'images/972467e2-25ea-48bf-af9b-e8fb16c14458.jfif',
  ];

  var WORK_PHOTOS = [
    'images/LINE_ALBUM_1422025_250720_1.jpg',
    'images/LINE_ALBUM_วันวิชาการวันวิทยาศาสตร์_250120_1.jpg',
    'images/323760_0.jpg',
    'images/6b56bfec-1863-4c7e-9386-d7053f8f74b3.jfif',
    'images/972467e2-25ea-48bf-af9b-e8fb16c14458.jfif',
    'images/d14e3b86-767e-4830-8d83-e3747d715ab5.jfif',
    'images/LINE_ALBUM_รับรางวัลคณิตศาสตร์_260719_1.jpg',
    'images/pasted-1784470933828-0.png',
    'images/LINE_ALBUM_นิทรรศเขตเครือข่าย_250528_1.jpg',
    'images/LINE_ALBUM_แข่งขันทักษะคณิตศาสตร์2568_260719_1.jpg',
    'images/1ebd9ab8-1e7d-4a8f-acde-89e84637c2a9-c8f1eb01.jfif',
    'images/2d2bef3c-f9f4-4166-a3b5-6d5480b8c2eb-1a4e030f.jfif',
    'images/44c2f396-730e-42d0-bfb6-0ec9aaf3da1b-2f3ca55b.jfif',
    'images/82ca1370-979e-43e2-b402-6fe20a353ee5-96c03ce9.jfif',
    'images/268eb5ff-cb1e-4b8c-8c05-4069871ee598-a2ef99ad.jfif',
    'images/323765_0.jpg',
    'images/f2ae7efd-4708-4511-a8d8-b0961d496d72.jfif',
    'images/LINE_ALBUM_1372026_260719_1-b7b06720.jpg',
    'images/LINE_ALBUM_Pre RT68_260719_1-e20bf852.jpg',
    'images/LINE_ALBUM_ผ้าป่าการศึกษา ปี 68_250721_5.jpg',
    'images/LINE_ALBUM_กิจกรรม Day Camp ปีการศึกษา 2569_260719_6.jpg',
    'images/LINE_ALBUM_ขายของ2.jpg',
    'images/LINE_ALBUM_ค่ายวิชาการ _สัปดาห์วิทย์_260719_1.jpg',
    'images/LINE_ALBUM_ทดสอบการอ่านประจำเดือน2568_260719_2.jpg',
    'images/LINE_ALBUM_ทักษะอาชีพ69_260719_1.jpg',
    'images/LINE_ALBUM_ทัศนศึกษา69_260707_1.jpg',
    'images/LINE_ALBUM_นิเทศการสอน 2567_250720_1.jpg',
    'images/LINE_ALBUM_ประชุมชิงทุน_260719_1.jpg',
    'images/S__7962693_0.jpg',
    'images/S__7962699_0.jpg',
    'images/S__7962700(1).jpg',
    'images/S__7962704(1).jpg',
    'images/S__7962721_0.jpg',
    'images/LINE_ALBUM_ภาพชิงทุน13968_260719_3.jpg',
    'images/LINE_ALBUM_ภาพชิงทุน13968_260719_5.jpg',
    'images/LINE_ALBUM_อบรม chrome book_260707_1.jpg',
    'images/S__7962679_0.jpg',
    'images/LINE_ALBUM_ทำบุญปีใหม่ 68_250120_5.jpg',
    'images/LINE_ALBUM_วันเด็ก 68_250120_2.jpg',
    'images/50664.jpg',
    'images/LINE_ALBUM_กิจกรรมค่ายคณิต+วิชาการ-2567_250120_5.jpg',
  ];

  var LICENSES = ['images/pasted-1784471272231-0.png', 'images/pasted-1784471298424-0.png'];

  var CERTIFICATES = [
    'images/2ee698d1-ea6a-4dba-a241-15e162d6123f.jfif',
    'images/326337_0.jpg',
    'images/326338_0.jpg',
    'images/326339_0.jpg',
    'images/326341_0.jpg',
    'images/326342_0.jpg',
    'images/326343_0.jpg',
  ];

  var EDUCATION = [
    { level: 'ประถมศึกษา', school: 'โรงเรียนพรมราษฎร์รังสรรค์', logo: 'images/images__1_-removebg-preview.png' },
    { level: 'มัธยมศึกษา', school: 'โรงเรียนมัธยมวัดสิงห์', logo: 'images/mws_2_-removebg-preview.png' },
    { level: 'ปริญญาตรี', school: 'คณะศึกษาศาสตร์ สาขาวิชาคณิตศาสตร์ มหาวิทยาลัยศิลปากร', logo: 'images/SU.png' },
  ];

  var DUTIES = [
    { n: 1, text: 'สอนในรายวิชาคณิตศาสตร์ ป.2' },
    { n: 2, text: 'สอนในรายวิชาวิทยาศาสตร์ ป.2' },
    { n: 3, text: 'ดูแลกิจกรรมนักคิดจิ๋วพิชิตเลขไว' },
    { n: 4, text: 'ดูแลกิจกรรมห้องเรียนสวยสะอาดบรรยากาศวิชาการ' },
    { n: 5, text: 'ติวสอบชิงทุนส่งเสริมการศึกษา ประเภทเรียนดี วิชาคณิตศาสตร์ ป.2' },
  ];

  var SKILLS = ['ออกแบบหลักสูตร', 'การสอนแบบ Active Learning', 'การวัดและประเมินผล', 'สื่อดิจิทัลเพื่อการเรียนรู้', 'การวิจัยในชั้นเรียน', 'การให้คำปรึกษาผู้เรียน', 'ทักษะด้านคอมพิวเตอร์', 'การตัดต่อวิดีโอ', 'การตัดต่อรูปภาพ', 'Word', 'Excel', 'PowerPoint'];

  var TIMELINE = [
    { period: 'ปัจจุบัน · 1 ปี 11 เดือน', role: 'ครูผู้ช่วย โรงเรียนบางขุนเทียนศึกษา กรุงเทพมหานคร', desc: 'สังกัดสำนักงานเขตบางขุนเทียน กรุงเทพมหานคร วิชาเอกคณิตศาสตร์ วันบรรจุเข้ารับราชการ 23 กรกฎาคม 2567' },
    { period: '6 เดือน', role: 'ฝึกสอน วิชาคณิตศาสตร์ โรงเรียนโพรงมะเดื่อ นครปฐม', desc: 'ฝึกประสบการณ์วิชาชีพครูเต็มรูปแบบ สอนวิชาคณิตศาสตร์' },
    { period: '1 เดือน', role: 'สังเกตการสอน วิชาคณิตศาสตร์ โรงเรียนมัธยมวัดหนองแขม กรุงเทพมหานคร', desc: 'สังเกตการจัดการเรียนการสอนวิชาคณิตศาสตร์ในชั้นเรียนจริง' },
    { period: '31 พ.ค. 2544', role: 'วัน/เดือน/ปีเกิด', desc: 'เกิดวันที่ 31 พฤษภาคม 2544' },
  ];

  function el(tag, attrs, children) {
    var e = document.createElement(tag);
    for (var k in attrs || {}) {
      if (k === 'text') e.textContent = attrs[k];
      else e.setAttribute(k, attrs[k]);
    }
    (children || []).forEach(function (c) { e.appendChild(c); });
    return e;
  }

  function renderFeatured() {
    var grid = document.getElementById('featured-grid');
    grid.innerHTML = '';
    PROJECTS.slice(0, 3).forEach(function (p) {
      var card = el('a', { class: 'card', href: '#/portfolio' });
      card.appendChild(el('img', { src: img(p.image), alt: p.title }));
      card.appendChild(el('p', { class: 'card-tag', text: p.tag }));
      card.appendChild(el('h3', { class: 'card-title', text: p.title }));
      card.appendChild(el('p', { class: 'card-desc', text: p.desc }));
      grid.appendChild(card);
    });
  }

  function renderProjects() {
    var grid = document.getElementById('projects-grid');
    grid.innerHTML = '';
    PROJECTS.forEach(function (p) {
      var card = el('div', {});
      card.appendChild(el('img', { class: 'card-img', src: img(p.image), alt: p.title, style: 'width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:4px;display:block' }));
      var head = el('div', { class: 'project-head' });
      head.appendChild(el('h3', { text: p.title }));
      head.appendChild(el('span', { class: 'project-tag', text: p.tag }));
      card.appendChild(head);
      card.appendChild(el('p', { class: 'project-desc', text: p.desc }));
      grid.appendChild(card);
    });
  }

  function renderCertificates() {
    var grid = document.getElementById('certificates-grid');
    grid.innerHTML = '';
    CERTIFICATES.forEach(function (c) {
      grid.appendChild(el('img', { class: 'cert-img', src: img(c), alt: 'เกียรติบัตร' }));
    });
  }

  function renderWorkPhotos() {
    var wrap = document.getElementById('work-photos');
    wrap.innerHTML = '';
    WORK_PHOTOS.forEach(function (w) {
      wrap.appendChild(el('img', { src: img(w), alt: 'ภาพการปฏิบัติงาน', loading: 'lazy' }));
    });
  }

  function renderEducation() {
    var wrap = document.getElementById('education-list');
    wrap.innerHTML = '';
    EDUCATION.forEach(function (e) {
      var row = el('div', { class: 'edu-row' });
      row.appendChild(el('img', { src: img(e.logo), alt: e.school }));
      row.appendChild(el('span', { class: 'edu-level', text: e.level }));
      row.appendChild(el('p', { class: 'edu-school', text: e.school }));
      wrap.appendChild(row);
    });
  }

  function renderLicenses() {
    var grid = document.getElementById('licenses-grid');
    grid.innerHTML = '';
    LICENSES.forEach(function (l) {
      grid.appendChild(el('img', { class: 'license-img', src: img(l), alt: 'ใบประกอบวิชาชีพครู' }));
    });
  }

  function renderSkills() {
    var wrap = document.getElementById('skills-list');
    wrap.innerHTML = '';
    SKILLS.forEach(function (s) {
      wrap.appendChild(el('span', { class: 'pill', text: s }));
    });
  }

  function renderDuties() {
    var wrap = document.getElementById('duties-list');
    wrap.innerHTML = '';
    DUTIES.forEach(function (d) {
      var row = el('div', { class: 'duty-row' });
      row.appendChild(el('span', { class: 'duty-n', text: d.n + '.' }));
      row.appendChild(el('p', { class: 'duty-text', text: d.text }));
      wrap.appendChild(row);
    });
  }

  function renderTimeline() {
    var wrap = document.getElementById('timeline-list');
    wrap.innerHTML = '';
    TIMELINE.forEach(function (t) {
      var row = el('div', { class: 'timeline-row' });
      row.appendChild(el('span', { class: 'timeline-period', text: t.period }));
      var right = el('div', {});
      right.appendChild(el('h3', { class: 'timeline-role', text: t.role }));
      right.appendChild(el('p', { class: 'timeline-desc', text: t.desc }));
      row.appendChild(right);
      wrap.appendChild(row);
    });
  }

  function renderSlides() {
    var wrap = document.getElementById('hero-slides');
    wrap.innerHTML = '';
    SLIDE_IMAGES.forEach(function (src, i) {
      var image = el('img', { src: img(src), alt: 'ภาพกิจกรรม' });
      if (i === 0) image.classList.add('active');
      wrap.appendChild(image);
    });
  }

  var slideIndex = 0;
  var slideTimer = null;

  function startSlideshow() {
    var slides = document.querySelectorAll('#hero-slides img');
    if (!slides.length) return;
    if (slideTimer) clearInterval(slideTimer);
    slideTimer = setInterval(function () {
      slides[slideIndex].classList.remove('active');
      slideIndex = (slideIndex + 1) % slides.length;
      slides[slideIndex].classList.add('active');
    }, 3500);
  }

  var ROUTES = {
    '': 'home',
    '/': 'home',
    '/about': 'about',
    '/portfolio': 'portfolio',
    '/work': 'work',
  };

  var PAGES = ['home', 'about', 'portfolio', 'work'];

  function currentRoute() {
    var hash = window.location.hash.replace(/^#/, '');
    return ROUTES.hasOwnProperty(hash) ? ROUTES[hash] : 'home';
  }

  function setActivePage(page) {
    PAGES.forEach(function (p) {
      var section = document.getElementById('page-' + p);
      section.hidden = p !== page;
    });
    document.querySelectorAll('.site-nav a, .brand').forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('data-nav') === page);
    });
    window.scrollTo(0, 0);
  }

  function router() {
    setActivePage(currentRoute());
  }

  document.addEventListener('DOMContentLoaded', function () {
    renderFeatured();
    renderProjects();
    renderCertificates();
    renderWorkPhotos();
    renderEducation();
    renderLicenses();
    renderSkills();
    renderDuties();
    renderTimeline();
    renderSlides();
    startSlideshow();

    window.addEventListener('hashchange', router);
    router();
  });
})();
