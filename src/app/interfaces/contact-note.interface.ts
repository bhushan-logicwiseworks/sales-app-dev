export interface ContactNote {
    patientId: string,
    type: string,
    note: string,
    disposition: string,
  }


  export interface DisplayContactNote {
    addDate: string;
    addUserId:string;
    contactType:string;
    entityID:number;
    entityType:string;
    id:number;
    message:string;
    note:string;
    priority:string;
    }

  export type GetContactNotes = DisplayContactNote[];
