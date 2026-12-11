(function () {
  var EN = {
    skip: 'Skip to content', nav_services: 'Services', nav_why: 'Why it matters', nav_process: 'Approach', nav_about: 'The project', nav_faq: 'FAQ',
    closed_t: 'The project closed on 13/10/2026.', closed_d: 'This page is a showcase of it: it no longer takes requests and no services are offered.',
    h1a: 'Websites that work for', h1b: 'EVERYONE.',
    lead: 'IN.W.E.B. designed and built modern, fast and accessible websites and applications, based on European standards and the European Accessibility Act.',
    cta_services: 'See what it did', cta_process: 'How it worked',
    s_eyebrow: 'Innovation & Compliance', s_h: 'We design with accessibility in mind from the first line of code.',
    c1_h: 'Accessible website development', c1_p: 'New websites, responsive and fast, with accessibility built in from the start (accessibility-by-design).',
    c1_1: 'Custom design', c1_2: 'Responsive everywhere', c1_3: 'SEO optimisation',
    c2_h: 'Accessibility audits', c2_p: 'Review of an existing site with automated tools and keyboard tests.',
    c2_1: 'Report with priorities', c2_2: 'Remediation plan', c2_3: 'Accessibility Statement',
    c3_h: 'Maintenance & support', c3_p: 'Accessibility is not a one-off action: it needs re-checking whenever the site changes.',
    c3_1: 'Periodic re-checks', c3_2: 'Technical fixes', c3_3: 'Team training',
    w_eyebrow: 'In force since June 2025', w_h: 'Why accessibility matters',
    w_p: 'The European Accessibility Act (Directive (EU) 2019/882) applies from 28 June 2025. In Greece it was transposed by Law 4727/2020. It covers certain products and services, such as e-commerce, and makes accessibility a legal requirement for the businesses it covers.',
    l1_h: 'Directive (EU) 2019/882', l1_p: 'The European Accessibility Act, applicable from 28/06/2025.', l_more: 'Source: EUR-Lex <span class="sr">(opens in a new window)</span>',
    l2_h: 'WCAG 2.1 / 2.2, level AA', l2_p: 'The international guidelines for accessible web content, with level AA as the usual requirement.', l2_a: 'Source: W3C <span class="sr">(opens in a new window)</span>',
    l3_p: 'The European standard for digital accessibility, which refers to WCAG.', l3_a: 'Source: ETSI (PDF) <span class="sr">(opens in a new window)</span>',
    p_h: 'The approach', p_p: 'A transparent, step-by-step process with measurable results.',
    p1_h: 'Design from the start', p1_p: 'Accessibility is built into the foundations of the code.',
    p2_h: 'Tests in real use', p2_p: 'Checks with tools and with the keyboard.',
    p3_h: 'Step-by-step development', p3_p: 'Small deliverables and continuous verification.',
    p4_h: 'Final documentation', p4_p: 'Delivery of an Accessibility Statement with what was measured.',
    d_h: 'Project deliverables', d1: 'Original design', d2: 'Mobile-first development', d3: 'Content integration', d4: 'WCAG 2.1 AA checks & documentation', d5: 'Technical SEO', d6: 'Speed optimisation', d7: 'Template legal texts', d8: 'Publishing & training',
    a_eyebrow: 'The project', a_h: 'Expertise centred on people',
    a_p1: 'IN.W.E.B. (Innovative Web Experiences & Business) was a project about digital experiences anyone can use, aiming for a web that is open, lawful and accessible.',
    a_p2: 'It was never set up as a business and had no clients under contract. It closed on 13/10/2026. The site, with its contact form, free accessibility check, 20-point readiness checklist and project status page, and a mobile app, are no longer running.',
    m_h: 'What was built', m1: 'Bilingual site (Greek and English)', m2: 'Automated accessibility check with a report', m3: 'EAA readiness checklist, 20 points', m4: 'Client project status page', m5: 'Mobile app (never published)', m6: 'Accessibility Statement with measurements (axe-core)',
    f_h: 'Frequently asked questions',
    f1_q: 'What is the European Accessibility Act (EAA)?', f1_a: 'It is Directive (EU) 2019/882. It sets accessibility requirements for certain products and services, such as e-commerce, and applies from 28 June 2025.',
    f2_q: 'Who does the legislation apply to?', f2_a: 'Providers of the products and services the Directive covers. There is an exemption for very small businesses providing services. For a specific case, take legal advice.',
    f3_q: 'What do WCAG 2.1/2.2 AA and EN 301 549 mean?', f3_a: 'WCAG are international guidelines for accessible web content. Level AA is the one usually required. EN 301 549 is the European standard that builds them in.',
    foot: 'IN.W.E.B. — a project that closed on 13/10/2026. Showcase page, with no data collection and no cookies.'
  };
  var els = document.querySelectorAll('[data-i18n]'), attrs = document.querySelectorAll('[data-i18n-attr]');
  var GR = {}, btn = document.getElementById('lang');
  els.forEach(function (e) { GR[e.getAttribute('data-i18n')] = e.innerHTML; });
  var navGR = 'Κύρια πλοήγηση', navEN = 'Main navigation';
  function set(lang) {
    var en = lang === 'en';
    els.forEach(function (e) { var k = e.getAttribute('data-i18n'); e.innerHTML = en && EN[k] ? EN[k] : GR[k]; });
    attrs.forEach(function (e) { e.setAttribute('aria-label', en ? navEN : navGR); });
    document.documentElement.lang = en ? 'en' : 'el';
    btn.textContent = en ? 'EL' : 'EN';
    btn.setAttribute('aria-label', en ? 'Αλλαγή σε ελληνικά' : 'Switch to English');
    document.title = en ? 'IN.W.E.B. — Accessible websites (project showcase)' : 'IN.W.E.B. — Προσβάσιμες ιστοσελίδες (βιτρίνα έργου)';
  }
  btn.addEventListener('click', function () { set(document.documentElement.lang === 'el' ? 'en' : 'el'); });
})();
