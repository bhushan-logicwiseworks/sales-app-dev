import { Pipe, PipeTransform } from '@angular/core';
import { DatePipe } from '@angular/common';

@Pipe({ name: 'dateFormat' })
export class DateFormatPipe extends DatePipe implements PipeTransform {

  //https://stackoverflow.com/questions/40526102/how-do-you-format-a-date-time-in-typescript

  override transform(value: any, args?: any): any {
    
    if(value === '1900-01-01T00:00:00') {
      return '';
    } else {
      ///MMM/dd/yyyy 
      return super.transform(value, "M/d/yyyy");
    }
  }

}