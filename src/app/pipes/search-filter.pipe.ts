import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'searchFilter',
    pure: true
})
export class SearchFilterPipe implements PipeTransform {
  transform(items: any[], searchText: string, searchFields: string[]): any[] {
    if (!items) {
      return [];
    }
    if (!searchText) {
      return items;
    }
    // Remove whitespace, convert to lowercase, and remove punctuation from searchText
    searchText = searchText.toLowerCase().replace(/\s+/g, '').replace(/[^\w\s]/gi, '');
    
    const results = items.filter(item => {
      return searchFields.some(searchField => {
        // Remove whitespace, convert to lowercase, and remove punctuation from fieldValue
        const fieldValue = (item[searchField] || '').toString().toLowerCase().replace(/\s+/g, '').replace(/[^\w\s]/gi, '');
        return fieldValue.includes(searchText);
      });
    });
    return results;
  }
}
