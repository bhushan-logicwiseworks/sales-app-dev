import { COLORS } from "./color.constants";

const ModulePrefixes = {
  SUBMENU: '/submenu',
  PATIENTS: '/patients',
  INACTIVEOFFICE: '/inactiveoffice',
  REFERRALOFFICE: '/referral-office-details',
  REPORTS:'/reports',
  PENDINGPATIENTS: '/pending-patients',
  ACTIVECGMPATIENTSBYREP: '/active-cgm-patients',
  DAILYCUMMULATIVEREPORT: '/daily-cummulative-referral-report',
  FIELDSALESCOMMISSIONREPORT:'/field-sales-commission-report',
  ACTIVEPATIENTSUMMARYREPORT: '/active-patient-summary-report',
  NOTACTIVEPATIENTSUMMARYREPORT: '/not-active-patient-summary-report',
  PATIENTSUMMARYBYPHYSICIAN: '/patient-summary-by-physician',
  PATIENTPISTUTSREPORT: '/patient-pi-status-report',
  PATIENTSUMMARYBYCOMPANY: '/patient-summary-by-referral-office',
  EXPIRINGDOCUMENTS: '/expiring-documents',
  DOCUMENTS: '/docs',
  REFERRAL: '/referral',
  REFERRALOFFICES: '/referral-offices',
  REFERRALACCOUNTS:'/accounts',
  CLINICCALREFERRALOFFICES:'/clinical-referral-offices',
  PLATINUMREFERRALACCOUNTS:'/platinum-referral-program-accounts',
  REFERRALIMPERSONATE:'/answers-referral-portal-impersonation-tool',
  REFERRALACCOUNTDETAILS:'/referral-account-details',
  DASHBOARD:'/dashboard',
  REFERRALBYMONTHCGM:'/referrals-by-month-cgm',
  COMPANYKPIS:'/company-kpis',
  SETTING:'/settings',
  BIOMETRIC:'/biometric-guard',
  UTILITIES: '/utilities',
  SCANNERDOC: '/document-scanner',


}

