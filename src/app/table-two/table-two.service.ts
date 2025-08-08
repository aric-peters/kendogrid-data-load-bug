import { Injectable, resource } from '@angular/core';

interface Person {
  id: number,
  firstname: string,
  phone: string,
  email: string
}

@Injectable({
  providedIn: 'root'
})
export class TableTwoDataService {
  public tableDataResource = resource({
    loader: (): Promise<Person[]> => {
      return fetch('https://fakerapi.it/api/v2/persons?_quantity=50')
        .then((response) => response.json())
        .then((json) => {console.log(json.data); return json.data});
    }
  });
}
