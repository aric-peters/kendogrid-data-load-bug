import { Component, inject, signal } from '@angular/core';
import { GridModule } from '@progress/kendo-angular-grid';
import { TableTwoDataService } from './table-two.service';

@Component({
  selector: 'app-table-two',
  imports: [GridModule],
  templateUrl: './table-two.html',
})
export class TableTwo {
  private tableDataService = inject(TableTwoDataService);
  public tableDataResource = this.tableDataService.tableDataResource;
}