export const PROJECT_ROUTES = {
  SUBMENU: {
    LIST: {
      url: ModulePrefixes.SUBMENU,
      config: {
        color: COLORS.BLUE
      }
    },
    VIEW: {
      urlCreator: (params: Record<string, any>) => {
        const catId = params['catId'];
        return ModulePrefixes.SUBMENU + '/' + catId
      },
      config: {
        color: COLORS.BLUE
      }
    },
  },
  PATIENTS: {
    LIST: {
      url: ModulePrefixes.PATIENTS,
      config: {
        color: COLORS.BLUE,
      }
    },
    VIEW: {
      urlCreator: (params: Record<string, any>) => {
        const patId = params['patId'];
        return ModulePrefixes.PATIENTS + '/' + patId
      },
      config: {
        color: COLORS.BLUE,
      }
    },
    REFERRALOFFICE: {
      LIST: {
        url: ModulePrefixes.REFERRALOFFICE,
        config: {
          color: COLORS.BLUE
        }
      },
      VIEW: {
        urlCreator: (params: Record<string, any>) => {
        const referId = params['referId'];
        const patId = params['patientId'];
        const headerColor = params['headerColor'];
        // console.log(ModulePrefixes.PATIENTS + '/' + patId + "/" + headerColor +  ModulePrefixes.REFERRALOFFICE + '/' + referId )
          return ModulePrefixes.PATIENTS + '/' + patId + "/" + headerColor +  ModulePrefixes.REFERRALOFFICE + '/' + referId 
        },
        config: {
          color: COLORS.BLUE
        }
      },
    },
    EDITREFERRALOFFICEDETAILS: {
      LIST: {
        url: ModulePrefixes.REFERRALOFFICE,
        config: {
          color: COLORS.BLUE
        }
      },
      VIEW: {
        urlCreator: (params: Record<string, any>) => {
        const referId = params['referId'];
        const patId = params['patientId'];
        const headerColor = params['headerColor'];
        if (COLORS.VIOLET == headerColor) {
          return ModulePrefixes.SUBMENU + ModulePrefixes.REFERRAL + ModulePrefixes.REFERRALOFFICES  + '/' + referId + '/' + "edit"
        }else{
          return ModulePrefixes.PATIENTS + '/' + patId + "/" + headerColor +  ModulePrefixes.REFERRALOFFICE + '/' + referId + "/" + "edit";
        }
        },
        config: {
          color: COLORS.BLUE
        }
      },
    },
  },

  INACTIVEOFFICE: {
    LIST: {
      url: ModulePrefixes.INACTIVEOFFICE,
      config: {
        color: COLORS.BLUE
      }
    },
    VIEW: {
      urlCreator: (params: Record<string, any>) => {
        const officeId = params['officeId'];
        return ModulePrefixes.INACTIVEOFFICE + '/' + officeId
      },
      config: {
        color: COLORS.BLUE
      }
    },
 
    
  },

  REPORTS: {
    LIST: {
      url: ModulePrefixes.REPORTS,
      config: {
        color: COLORS.PURPLE,
      }
    },
    PENDINGPATIENTS: {
      LIST: {
        url: ModulePrefixes.PENDINGPATIENTS,
        config: {
          color: COLORS.RED,
        }
      },
      VIEW: {
        urlCreator: (params: Record<string, any>) => {
          const patId = params['patId'];
          return ModulePrefixes.PENDINGPATIENTS + '/' + patId
        },
        config: {
          color: COLORS.RED,
        }
      },
    },
    ACTIVECGMPATIENTSBYREP: {
      LIST: {
        url: ModulePrefixes.ACTIVECGMPATIENTSBYREP,
        config: {
          color: COLORS.RED,
        }
      },
    },
    DAILYCUMMULATIVEREPORT: {
      LIST: {
        url: ModulePrefixes.DAILYCUMMULATIVEREPORT,
        config: {
          color: COLORS.PURPLE,
        }
      },
    },
    FIELDSALESCOMMISSIONREPORT: {
      LIST: {
        url: ModulePrefixes.FIELDSALESCOMMISSIONREPORT,
        config: {
          color: COLORS.PURPLE,
        }
      },
    },
    ACTIVEPATIENTSUMMARYREPORT: {
      LIST: {
        url: ModulePrefixes.ACTIVEPATIENTSUMMARYREPORT,
        config: {
          color: COLORS.PURPLE,
        }
      },
      VIEW: {
        urlCreator: (params: Record<string, any>) => {
          const patId = params['patId'];
          return ModulePrefixes.ACTIVEPATIENTSUMMARYREPORT + '/' + patId
        },
        config: {
          color: COLORS.PURPLE,
        }
      },
    },
    NOTACTIVEPATIENTSUMMARYREPORT: {
      LIST: {
        url: ModulePrefixes.NOTACTIVEPATIENTSUMMARYREPORT,
        config: {
          color: COLORS.PURPLE,
        }
      },
      VIEW: {
        urlCreator: (params: Record<string, any>) => {
          const patId = params['patId'];
          return ModulePrefixes.NOTACTIVEPATIENTSUMMARYREPORT + '/' + patId
        },
        config: {
          color: COLORS.PURPLE,
        }
      },
    },

    PATIENTSUMMARYBYPHYSICIAN: {
      LIST: {
        url: ModulePrefixes.PATIENTSUMMARYBYPHYSICIAN,
        config: {
          color: COLORS.PURPLE,
        }
      },
      VIEW: {
        urlCreator: (params: Record<string, any>) => {
          const patId = params['patId'];
          return ModulePrefixes.PATIENTSUMMARYBYPHYSICIAN + '/' + patId
        },
        config: {
          color: COLORS.PURPLE,
        }
      },
    },
    PATIENTPISTUTSREPORT: {
      LIST: {
        url: ModulePrefixes.PATIENTPISTUTSREPORT,
        config: {
          color: COLORS.PURPLE,
        }
      },
      VIEW: {
        urlCreator: (params: Record<string, any>) => {
          const patId = params['patId'];
          return ModulePrefixes.PATIENTSUMMARYBYPHYSICIAN + '/' + patId
        },
        config: {
          color: COLORS.PURPLE,
        }
      },
    },
    PATIENTSUMMARYBYCOMPANY: {
      LIST: {
        url: ModulePrefixes.PATIENTSUMMARYBYCOMPANY,
        config: {
          color: COLORS.PURPLE,
        }
      },
      VIEW: {
        urlCreator: (params: Record<string, any>) => {
          const patId = params['patId'];
          return ModulePrefixes.PATIENTSUMMARYBYCOMPANY + '/' + patId
        },
        config: {
          color: COLORS.PURPLE,
        }
      },
    },
  },

  DOCUMENTS: {
    LIST: {
      url: ModulePrefixes.DOCUMENTS,
      config: {
        color: COLORS.MAGENTA,
      }
    },
    EXPIRINGDOCUMENTS: {
      LIST: {
        url: ModulePrefixes.EXPIRINGDOCUMENTS,
        config: {
          color: COLORS.MAGENTA
        }
      },
    },

  },

  REFERRAL: {
    LIST: {
      url: ModulePrefixes.REFERRAL,
      config: {
        color: COLORS.VIOLET,
      }
    },
    REFERRALOFFICES: {
      LIST: {
        url: ModulePrefixes.REFERRALOFFICES,
        config: {
          color: COLORS.VIOLET
        }
      },
    },

    REFERRALOFFICEDETAILS: {
      LIST: {
        url: ModulePrefixes.REFERRALOFFICE,
        config: {
          color: COLORS.VIOLET
        }
      },
      VIEW: {
        urlCreator: (params: Record<string, any>) => {
        const referId = params['referId'];
          return ModulePrefixes.SUBMENU + ModulePrefixes.REFERRAL + ModulePrefixes.REFERRALOFFICES  + '/' + referId
        },
        config: {
          color: COLORS.VIOLET
        }
      },
    },
    EDITREFERRALOFFICEDETAILS: {
      LIST: {
        url: ModulePrefixes.REFERRALOFFICE,
        config: {
          color: COLORS.VIOLET
        }
      },
      VIEW: {
        urlCreator: (params: Record<string, any>) => {
        const referId = params['referId'];
        const headerColor = params['headerColor'];
          return ModulePrefixes.SUBMENU + ModulePrefixes.REFERRAL + ModulePrefixes.REFERRALOFFICES  + '/' + referId + '/' + "edit"
        },
        config: {
          color: COLORS.VIOLET
        }
      },
    },

  },


  REFERRALACCOUNTS:{
    LIST: {
      url: ModulePrefixes.REFERRALACCOUNTS,
      config: {
        color: COLORS.GREEN,
      }
    },
    CLINICCALREFERRALOFFICES: {
      LIST: {
        url: ModulePrefixes.CLINICCALREFERRALOFFICES,
        config: {
          color: COLORS.GREEN
        }
      },
      VIEW: {
        urlCreator: (params: Record<string, any>) => {
        const referId = params['referId'];
          return ModulePrefixes.SUBMENU + ModulePrefixes.REFERRALACCOUNTS + ModulePrefixes.CLINICCALREFERRALOFFICES  + '/' + referId
        },
        config: {
          color: COLORS.GREEN
        }
      },
    },
    PLATINUMREFERRALACCOUNTS: {
      LIST: {
        url: ModulePrefixes.PLATINUMREFERRALACCOUNTS,
        config: {
          color: COLORS.GREEN
        }
      },
      VIEW: {
        urlCreator: (params: Record<string, any>) => {
        const referId = params['referId'];
        return ModulePrefixes.SUBMENU + ModulePrefixes.REFERRALACCOUNTS + ModulePrefixes.PLATINUMREFERRALACCOUNTS  + '/' + referId
        },
        config: {
          color: COLORS.GREEN
        }
      },
    },
    REFERRALIMPERSONATE: {
      LIST: {
        url: ModulePrefixes.REFERRALIMPERSONATE,
        config: {
          color: COLORS.GREEN
        }
      },
      VIEW: {
        urlCreator: (params: Record<string, any>) => {
        const referId = params['referId'];
        return ModulePrefixes.SUBMENU + ModulePrefixes.REFERRALACCOUNTS + ModulePrefixes.REFERRALIMPERSONATE  + '/' + referId
        },
        config: {
          color: COLORS.GREEN
        }
      },
    },

  },

  DASHBOARD: {
    LIST: {
      url: ModulePrefixes.DASHBOARD,
      config: {
        color: COLORS.ORANGE,
      }
    },
    REFERRALBYMONTHCGM: {
      LIST: {
        url: ModulePrefixes.REFERRALBYMONTHCGM,
        config: {
          color: COLORS.ORANGE
        }
      },
    },
    COMPANYKPIS: {
      LIST: {
        url: ModulePrefixes.COMPANYKPIS,
        config: {
          color: COLORS.ORANGE
        }
      },
    },
  },

  SETTING: {
    LIST: {
      url: ModulePrefixes.SETTING,
      config: {
        color: COLORS.BLUE,
      }
    },
    BIOMETRIC: {
      LIST: {
        url: ModulePrefixes.BIOMETRIC,
        config: {
          color: COLORS.BLUE
        }
      },
    }
  },

  UTILITIES: {
    LIST:{
      url: ModulePrefixes.UTILITIES,
      config: {
        color: COLORS.YELLOW
      }
    },
    SCANNERDOC: {
      LIST:{
        url: ModulePrefixes.SCANNERDOC,
        config: {
          color: COLORS.YELLOW
        }
      }
    },
  },

  SPLASHSCREEN: '/splash-screen',
  LOGIN: '/login',
  TABS: '/app/tabs/menu',
  TAB: '/app/tabs',
  REFERRALSBYMONTH: '/referralsbymonth/',
  // COMPANYKPIS: '/companykpis/',
  // PENDINGPATIENTS: '/pendingpatients/',
  ACTIVECGMPATIENTSBYREP: '/activecgmpatientsbyrep/',
  // DAILYCUMMULATIVEREPORT: '/dailycummulativereport/',
  // FIELDSALESCOMMISSIONREPORT: '/fieldsalescommissionreport/',
  PATIENTSUMMARY: '/patientsummary/',
  // PATIENTSUMMARYNOTEACTIVE: '/patientsummarynotactive/',
  // PATIENTSUMMARYBYCOMPANY: '/patientsummarybycompany/',
  // CLINICCALREFERRALOFFICES: '/clinicalreferraloffices/',
  // PLATINUMREFERRALS: '/platinumreferrals/',
  // REFERRALPORTALACCOUNTS: '/referralportalaccounts/',
  SCANNER: '/scanner/',
  // PATIENTPISTUTSREPORT: '/patientpistatusreport/',
  // EXPIRINGDOCUMENTS: '/expiringdocuments/',
  PATIENTDETAILS:'/patient-details/',
  REFERRALOFFICEDETAILS:'/referral-office-details/',
  REFERRALEDITOFFICEDETAILS:'/referral-office-edit/',
  FORGOTPASSWORD:'/forgotpassword',



};

