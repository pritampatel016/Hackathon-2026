export const kpiData = [
  {
    id: 'new-regs',
    label: 'New Regulations Today',
    value: 12,
    delta: '+3 vs yesterday',
    trend: 'up',
    icon: 'file',
  },
  {
    id: 'high-priority',
    label: 'High Priority Changes',
    value: 8,
    delta: '↑ 2',
    trend: 'up',
    icon: 'alert',
  },
  {
    id: 'critical-risks',
    label: 'Critical Compliance Risks',
    value: 3,
    delta: 'Requires action',
    trend: 'warning',
    icon: 'shield',
  },
  {
    id: 'pending',
    label: 'Pending Actions',
    value: 47,
    delta: '-5',
    trend: 'down',
    icon: 'clock',
  },
  {
    id: 'departments',
    label: 'Departments Impacted',
    value: 6,
    delta: 'Unchanged',
    trend: 'neutral',
    icon: 'building',
  },
  {
    id: 'ai-confidence',
    label: 'AI Confidence Score',
    value: '94%',
    delta: '↑ 1.2%',
    trend: 'up',
    icon: 'brain',
  },
];

export const regulatoryPulseData = [
  { id: 'ecb-dora', regulator: 'ECB', update: 'New DORA Guideline Published (Critical)', priority: 'critical' },
  { id: 'eba-aml', regulator: 'EBA', update: 'AML Consultation Open (15 days left)', priority: 'high' },
  { id: 'esma-mica', regulator: 'ESMA', update: 'MiCA Q&A Updated', priority: 'low' },
  { id: 'gdpr-transfer', regulator: 'GDPR', update: 'Cross-border transfer guidance revised', priority: 'critical' },
  { id: 'ec-esg', regulator: 'European Commission', update: 'ESG reporting draft released', priority: 'medium' },
];

export const regulatoryChangeDetails = [
  { id: 'ecb-dora', regulator: 'ECB', title: 'DORA ICT Risk Management Guideline', summary: 'New controls for third-party ICT risk monitoring and incident reporting.', priority: 'critical', impactScore: 94, confidence: 96, deadline: '21 Jul 2026', departments: ['Technology', 'Compliance', 'Risk'], before: 'Third-party ICT controls were assessed annually with fragmented reporting.', after: 'Continuous vendor monitoring and harmonised incident reporting are required.', impact: 'Cloud and critical ICT supplier contracts need a gap assessment and revised control evidence.', actions: ['Assign the ICT control owner.', 'Complete the supplier-control gap assessment.', 'Submit the implementation plan for Compliance approval.'], sourceUrl: 'https://www.ecb.europa.eu/' },
  { id: 'eba-aml', regulator: 'EBA', title: 'AML Consultation on Enhanced Due Diligence', summary: 'Consultation opens with 15 days remaining for stakeholder response.', priority: 'high', impactScore: 82, confidence: 91, deadline: '02 Aug 2026', departments: ['Financial Crime', 'Legal', 'Operations'], before: 'Correspondent banking reviews used the existing customer-risk methodology.', after: 'The draft adds enhanced cross-border due-diligence and beneficial-owner evidence.', impact: 'The Financial Crime team should assess whether the current KYC workflow can capture proposed evidence.', actions: ['Review the consultation questions.', 'Map proposed controls to existing KYC procedures.', 'Prepare a stakeholder response recommendation.'], sourceUrl: 'https://www.eba.europa.eu/' },
  { id: 'esma-mica', regulator: 'ESMA', title: 'MiCA Q&A Update', summary: 'Clarifies disclosure expectations for asset-referenced token products.', priority: 'low', impactScore: 61, confidence: 89, deadline: '15 Aug 2026', departments: ['Legal', 'Product'], before: 'Product disclosures referenced the first MiCA technical standard set.', after: 'The Q&A clarifies reserve disclosure, redemption language, and customer communication.', impact: 'Retail crypto product disclosures need a targeted legal review.', actions: ['Review customer-facing disclosure templates.', 'Identify affected token products.', 'Record interpretation in the product compliance register.'], sourceUrl: 'https://www.esma.europa.eu/' },
  { id: 'gdpr-transfer', regulator: 'GDPR', title: 'Cross-border Transfer Guidance', summary: 'Revised safeguards for personal-data transfers outside the EEA.', priority: 'critical', impactScore: 91, confidence: 94, deadline: '25 Jul 2026', departments: ['Privacy', 'Legal', 'Technology'], before: 'Transfer impact assessments were refreshed on a periodic schedule.', after: 'The guidance strengthens evidence requirements for supplementary technical safeguards.', impact: 'Existing vendor data-transfer assessments must be prioritised by risk and jurisdiction.', actions: ['Identify high-risk international transfers.', 'Refresh supplier transfer assessments.', 'Validate encryption and access-control safeguards.'], sourceUrl: 'https://www.edpb.europa.eu/' },
  { id: 'ec-esg', regulator: 'European Commission', title: 'ESG Reporting Draft', summary: 'Draft reporting revisions introduce more granular sustainability disclosures.', priority: 'medium', impactScore: 68, confidence: 86, deadline: '30 Aug 2026', departments: ['Risk', 'Finance', 'Sustainability'], before: 'ESG reporting used the prior data-point catalogue and materiality approach.', after: 'The draft expands traceability requirements for selected sustainability metrics.', impact: 'Data owners need to confirm availability and lineage for proposed disclosure fields.', actions: ['Review the draft data-point changes.', 'Map fields to current reporting systems.', 'Escalate data-quality gaps to the ESG steering group.'], sourceUrl: 'https://commission.europa.eu/' },
];

