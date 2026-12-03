/**
 * Modules shown under the "Core" filter on the home page, in display order.
 * `slug` points at an existing entry in `config/menu-routes.ts`; the tile
 * reuses that entry's icon, colour, description and destination, and shows
 * `title` as its name.
 */
export const coreModules: { title: string; slug: string }[] = [
  { title: 'User Management', slug: 'user-management' },
  {
    title: 'Employee Life Cycle (Career Advancement)',
    slug: 'career-advancement',
  },
  { title: 'Student Life Cycle', slug: 'student-lifecycle' },
  { title: 'College Directory', slug: 'college' },
  { title: 'Budget and Finance', slug: 'financial-supply-chain-management' },
  { title: 'Civil Infrastructure', slug: 'civil-infrastructure' },
  { title: 'Inventory Management', slug: 'procurement-store-inventory' },
  { title: 'Examination Management', slug: 'academic-examinations' },
  { title: 'Grievance Management', slug: 'grievance-management' },
  { title: 'Recruitment Management', slug: 'recruitment-management' },
  { title: 'Legal Case Management', slug: 'legal-case-management' },
  { title: 'Scholarship and DBT Management', slug: 'scholarship-dbt' },
  { title: 'Sports Management', slug: 'sports-management' },
  { title: 'Endowment Management', slug: 'endowment-management' },
  { title: 'Convocation Management', slug: 'convocation-management' },
  { title: 'Essential Services Management', slug: 'essential-services' },
  { title: 'Payroll Management', slug: 'payroll-management' },
  { title: 'Learning Management System (LMS)', slug: 'lms' },
  { title: 'Trainer Development Management', slug: 'trainer-development' },
  { title: 'Hostel Management', slug: 'hostel-management' },
  {
    title: 'Research and Grant Management (Thesis Management)',
    slug: 'thesis-management',
  },
  {
    title: 'Residential Allocation Management',
    slug: 'residential-allocation-management',
  },
  { title: 'Training and Placement Management', slug: 'training-placement' },
  {
    title: 'Content Management System (Content Management and Federation)',
    slug: 'content-federation',
  },
  { title: 'Right to Information (RTI) Management', slug: 'rti' },
  { title: 'Service Desk Management', slug: 'it-service-desk' },
  { title: 'Alumni Management', slug: 'alumni-management' },
  { title: 'Open Book Examination', slug: 'open-book-examination' },
  { title: 'File Tracking Management', slug: 'file-management-tracking' },
  { title: 'Transport Management', slug: 'transport-management' },
  {
    title: 'Network and Communication Management',
    slug: 'communication-management',
  },
  { title: 'Event Management', slug: 'event-ticketing-management' },
  {
    title: 'Policy and Governance Management',
    slug: 'policy-compliance-management',
  },
];
