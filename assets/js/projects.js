/* Case-study data + modal. Text is bilingual: [en, vi]. */
(() => {
  const P = 'assets/img/projects/';
  const projects = [
    {
      slug: 'hawee-revit', color: '#3fd095', kind: 'bim',
      title: 'Hawee Shop Revit',
      kicker: ['BIM · Revit API', 'BIM · Revit API'],
      tag: ['A custom Revit ribbon that turns MEP modeling and documentation into a few clicks.', 'Ribbon Revit riêng giúp dựng mô hình và làm hồ sơ MEP chỉ với vài cú click.'],
      period: '03/2026 – 08/2026', role: ['C# Developer', 'Lập trình viên C#'], type: ['Internal tool at Hicas Software', 'Công cụ nội bộ tại Hicas Software'], platform: 'Revit · .NET',
      imgs: [[P + 'hawee-revit-ribbon.jpg', ['HAWEE SHOP ribbon with commands grouped by system and a 3D view of generated pipes', 'Ribbon HAWEE SHOP với các lệnh theo hệ và view 3D các ống được tạo']],
             [P + 'hawee-revit-plan.jpg', ['Generated plan view with dimensions, tags and keyplan', 'Mặt bằng được sinh tự động kèm dim, tag và keyplan']]],
      overview: ['Hawee Shop is an add-in for Revit with a ribbon of 20+ commands used by the MEP team. It covers the work that eats the most time on a shop drawing project: modeling the four systems, processing pipes and fittings, then dimensioning, tagging and producing keyplans.', 'Hawee Shop là add-in Revit với ribbon hơn 20 lệnh cho đội MEP. Nó xử lý những việc tốn thời gian nhất khi làm shop drawing: dựng mô hình bốn hệ, xử lý ống và phụ kiện, rồi dim, tag và tạo keyplan.'],
      problem: ['Drafting MEP shop drawings by hand is repetitive: the same pipe splits, fittings, tags and dimensions on every floor and every project, and small inconsistencies slip in.', 'Làm shop drawing MEP thủ công rất lặp lại: cùng một kiểu cắt ống, phụ kiện, tag và dim ở mọi tầng, mọi dự án, và dễ phát sinh sai lệch nhỏ.'],
      features: [[['3D MEP modeling', 'Dựng mô hình MEP 3D'], ['Commands for four systems: fire protection, plumbing, HVAC and electrical.', 'Các lệnh cho bốn hệ: PCCC, cấp thoát nước, HVAC và điện.']],
                 [['Pipe & fitting processing', 'Xử lý ống & phụ kiện'], ['Component extraction and automatic assembly of pipe runs.', 'Tách cấu kiện và tự động lắp ráp tuyến ống.']],
                 [['Auto dimension & tag', 'Tự động dim & tag'], ['Dimensions and tags placed consistently across views.', 'Dim và tag đặt nhất quán trên các view.']],
                 [['Keyplan generation', 'Tạo keyplan'], ['Zone keyplans created from the model for each sheet.', 'Keyplan theo vùng được tạo từ mô hình cho từng sheet.']],
                 [['JSON data exchange', 'Trao đổi dữ liệu JSON'], ['Import and export data so other tools can plug in.', 'Nhập/xuất dữ liệu để các công cụ khác kết nối được.']],
                 [['AI assistant in Revit', 'Trợ lý AI trong Revit'], ['An assistant inside the add-in for common modeling tasks.', 'Trợ lý ngay trong add-in cho các tác vụ dựng mô hình thường gặp.']]],
      flow: [['Revit model', 'Mô hình Revit'], ['Revit API · C#', 'Revit API · C#'], ['Process pipes & fittings', 'Xử lý ống & phụ kiện'], ['Tags, dims, keyplans', 'Tag, dim, keyplan'], ['Sheets & assemblies', 'Sheet & assembly']],
      stack: ['C#', '.NET Framework', 'Revit API', 'WPF', 'JSON'],
      takeaways: [['Keeping business logic apart from Revit API code makes commands easier to test and reuse.', 'Tách logic nghiệp vụ khỏi code Revit API giúp lệnh dễ kiểm thử và tái sử dụng.'], ['Working in transactions and in the Revit document lifecycle taught me to design commands defensively.', 'Làm việc với transaction và vòng đời document trong Revit dạy mình thiết kế lệnh một cách phòng thủ.']],
      links: [], note: ['Internal company tool, so there is no public link or repository.', 'Công cụ nội bộ của công ty nên không có link hay repository công khai.']
    },
    {
      slug: 'hawee-cad', color: '#48b4f0', kind: 'bim',
      title: 'Hawee Shop CAD',
      kicker: ['CAD · AutoCAD .NET API', 'CAD · AutoCAD .NET API'],
      tag: ['Generates a complete shop drawing set in AutoCAD from a structured Excel file.', 'Sinh trọn bộ shop drawing trong AutoCAD từ file Excel có cấu trúc.'],
      period: '05/2026 – 08/2026', role: ['C# Developer', 'Lập trình viên C#'], type: ['Internal tool at Hicas Software', 'Công cụ nội bộ tại Hicas Software'], platform: 'AutoCAD · .NET',
      imgs: [[P + 'hawee-cad-keyplan.jpg', ['Corridor lighting conduit plan split into five zones', 'Mặt bằng ống luồn dây chiếu sáng hành lang chia thành năm vùng']],
             [P + 'hawee-cad-sheet.jpg', ['Sheet for zone 3 with title block and keyplan', 'Sheet của vùng 3 với khung tên và keyplan']]],
      overview: ['An AutoCAD add-in that reads a structured Excel file and builds the whole shop drawing set: cover sheet, index, general notes, plans, keyplans, schematics and details for apartments, corridors and basements.', 'Add-in AutoCAD đọc file Excel có cấu trúc rồi dựng cả bộ shop drawing: bìa, mục lục, ghi chú chung, mặt bằng, keyplan, sơ đồ nguyên lý và chi tiết cho căn hộ, hành lang và tầng hầm.'],
      problem: ['Producing dozens of sheets with the right layouts, viewports, scales, layers and title blocks is slow and error-prone when done one sheet at a time.', 'Làm hàng chục sheet với đúng layout, viewport, tỉ lệ, layer và khung tên là việc chậm và dễ sai nếu làm từng sheet.'],
      features: [[['Excel-driven', 'Điều khiển bằng Excel'], ['One spreadsheet describes the sheets and what goes on them.', 'Một bảng tính mô tả các sheet và nội dung của chúng.']],
                 [['Layouts & viewports', 'Layout & viewport'], ['Layouts and viewports created with the right scale and window.', 'Layout và viewport được tạo đúng tỉ lệ và khung nhìn.']],
                 [['Layers & title blocks', 'Layer & khung tên'], ['Standard layers applied and title blocks filled from data.', 'Áp dụng layer chuẩn và điền khung tên từ dữ liệu.']],
                 [['Keyplans per zone', 'Keyplan theo vùng'], ['Large plans split into zones, each with its own keyplan.', 'Mặt bằng lớn được chia vùng, mỗi vùng có keyplan riêng.']]],
      flow: [['Excel file', 'File Excel'], ['Read & map data', 'Đọc & ánh xạ dữ liệu'], ['AutoCAD .NET API', 'AutoCAD .NET API'], ['Layouts & viewports', 'Layout & viewport'], ['Shop drawing set (DWG)', 'Bộ shop drawing (DWG)']],
      stack: ['C#', '.NET Framework', 'AutoCAD .NET API', 'Excel'],
      takeaways: [['Data-driven generation beats drawing sheet by sheet: change the spreadsheet, regenerate the set.', 'Sinh bản vẽ theo dữ liệu hiệu quả hơn vẽ từng sheet: sửa bảng tính rồi sinh lại cả bộ.'], ['Learned the AutoCAD database model: layouts, viewports and block references.', 'Hiểu mô hình database của AutoCAD: layout, viewport và block reference.']],
      links: [], note: ['Internal company tool, so there is no public link or repository.', 'Công cụ nội bộ của công ty nên không có link hay repository công khai.']
    },
    {
      slug: 'restx', color: '#ff8a4c', kind: 'web',
      title: 'RestX',
      kicker: ['Web · SaaS', 'Web · SaaS'],
      tag: ['A multi-tenant platform where every restaurant gets its own site, menu and admin.', 'Nền tảng multi-tenant: mỗi nhà hàng có website, thực đơn và trang quản trị riêng.'],
      period: '01/2026 – 05/2026', role: ['Backend Developer', 'Lập trình viên Backend'], type: ['Capstone project (team)', 'Đồ án tốt nghiệp (nhóm)'], platform: 'Web · Mobile web',
      imgs: [[P + 'restx-landing.jpg', ['RestX tenant website for a restaurant', 'Website của một nhà hàng trên RestX']],
             [P + 'restx-admin-menu.jpg', ['Admin screen for managing the menu', 'Màn hình admin quản lý thực đơn']],
             [P + 'restx-mobile.jpg', ['Mobile ordering view', 'Giao diện gọi món trên điện thoại']]],
      overview: ['RestX lets a restaurant go online without building its own system. Each restaurant (a tenant) gets its own site, menu and admin area, while customers order from their phone and staff see orders arrive live.', 'RestX giúp nhà hàng lên mạng mà không phải tự xây hệ thống. Mỗi nhà hàng (tenant) có website, thực đơn và khu vực quản trị riêng; khách gọi món bằng điện thoại, nhân viên thấy đơn đến trực tiếp.'],
      problem: ['Small restaurants juggle paper orders and scattered tools. They need online ordering and menu management without a developer, and the platform has to keep each restaurant\'s data separate.', 'Nhà hàng nhỏ phải xoay xở với order giấy và nhiều công cụ rời rạc. Họ cần gọi món online và quản lý thực đơn mà không cần lập trình viên, còn nền tảng phải tách dữ liệu từng nhà hàng.'],
      features: [[['Multi-tenant', 'Multi-tenant'], ['Each restaurant has isolated data, its own site and branding.', 'Mỗi nhà hàng có dữ liệu tách biệt, website và thương hiệu riêng.']],
                 [['Real-time orders', 'Đơn hàng thời gian thực'], ['SignalR pushes new orders and status changes instantly.', 'SignalR đẩy đơn mới và đổi trạng thái ngay lập tức.']],
                 [['Auth & roles', 'Xác thực & phân quyền'], ['Role-based access for owners, staff and customers.', 'Phân quyền theo vai trò cho chủ quán, nhân viên và khách.']],
                 [['Payment integration', 'Tích hợp thanh toán'], ['Online payment hooked into the order flow.', 'Thanh toán online gắn vào luồng đặt món.']],
                 [['Menu management', 'Quản lý thực đơn'], ['Admin screen to edit dishes, prices and availability.', 'Màn hình admin sửa món, giá và tình trạng còn/hết.']],
                 [['AI-assisted suggestions', 'Gợi ý hỗ trợ AI'], ['AI-assisted recommendations for dishes.', 'Gợi ý món có hỗ trợ AI.']]],
      flow: [['Customer on phone', 'Khách trên điện thoại'], ['ReactJS front end', 'Front end ReactJS'], ['ASP.NET Core API', 'API ASP.NET Core'], ['SQL Server (per tenant)', 'SQL Server (theo tenant)'], ['SignalR → staff screen', 'SignalR → màn hình nhân viên']],
      stack: ['ASP.NET Core', 'ReactJS', 'SQL Server', 'SignalR', 'REST', 'JWT'],
      takeaways: [['Designing tenant isolation early avoids painful rewrites later.', 'Thiết kế tách biệt tenant từ sớm giúp tránh phải viết lại về sau.'], ['SignalR made the real-time order flow simple once connections and groups were modeled per tenant.', 'SignalR làm luồng đơn hàng thời gian thực đơn giản khi kết nối và group được thiết kế theo tenant.']],
      links: [['Live demo', 'Xem demo', 'https://ngupho.restx.food'], ['GitHub', 'GitHub', 'https://github.com/Royjev/RestX-API-main']]
    },
    {
      slug: 'alphaedu', color: '#a78bfa', kind: 'web',
      title: 'AlphaEdu',
      kicker: ['Web · EdTech', 'Web · EdTech'],
      tag: ['A digital contact book connecting parents, teachers and students.', 'Sổ liên lạc điện tử kết nối phụ huynh, giáo viên và học sinh.'],
      period: '09/2025 – 12/2025', role: ['Backend Developer', 'Lập trình viên Backend'], type: ['University project (team)', 'Dự án đại học (nhóm)'], platform: 'Web',
      imgs: [[P + 'alphaedu-landing.jpg', ['AlphaEdu landing page', 'Trang chủ AlphaEdu']]],
      overview: ['AlphaEdu is a communication portal for schools. Parents follow their child\'s progress, teachers post updates, and a rule-based analysis module flags students who may need help early.', 'AlphaEdu là cổng liên lạc cho trường học. Phụ huynh theo dõi tiến độ của con, giáo viên đăng cập nhật, và module phân tích theo luật cảnh báo sớm những học sinh có thể cần hỗ trợ.'],
      problem: ['Information between school and home is slow and scattered. Parents learn about problems late, and teachers have no simple way to spot trends.', 'Thông tin giữa trường và gia đình chậm và rời rạc. Phụ huynh biết vấn đề muộn, giáo viên không có cách đơn giản để nhận ra xu hướng.'],
      features: [[['Three roles', 'Ba vai trò'], ['Parents, teachers and students each see what they need.', 'Phụ huynh, giáo viên và học sinh mỗi bên thấy đúng thứ cần.']],
                 [['REST API + JWT', 'REST API + JWT'], ['Secure API with token authentication and role-based access.', 'API bảo mật với JWT và phân quyền theo vai trò.']],
                 [['Real-time updates', 'Cập nhật thời gian thực'], ['SignalR notifications for new messages and results.', 'Thông báo SignalR cho tin nhắn và kết quả mới.']],
                 [['Early warnings', 'Cảnh báo sớm'], ['Rule-based AI analysis of progress flags students at risk.', 'Phân tích theo luật bằng AI đánh dấu học sinh có nguy cơ.']]],
      flow: [['Parent / Teacher / Student', 'Phụ huynh / Giáo viên / Học sinh'], ['ReactJS', 'ReactJS'], ['ASP.NET Core (layered)', 'ASP.NET Core (phân lớp)'], ['EF Core · SQL Server', 'EF Core · SQL Server'], ['SignalR notifications', 'Thông báo SignalR']],
      stack: ['ASP.NET Core', 'ReactJS', 'EF Core', 'SQL Server', 'SignalR', 'JWT'],
      takeaways: [['A layered architecture (controllers, services, repositories) kept the codebase easy to extend as the team grew.', 'Kiến trúc phân lớp (controller, service, repository) giúp mã nguồn dễ mở rộng khi nhóm lớn dần.'], ['Starting with simple rules before ML gave useful warnings with no training data.', 'Bắt đầu bằng luật đơn giản thay vì ML cho cảnh báo hữu ích mà không cần dữ liệu huấn luyện.']],
      links: [['Live demo', 'Xem demo', 'https://alpha-edu-three.vercel.app/'], ['GitHub', 'GitHub', 'https://github.com/Royjev/AlphaEdu-API']]
    }
  ];

  const dlg = document.getElementById('case'), body = document.getElementById('case-body');
  if (!dlg) return;
  const shell = dlg.querySelector('.case-shell');
  const bi = ([en, vi]) => `<span class="en">${en}</span><span class="vi">${vi}</span>`;
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let cur = -1, shot = 0;

  const render = i => {
    const p = projects[i]; cur = i; shot = 0;
    const multi = p.imgs.length > 1;
    body.style.setProperty('--a', p.color);
    body.innerHTML = `
      <header class="c-head"><p class="kicker" style="--a:${p.color}">${bi(p.kicker)}</p><h2>${p.title}</h2><p class="tag">${bi(p.tag)}</p></header>
      <div class="c-gal"><div class="c-main" data-zoom>${multi ? '<button class="c-arrow l" aria-label="Previous image">‹</button><button class="c-arrow r" aria-label="Next image">›</button>' : ''}<img alt=""></div>
        ${multi ? `<div class="c-thumbs">${p.imgs.map((m, k) => `<button data-k="${k}" aria-label="Image ${k + 1}"><img src="${m[0]}" alt=""></button>`).join('')}</div>` : ''}
        <p class="c-cap"></p></div>
      <div class="c-meta">
        <div><small>${bi(['Period', 'Thời gian'])}</small><b>${p.period}</b></div>
        <div><small>${bi(['Role', 'Vai trò'])}</small><b>${bi(p.role)}</b></div>
        <div><small>${bi(['Type', 'Loại'])}</small><b>${bi(p.type)}</b></div>
        <div><small>${bi(['Platform', 'Nền tảng'])}</small><b>${p.platform}</b></div>
      </div>
      <section class="c-sec"><h4>${bi(['Overview', 'Tổng quan'])}</h4><p>${bi(p.overview)}</p></section>
      <section class="c-sec"><h4>${bi(['The problem', 'Bài toán'])}</h4><p>${bi(p.problem)}</p></section>
      <section class="c-sec"><h4>${bi(['Key features', 'Tính năng chính'])}</h4><div class="c-feat">${p.features.map(f => `<div><b>${bi(f[0])}</b><span>${bi(f[1])}</span></div>`).join('')}</div></section>
      <section class="c-sec"><h4>${bi(['How it works', 'Cách hoạt động'])}</h4><div class="flow-chain">${p.flow.map(f => `<span>${bi(f)}</span>`).join('<i>→</i>')}</div></section>
      <section class="c-sec"><h4>${bi(['Tech stack', 'Công nghệ'])}</h4><p class="chips" style="--a:${p.color};margin:0">${p.stack.map(s => `<span>${s}</span>`).join('')}</p></section>
      <section class="c-sec"><h4>${bi(['What I learned', 'Mình học được'])}</h4><ul>${p.takeaways.map(t => `<li>${bi(t)}</li>`).join('')}</ul></section>
      <section class="c-sec"><h4>${bi(['Links', 'Liên kết'])}</h4>${p.links.length
        ? `<div class="c-links">${p.links.map(l => `<a href="${l[2]}" target="_blank" rel="noopener">${bi([l[0], l[1]])} ↗</a>`).join('')}</div>`
        : `<p class="c-note">${bi(p.note)}</p>`}</section>`;
    show(0);
    document.getElementById('case-count').textContent = `${i + 1} / ${projects.length}`;
    shell.scrollTop = 0;
  };

  const show = k => {
    const p = projects[cur]; shot = (k + p.imgs.length) % p.imgs.length;
    const [src, alt] = p.imgs[shot], img = body.querySelector('.c-main img');
    img.src = src; img.alt = alt[0];
    body.querySelector('.c-cap').innerHTML = bi(alt);
    body.querySelectorAll('.c-thumbs button').forEach((b, j) => b.classList.toggle('on', j === shot));
  };

  const hashSlug = () => (location.hash.match(/^#project=([\w-]+)/) || [])[1];
  const sync = () => {
    const i = projects.findIndex(p => p.slug === hashSlug());
    if (i < 0) { if (dlg.open) dlg.close(); return; }
    render(i);
    if (!dlg.open) dlg.showModal();
  };
  const go = d => { location.hash = '#project=' + projects[(cur + d + projects.length) % projects.length].slug; };

  body.addEventListener('click', e => {
    const t = e.target;
    if (t.closest('.c-arrow')) { show(shot + (t.closest('.c-arrow').classList.contains('l') ? -1 : 1)); return; }
    const th = t.closest('.c-thumbs button'); if (th) { show(+th.dataset.k); return; }
    if (t.closest('[data-zoom]')) { const lb = document.getElementById('lightbox'); lb.querySelector('img').src = t.closest('[data-zoom]').querySelector('img').src; lb.showModal(); }
  });
  document.getElementById('case-prev').onclick = () => go(-1);
  document.getElementById('case-next').onclick = () => go(1);
  dlg.querySelector('.case-close').onclick = () => dlg.close();
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', () => { if (hashSlug()) history.replaceState(null, '', location.pathname + location.search + '#projects'); });
  dlg.addEventListener('keydown', e => {
    if (document.getElementById('lightbox').open) return;
    if (e.key === 'ArrowRight') go(1); else if (e.key === 'ArrowLeft') go(-1);
  });
  addEventListener('hashchange', sync);
  sync();
})();
