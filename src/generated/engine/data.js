/* Made by tools/sync.mjs from the demo. Change the demo, then run: npm run sync */
export default function (page) {
const { document, addEventListener, requestAnimationFrame, cancelAnimationFrame, setTimeout, clearTimeout, setInterval, clearInterval, IntersectionObserver, ResizeObserver } = page;
/* All sample data. Every name, domain and figure here is invented. */
(function (root) {
  const p = (id, type, text) => ({ id, type, text });

  const letter = [
    'Harbour & Pine Ltd\nPeople team\n\nDear ', p('n1', 'name', 'Amara Osei'),
    ',\n\nYour new salary starts on 1 February. We will pay it into account ', p('b1', 'bank', 'DEMO 5520 1184 37'),
    ', which replaces your old account ', p('b2', 'bank', 'DEMO 0091 6627 15'),
    '.\n\nWe hold your national ID as ', p('i1', 'id', '000-61-4482'), ' and your employee number as ', p('i2', 'id', 'HP-20771'),
    '. If either is wrong, write to ', p('e1', 'email', 'payroll@harbourpine.example'),
    '.\n\nYour manager, ', p('n2', 'name', 'Daniel Brandt'), ' (', p('e2', 'email', 'd.brandt@harbourpine.example'),
    '), has a copy of this letter. We also sent one to ', p('e3', 'email', 'amara.osei@freemail.example'),
    '.\n\nKind regards,\n', p('n3', 'name', 'Lucia Ferrante'), '\nHead of People'
  ];

  const src = (id, name, records, owners, types, months, exposed, expired, hold) =>
    ({ id, name, records, owners, types, months, attention: { exposed, expired, hold } });
  /* owners, types and months are weights; aggregate.js turns them into whole records */
  const sources = [
    src('blob', 'Azure Blob', 38420, { Operations: 6, Finance: 3, Sales: 2 }, { Spreadsheet: 5, PDF: 3, Image: 3, Other: 1 }, [4, 4, 5, 5, 6, 5, 5, 6, 7, 7, 8, 7], 62, 710, 18),
    src('sp', 'SharePoint', 36240, { HR: 5, Legal: 4, Finance: 3, Sales: 1 }, { Document: 7, PDF: 4, Spreadsheet: 2, Image: 1 }, [5, 5, 6, 5, 5, 4, 4, 5, 9, 6, 6, 5], 140, 480, 96),
    src('outlook', 'Outlook', 23310, { Sales: 5, Legal: 3, HR: 2, Finance: 2, Operations: 1 }, { Email: 12, Document: 2, PDF: 1 }, [6, 6, 6, 7, 6, 6, 5, 5, 7, 7, 8, 6], 98, 215, 104),
    src('fs', 'File share', 18130, { Finance: 6, Operations: 4, HR: 2 }, { Spreadsheet: 4, Document: 4, PDF: 2, Other: 2 }, [9, 8, 7, 6, 5, 5, 4, 4, 3, 3, 2, 2], 85, 455, 11),
    src('rel', 'Relativity', 17640, { Legal: 1 }, { Email: 5, Document: 4, PDF: 3 }, [2, 2, 3, 8, 9, 4, 3, 2, 2, 3, 3, 2], 20, 40, 35),
    src('slack', 'Slack', 9860, { Sales: 4, Operations: 4, HR: 1 }, { Message: 9, Image: 2, Other: 1 }, [2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 8, 8], 7, 30, 0)
  ];

  /* x and y are fractions of the graph area */
  const nodes = [
    { id: 'harbourpine', label: 'Your company', x: .5, y: .5, home: true },
    { id: 'payrollhub', label: 'Payroll provider', x: .19, y: .25 },
    { id: 'lawsonreed', label: 'Law firm', x: .5, y: .1 },
    { id: 'bluefinbank', label: 'Bank', x: .13, y: .6 },
    { id: 'clearviewaudit', label: 'Auditor', x: .81, y: .22 },
    { id: 'freemail', label: 'Personal email', x: .84, y: .76, risk: true },
    { id: 'fairhealth', label: 'Health insurer', x: .22, y: .87 },
    { id: 'talentbridge', label: 'Recruiter', x: .6, y: .92 },
    { id: 'northgateit', label: 'IT support', x: .88, y: .49 }
  ];
  const links = [
    ['harbourpine', 'payrollhub', 2140], ['harbourpine', 'lawsonreed', 1870], ['harbourpine', 'bluefinbank', 1320],
    ['harbourpine', 'clearviewaudit', 980], ['harbourpine', 'freemail', 640], ['harbourpine', 'fairhealth', 590],
    ['harbourpine', 'talentbridge', 470], ['harbourpine', 'northgateit', 430], ['lawsonreed', 'clearviewaudit', 210],
    ['payrollhub', 'bluefinbank', 180], ['payrollhub', 'fairhealth', 120], ['talentbridge', 'freemail', 90]
  ].map(([a, b, n]) => ({ a, b, n }));

  const files = [
    { id: 'offer', name: 'Offer_letter_2024.docx', where: 'SharePoint / HR / Hiring', doc: [
      'Dear ', p('a1', 'name', 'Jonas Weller'), ',\n\nWe are pleased to offer you the role of Analyst. Please send your signed copy to ',
      p('a2', 'email', 'hiring@harbourpine.example'), '.\n\nFor our checks we will use the national ID you gave us, ', p('a3', 'id', '000-22-7310'),
      '.\n\nRegards,\n', p('a4', 'name', 'Lucia Ferrante')] },
    { id: 'refund', name: 'Refund_request.msg', where: 'Outlook / Finance', doc: [
      'From: ', p('r1', 'email', 'mina.sato@freemail.example'), '\n\nHello,\n\nI was charged twice in May. Please refund account ',
      p('r2', 'bank', 'DEMO 7714 0026 58'), ', not the old one, ', p('r3', 'bank', 'DEMO 3308 9142 60'), '.\n\nThank you,\n', p('r4', 'name', 'Mina Sato')] },
    { id: 'access', name: 'Badge_access_list.docx', where: 'File share / Operations', doc: [
      'Lost badges this month\n\n', p('c1', 'name', 'Priya Nair'), ', badge ', p('c2', 'id', 'HP-20418'), '\n',
      p('c3', 'name', 'Oskar Lund'), ', badge ', p('c4', 'id', 'HP-20933'), '\n\nReplacement badges are ready at the front desk.'] }
  ];

  root.FourIG.data = { letter, sources, nodes, links, files, typeNames: { name: 'Names', id: 'ID numbers', bank: 'Bank accounts', email: 'Email addresses' }, typeOne: { name: 'Name', id: 'ID', bank: 'Bank', email: 'Email' } };
})(window);
}
