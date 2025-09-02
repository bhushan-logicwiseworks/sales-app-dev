export const SUBPAGES = [
    {
        color: 'orange', 
        textcolor: '', 
        category: 'dashboard', 
        icon: 'pie-chart', 
        title: 'Referrals by Month (CGM)', 
        type: 'page', 
        page: 'referralsbymonth',
        order: 1
      },
      {
        color: 'orange', 
        textcolor: '', 
        category: 'dashboard', 
        icon: 'pie-chart', 
        title: 'Company KPIs', 
        type: 'page', 
        page: 'companykpis',
        order: 2
      },
      {
        color: 'green', 
        textcolor: '', 
        category: 'accounts', 
        icon: 'business-outline', 
        title: 'Clinical Referral Offices', 
        type: 'page', 
        page: 'clinicalreferraloffices',
        order: 1
      },
      {
        color: 'green', 
        textcolor: '', 
        category: 'accounts', 
        icon: 'ribbon-outline', 
        title: 'Platinum Referral Program Accounts', 
        type: 'page', 
        page: 'platinumreferrals',
        order: 2
      },
      {
        color: 'green', 
        textcolor: '', 
        category: 'accounts', 
        icon: 'cloud-upload', 
        title: 'Impersonation Tool', 
        type: 'page', 
        page: 'referralportalaccounts',
        order: 2
      },
      {
        color: 'red', 
        textcolor: 'red', 
        category: 'reports', 
        icon: 'person-circle-outline', 
        title: 'Pending Patients', 
        type: 'page', 
        page: 'pendingpatients',
        order: 1
      },
      {
        color: 'purple', 
        textcolor: '', 
        category: 'reports', 
        icon: 'person-circle-outline', 
        title: 'Active CGM Patients by Rep', 
        type: 'page', 
        page: 'activecgmpatientsbyrep',
        order: 1
      },
      {
        color: 'purple', 
        textcolor: '', 
        category: 'reports', 
        icon: 'person-circle-outline', 
        title: 'Daily Cummulative Referral Report', 
        type: 'page', 
        page: 'dailycummulativereport',
        order: 2
      },
      {
        color: 'purple', 
        textcolor: '', 
        category: 'reports', 
        icon: 'person-circle-outline', 
        title: 'Field Sales Commission Report', 
        type: 'page', 
        page: 'fieldsalescommissionreport',
        order: 3
      },
      {
        color: 'purple', 
        textcolor: '', 
        category: 'reports', 
        icon: 'person-circle-outline', 
        title: 'Patient Summary Report - Active', 
        type: 'page', 
        page: 'patientsummary',
        order: 4
      },
      {
        color: 'purple', 
        textcolor: '', 
        category: 'reports', 
        icon: 'person-circle-outline', 
        title: 'Patient Summary Report - Not Active', 
        type: 'page', 
        page: 'patientsummarynotactive',
        order: 5
      },
      {
        color: 'purple', 
        textcolor: '', 
        category: 'reports', 
        icon: 'person-circle-outline', 
        title: 'Patient Summary by Physician', 
        type: 'page', 
        page: 'patientsummarybyphysician',
        order: 6
      },
      {
        color: 'purple', 
        textcolor: '', 
        category: 'reports', 
        icon: 'person-circle-outline', 
        title: 'Patient Summary by Referral Office', 
        type: 'page', 
        page: 'patientsummarybycompany',
        order: 7
      },
      {
        color: 'purple', 
        textcolor: '', 
        category: 'reports', 
        icon: 'person-circle-outline', 
        title: 'Patient PI Status Report', 
        type: 'page', 
        page: 'patientpistatusreport',
        order: 8
      },
      {
        color: 'blue', 
        textcolor: '', 
        category: 'patients', 
        icon: 'people-outline', 
        title: 'All Patients', 
        type: 'page', 
        page: 'patients',
        order: 1
      },
      {
        color: 'violet', 
        textcolor: '', 
        category: 'referral', 
        icon: 'business-outline', 
        title: 'All Referrals', 
        type: 'page', 
        page: 'referraloffice',
        order: 1
      },
      {
        color: 'magenta', 
        textcolor: '', 
        category: 'docs', 
        icon: 'documents-outline', 
        title: 'All Referrals', 
        type: 'page', 
        page: 'expiringdocuments',
        order: 1
      },
      {
        color: 'yellow', 
        textcolor: '', 
        category: 'utilities', 
        icon: 'camera-outline',
        title: 'Document Scanner', 
        type: 'page', 
        page: 'scanner',
        order: 1
      },
  ];
  

  export const PAGES = [
    {
      color: 'orange', 
      category: 'dashboard', 
      icon: 'pie-chart-outline', 
      title: 'Company Dashboard',
      css: 'fade-in-bottom1'
    },
    {
      color: 'magenta', 
      category: 'docs', 
      icon: 'documents-outline', 
      title: 'Expiring Documents',
      css: 'fade-in-bottom2'
    },
    {
      color: 'blue', 
      category: 'patients', 
      icon: 'people-outline', 
      title: 'Patient Center',
      css: 'fade-in-bottom3'
    },
    {
      color: 'green', 
      category: 'accounts', 
      icon: 'albums-outline', 
      title: 'Referral Accounts',
      css: 'fade-in-bottom4'
    },
    {
      color: 'violet', 
      category: 'referral', 
      icon: 'business-outline', 
      title: 'Referral Center',
      css: 'fade-in-bottom5'
    },
    {
      color: 'purple', 
      category: 'reports', 
      icon: 'newspaper-outline', 
      title: 'Reports',
      css: 'fade-in-bottom6'
    },
    {
      color: 'yellow', 
      category: 'utilities', 
      icon: 'layers-outline', 
      title: 'Utilities',
      css: 'fade-in-bottom7'
    }
  ];

  export const MONTHS = [
    { value: 0, name: 'January' },
    { value: 1, name: 'February' },
    { value: 2, name: 'March' },
    { value: 3, name: 'April' },
    { value: 4, name: 'May' },
    { value: 5, name: 'June' },
    { value: 6, name: 'July' },
    { value: 7, name: 'August' },
    { value: 8, name: 'September' },
    { value: 9, name: 'October' },
    { value: 10, name: 'November' },
    { value: 11, name: 'December' },
  ];