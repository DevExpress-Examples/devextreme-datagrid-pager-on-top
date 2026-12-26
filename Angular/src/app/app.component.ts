import { Component, signal } from '@angular/core';
import DataSource from 'devextreme/data/data_source';
import generateData from './data';
import { DxDataGridModule, DxPaginationModule } from 'devextreme-angular';

@Component({
  selector: 'app-root',
  imports: [DxDataGridModule, DxPaginationModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  title = 'Angular';

  allowedPageSizes: number[] = [5, 10, 15];

  pageIndex = signal(1);

  pageSize = signal(10);

  itemCount = signal(0);

  componentWidth = 800;

  dataSource: DataSource;

  constructor() {
    this.dataSource = new DataSource({
      store: {
        type: 'array',
        data: generateData(100000),
        key: 'id',
      },
      onLoadingChanged: (isLoading: boolean) => {
        if (!isLoading) {
          this.itemCount.set(this.dataSource.totalCount());
        }
      },
    });
  }

  onPageSizeChange(value: number): void {
    this.pageIndex.set(1);
    this.pageSize.set(value);
  }

  onPageIndexChange(value: number): void {
    this.pageIndex.set(value);
  }

  onGridOptionChanged(e: { fullName?: string }): void {
    if (e.fullName && e.fullName.includes('filterValue')) {
      this.pageIndex.set(1);
    }
  }
}
