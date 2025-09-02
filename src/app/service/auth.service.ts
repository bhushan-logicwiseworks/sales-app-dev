import { Injectable, inject } from '@angular/core';
import { first } from 'rxjs/operators';
import firebase from 'firebase/compat/app';
import {
  Auth,
  authState,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut,
} from '@angular/fire/auth';
import { Firestore, collection } from '@angular/fire/firestore';
import { User } from '../interfaces/user.interface';
import { getDatabase, ref, objectVal, object } from '@angular/fire/database';
import { FirebaseApp } from '@angular/fire/app';

@Injectable({ providedIn: 'root' })
export class AuthService {
  authState$: any;
  private userauth!: {
    user: any;
    additionalUserInfo?: firebase.auth.AdditionalUserInfo | null | undefined;
    credential?: firebase.auth.AuthCredential | null;
    operationType?: string | null | undefined;
  };
  private userdata;
  private menudata;
  private submenudata;
  private vaultdata;
  // private profilepicdata;
  // private vaultpicdata;
  public salesid: unknown;
  private firestore: Firestore = inject(Firestore); // inject Cloud Firestore
  private auth: Auth = inject(Auth);
  private database: any; // Define the type as per AngularFire types

  defaultAvatar =
    'https://freeiconshop.com/wp-content/uploads/edd/person-outline-filled.png';
  user: {
    datecreated: string;
    email: string;
    enabletouchid: string;
    fullname: string;
    nickname: string;
    displayName: string;
    profilepic: string;
    photoURL: string;
    paymentplan: string;
    vaultid: string;
    idToken: string;
    lastsignin: string;
    animation: string;
    uid: string;
    salesid: string;
  } = {
    datecreated: '',
    email: '',
    enabletouchid: '',
    fullname: '',
    nickname: '',
    displayName: '',
    profilepic: '',
    photoURL: '',
    paymentplan: '',
    vaultid: '',
    idToken: '',
    lastsignin: '',
    animation: '',
    uid: '',
    salesid: '',
  };

  constructor(private _app: FirebaseApp) {
    this.database = getDatabase(this._app);

    this.authState$ = authState(this.auth);

    this.menudata = collection(this.firestore, 'menu');
    this.submenudata = collection(this.firestore, 'submenu');
    this.userdata = collection(this.firestore, 'users');
    this.vaultdata = collection(this.firestore, 'vaults');
    //  change remain
    // this.profilepicdata = firebase.storage().ref().child('/profilepics/');
    // this.vaultpicdata = firebase.storage().ref().child('/vaultpics/');
  }

  async login(email: string, password: string): Promise<User> {
    try {
      const afUser = await signInWithEmailAndPassword(
        this.auth,
        email,
        password
      );
      const token = await afUser.user.getIdToken(false);
      this.user.idToken = token;
      this.user.uid = afUser.user.uid;
      this.userauth = afUser;
      this.accessToken = this.user.idToken;
      let user = {
        datecreated: afUser.user.metadata.creationTime!,
        email: afUser.user.email!,
        enabletouchid: '',
        fullname: afUser.user.displayName!,
        nickname: afUser.user.displayName!,
        displayName: afUser.user.displayName!,
        profilepic: afUser.user.photoURL!,
        photoURL: afUser.user.photoURL!,
        paymentplan: '',
        vaultid: '',
        idToken: token,
        lastsignin: '',
        animation: '',
        uid: afUser.user.uid,
        salesid: '',
      };
      return user;
    } catch (error) {
      // Handle error here if needed
      console.error('Error during login:', error);
      throw error;
    }
  }
  async refreshToken(): Promise<string | null> {
    try {
      const token = await this.auth.currentUser!.getIdToken(true);
      localStorage.setItem('accessToken', token);
      return token;
    } catch (error) {
      console.error('Error during token refresh:', error);
      localStorage.removeItem('accessToken');
      return null;
    }
  }

  resetPassword(email: string) {
    return sendPasswordResetEmail(this.auth, email).then((user: any) => {});
  }

  async logout() {
    // await this.auth.signOut();
    await signOut(this.auth);
  }

  getUser() {
    return this.authState$.pipe(first()).toPromise();
  }

  set accessToken(token: string) {
    localStorage.setItem('accessToken', token);
  }

  get accessToken(): string {
    return localStorage.getItem('accessToken') ?? '';
  }

  /* async setPresence(status: string) {
    const user = await this.getUser();
    if (user) {
      return this.db.object('users/' + user.uid).update({ 'presence': status, lastsignin: this.timestamp });
    }
  } */

  get timestamp() {
    return firebase.database.ServerValue.TIMESTAMP;
  }

  /* updateOnUser() {
    const connection = this.db.object('.info/connected').valueChanges().pipe(
      map(connected => connected ? 'online' : 'offline')
    );
    return this.authState.pipe(
      switchMap(user => user ? connection : of('offline')),
      tap(status => this.setPresence(status))
    )
  } */

  /* updateOnAway() {
    document.onvisibilitychange = (e) => {
      if (document.visibilityState === 'hidden') {
        this.setPresence('away');
      } else {
        this.setPresence('online');
      }
    }
  } */

