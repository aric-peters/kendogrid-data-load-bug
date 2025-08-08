import { Component, inject } from '@angular/core';
import { GridModule } from '@progress/kendo-angular-grid';
import { TableDataService } from './table.service';

@Component({
  selector: 'app-table',
  imports: [GridModule],
  templateUrl: './table.html'
})
export class Table {
  private tableDataService = inject(TableDataService);
  public tableDataResource = this.tableDataService.tableDataResource;
}
