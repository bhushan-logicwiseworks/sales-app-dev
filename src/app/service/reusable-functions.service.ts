import { Component, Injectable, inject } from '@angular/core';


@Injectable({
  providedIn: 'root',
})

export class ReusableFunctionService {
  constructor() {}

  calling(number: string | undefined) {
    if (number && number.trim() !== '') {
      window.open('tel:' + number);
    }
  }


  email(email:string,subject:string,body:string) {
    const mailtoUrl = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(mailtoUrl, '_system');
  }

}