export const categoryData = [
  { name: 'Cyber Security', value: 28, color: '#3b82f6' },
  { name: 'Payments', value: 22, color: '#14b8a6' },
  { name: 'AML', value: 18, color: '#ef4444' },
  { name: 'Data Privacy', value: 15, color: '#8b5cf6' },
  { name: 'Risk', value: 10, color: '#f97316' },
  { name: 'ESG', value: 7, color: '#22c55e' },
];

export const priorityData = [
  { name: 'Critical', value: 12, color: '#ef4444' },
  { name: 'High', value: 28, color: '#f97316' },
  { name: 'Medium', value: 35, color: '#eab308' },
  { name: 'Low', value: 25, color: '#22c55e' },
];

export const lineChartData = [
  { month: 'Aug', new: 18, updated: 12 },
  { month: 'Sep', new: 22, updated: 15 },
  { month: 'Oct', new: 19, updated: 18 },
  { month: 'Nov', new: 28, updated: 14 },
  { month: 'Dec', new: 24, updated: 20 },
  { month: 'Jan', new: 31, updated: 22 },
  { month: 'Feb', new: 27, updated: 19 },
  { month: 'Mar', new: 35, updated: 25 },
  { month: 'Apr', new: 29, updated: 21 },
  { month: 'May', new: 38, updated: 28 },
  { month: 'Jun', new: 42, updated: 30 },
  { month: 'Jul', new: 36, updated: 26 },
];

export const heatmapData = {
  departments: ['Technology', 'Compliance', 'Risk', 'Operations', 'Fraud', 'Payments', 'Legal'],
  levels: ['Critical', 'High', 'Medium', 'Low'],
  values: [
    [3, 5, 8, 2],
    [2, 4, 6, 3],
    [1, 3, 5, 4],
    [2, 6, 4, 1],
    [4, 3, 2, 1],
    [1, 5, 7, 3],
    [0, 2, 4, 6],
  ],
};

export const timelineData = [
  { time: '09:15', text: 'ECB issued new DORA guideline', priority: 'critical', regulator: 'ECB' },
  { time: '11:40', text: 'PSD3 consultation published', priority: 'high', regulator: 'EC' },
  { time: '13:30', text: 'AML directive updated', priority: 'medium', regulator: 'EBA' },
  { time: '15:00', text: 'ESMA crypto asset guidance released', priority: 'high', regulator: 'ESMA' },
  { time: '16:45', text: 'GDPR supervisory opinion on AI processing', priority: 'low', regulator: 'EDPB' },
];

export const europeMapData = [
  { id: 'DE', name: 'Germany', updates: 42, risk: 'high', consultations: 8 },
  { id: 'FR', name: 'France', updates: 38, risk: 'high', consultations: 6 },
  { id: 'IT', name: 'Italy', updates: 28, risk: 'medium', consultations: 4 },
  { id: 'ES', name: 'Spain', updates: 31, risk: 'medium', consultations: 5 },
  { id: 'NL', name: 'Netherlands', updates: 35, risk: 'high', consultations: 7 },
  { id: 'BE', name: 'Belgium', updates: 22, risk: 'medium', consultations: 3 },
  { id: 'IE', name: 'Ireland', updates: 26, risk: 'medium', consultations: 4 },
  { id: 'AT', name: 'Austria', updates: 18, risk: 'low', consultations: 2 },
  { id: 'PL', name: 'Poland', updates: 24, risk: 'medium', consultations: 3 },
  { id: 'SE', name: 'Sweden', updates: 20, risk: 'low', consultations: 2 },
  { id: 'DK', name: 'Denmark', updates: 16, risk: 'low', consultations: 2 },
  { id: 'FI', name: 'Finland', updates: 14, risk: 'low', consultations: 1 },
];