  /* updateOnDisconnect() {
    return this.authState.pipe(
      tap(user => {
        if (user) {
          this.db.object('users/' + user.uid).query.ref.onDisconnect()
            .update({
              'presence': 'offline',
              'lastsignin': this.timestamp
          });
        }
      })
    );
  } */

  //
  // sign up - create user
  //

  // createInitialSetup() {
  //   this.createUserProfile();
  //   this.createVault();
  // }

  // async createUserProfile() {
  //   var profile = {
  //     datecreated: this.timestamp,
  //     lastsignin: this.timestamp,
  //     email: this.userauth.user.email,
  //     enabletouchid: 'false',
  //     fullname: this.user.fullname,
  //     nickname: this.user.nickname,
  //     profilepic: this.defaultAvatar,
  //     animation: 'fade-in-bottom',
  //     paymentplan: 'Free'
  //   };
  //   this.user.enabletouchid = profile.enabletouchid;
  //   this.user.profilepic = profile.profilepic;
  //   const user = await this.getUser();
  //   if (user) {
  //     this.db.object('users/' + user.uid).update(profile);
  //   }
  // }

  // async createVault() {
  //   const user = await this.getUser();
  //   var vaultuser = {
  //       isadmin: true,
  //       createdby: this.userauth.user.email,
  //       dateCreated: this.timestamp,
  //   };
  //   //
  //   // Create Vault and get the key
  //   //
  //   this.user.vaultid = firebase.database().ref().child('vaults').push().key;
  //   if (user) {
  //     this.db.object('users/' + user.uid).update({vaultid : this.user.vaultid});
  //     this.db.object('vaults/' + this.user.vaultid + '/vaultusers/' + user.uid).update(vaultuser);
  //   }
  // }

  // getMenu() {
  //   return this.db.list('menu').valueChanges();
  // }

  // getSubmenu (category) {
  //   return this.db.list('submenu', ref => ref.orderByChild('category').equalTo(category)).valueChanges();
  // }

  getAnnouncement() {
    const metadataRef = ref(this.database, 'announcement');
    return objectVal(metadataRef);
  }

  // getActiveMenu(): Observable<any> {
  //   return this.db.list('menu/active', ref => ref.orderByChild('order'))
  //     .snapshotChanges()
  //     .pipe(
  //       map(actions => actions.map(action => {
  //         const key = action.payload.key;
  //         const data = action.payload.val();
  //         return {key, ...(data as {})}
  //       }, (error) => {
  //         //console.log("luis ", error)
  //       }
  //       ))
  //     )
  // }

  // getInactiveMenu(): Observable<any> {
  //   return this.db.list('menu/inactive', ref => ref.orderByChild('order'))
  //     .snapshotChanges()
  //     .pipe(
  //       map(actions => actions.map(action => {
  //         const key = action.payload.key;
  //         const data = action.payload.val();
  //         return {key, ...(data as {})}
  //       }, (error) => {
  //         //console.log("luis ", error)
  //       }
  //       ))
  //     )
  // }

  // getActiveSubMenu(category): Observable<any> {
  //   return this.db.list('submenu/active', ref => ref.orderByChild('category').equalTo(category))
  //     .snapshotChanges()
  //     .pipe(
  //       map(actions => actions.map(action => {
  //         const key = action.payload.key;
  //         const data = action.payload.val();
  //         return {key, ...(data as {})}
  //       }, (error) => {
  //         //console.log("luis ", error)
  //       }
  //       ))
  //     )
  // }

  // getInactiveSubMenu(category): Observable<any> {
  //   return this.db.list('submenu/inactive', ref => ref.orderByChild('category').equalTo(category))
  //     .snapshotChanges()
  //     .pipe(
  //       map(actions => actions.map(action => {
  //         const key = action.payload.key;
  //         const data = action.payload.val();
  //         return {key, ...(data as {})}
  //       }, (error) => {
  //         //console.log("luis ", error)
  //       }
  //       ))
  //     )
  // }

  // //
  // // Move or copy a Firebase path to a new location
  // // https://gist.github.com/katowulf/6099042
  // copyFbRecord(oldRef, newRef) {
  //   oldRef.once('value', function(snap) {
  //     newRef.set( snap.val(), function(error) {
  //       if( error && typeof(console) !== 'undefined' && console.error ) {  console.error(error); }
  //     });
  //   });
  // }

  // //
  // // USERS
  // //-----------------------------------------------------------------------
  // getAllUsers(): Observable<any> {
  //   return this.db.list('users', ref => ref.orderByChild('lastsignin'))
  //     .snapshotChanges()
  //     .pipe(
  //       map(actions => actions.map(action => {
  //         const key = action.payload.key;
  //         const data = action.payload.val();
  //         return {key, ...(data as {})}
  //       }, (error) => {
  //         //console.log("luis ", error)
  //       }
  //       ))
  //     )
  // }

  // // get role of user
  // GetSalesId() {
  //   this.db.object('users/' + this.user.uid + '/salesid').valueChanges().subscribe(data => {
  //     //console.log('this.user.uid', data);
  //     this.salesid = data;
  //   })
  // }
}
