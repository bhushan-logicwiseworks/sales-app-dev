import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'isExpiring' })
export class ExpiringDatePipe implements PipeTransform {

  transform(val: string | number | Date | undefined | null): boolean {
    if (!val) return false; // Return false if the value is undefined, null, or empty string

    let newDate = new Date(val);
    let dateDoc = newDate.getTime();
    let today = new Date();
    let dateTS = new Date().setDate(today.getDate() + 30);
    let dateNew = new Date(dateTS);
    let date30 = dateNew.getTime();

    return dateDoc < date30;
  }
}