export const regulatorBarData = [
  { name: 'ECB', count: 48 },
  { name: 'EBA', count: 42 },
  { name: 'ESMA', count: 38 },
  { name: 'European Commission', count: 35 },
  { name: 'National Regulators', count: 52 },
];

export const impactMatrixData = [
  { name: 'DORA ICT Policy', impact: 92, effort: 78, quadrant: 'major' },
  { name: 'PSD3 API Changes', impact: 85, effort: 45, quadrant: 'major' },
  { name: 'AML Reporting', impact: 70, effort: 35, quadrant: 'quick' },
  { name: 'GDPR AI Notice', impact: 55, effort: 25, quadrant: 'quick' },
  { name: 'MiCA Disclosure', impact: 60, effort: 65, quadrant: 'monitor' },
  { name: 'ESG Reporting', impact: 40, effort: 55, quadrant: 'monitor' },
  { name: 'Legacy Format Update', impact: 25, effort: 20, quadrant: 'low' },
];

export const aiInsights = [
  {
    id: 1,
    text: 'PSD3 changes affect Payment Gateway APIs.',
    tags: ['PSD3', 'Payments'],
    confidence: 91,
  },
  {
    id: 2,
    text: 'DORA requires policy update within 60 days.',
    tags: ['DORA', 'Cyber Security'],
    confidence: 96,
  },
  {
    id: 3,
    text: 'AML regulation overlaps with existing ECB guidance.',
    tags: ['AML', 'ECB'],
    confidence: 87,
  },
  {
    id: 4,
    text: 'MiCA disclosure requirements impact retail crypto products.',
    tags: ['MiCA', 'ESMA'],
    confidence: 89,
  },
];

export const recentDocuments = [
  {
    id: 1,
    name: 'DORA ICT Risk Management Guidelines',
    regulator: 'ECB',
    published: '2026-07-18',
    effective: '2026-09-01',
    summary: 'New requirements for third-party ICT risk monitoring and incident reporting timelines.',
    impactScore: 94,
    priority: 'critical',
  },
  {
    id: 2,
    name: 'PSD3 Payment Services Consultation',
    regulator: 'European Commission',
    published: '2026-07-17',
    effective: '2027-01-01',
    summary: 'Proposed changes to open banking APIs and strong customer authentication standards.',
    impactScore: 88,
    priority: 'high',
  },
  {
    id: 3,
    name: 'AML Directive Amendment — Beneficial Ownership',
    regulator: 'EBA',
    published: '2026-07-16',
    effective: '2026-12-01',
    summary: 'Enhanced due diligence requirements for cross-border correspondent banking.',
    impactScore: 82,
    priority: 'high',
  },
  {
    id: 4,
    name: 'MiCA Asset-Referenced Token Rules',
    regulator: 'ESMA',
    published: '2026-07-15',
    effective: '2026-11-01',
    summary: 'Technical standards for reserve asset disclosure and redemption mechanisms.',
    impactScore: 76,
    priority: 'medium',
  },
];

export const taskBoardData = {
  'To Review': [
    { id: 1, title: 'Review DORA ICT risk policy', dept: 'Compliance', due: '3 days' },
    { id: 2, title: 'Assess PSD3 API impact', dept: 'Technology', due: '5 days' },
  ],
  'In Progress': [
    { id: 3, title: 'Update AML KYC procedures', dept: 'Fraud', due: '7 days' },
    { id: 4, title: 'MiCA product disclosure draft', dept: 'Legal', due: '10 days' },
  ],
  'Awaiting Approval': [
    { id: 5, title: 'GDPR AI processing notice', dept: 'Legal', due: '2 days' },
  ],
  Completed: [
    { id: 6, title: 'ESG reporting framework review', dept: 'Risk', due: 'Done' },
    { id: 7, title: 'ECB liquidity guidance mapping', dept: 'Compliance', due: 'Done' },
  ],
};

export const chatSuggestions = [
  'What changed in DORA this week?',
  'Show regulations affecting cloud providers.',
  'What should IT implement?',
];

export const navItems = [
  { path: '/', label: 'Dashboard', icon: 'layout-dashboard' },
  { path: '/regulations', label: 'Regulations', icon: 'book-open' },
  { path: '/ai-insights', label: 'AI Insights', icon: 'sparkles' },
  { path: '/heatmap', label: 'Compliance Heatmap', icon: 'grid-3x3' },
  { path: '/impact', label: 'Impact Analysis', icon: 'target' },
  { path: '/tasks', label: 'Tasks', icon: 'check-square' },
  { path: '/reports', label: 'Reports', icon: 'file-bar-chart' },
  { path: '/ai-chat', label: 'AI Chat', icon: 'message-square' },
  { path: '/settings', label: 'Settings', icon: 'settings' },
];

export const COMPLIANCE_SCORE = 92;
