import { Injectable, resource } from '@angular/core';

interface Company {
  id: number,
  name: string,
  phone: string,
  country: string
}

@Injectable({
  providedIn: 'root'
})
export class TableDataService {
  public tableDataResource = resource({
    loader: (): Promise<Company[]> => {
      return fetch('https://fakerapi.it/api/v2/companies?_quantity=50')
        .then((response) => response.json())
        .then((json) => json.data);
    }
  });
}
