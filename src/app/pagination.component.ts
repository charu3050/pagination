import {
  Component,
  EventEmitter,
  Input,
  Output,
  SimpleChanges,
} from '@angular/core';

@Component({
  selector: 'app-pagination',
  templateUrl: './pagination.component.html',
})
export class PaginationComponent {
  totalPages: any;
  @Input() totalDataLength: number = 0;
  @Input() itemsPerPage: number = 0;
  @Output() pageChange = new EventEmitter<number>(); // emits current page number

  currentPage = 0;

  ngOnChanges() {
    const totalPages = Math.ceil(this.totalDataLength / this.itemsPerPage);
    this.totalPages = Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  onPageSelect(page: number) {
    this.currentPage = page;
    this.pageChange.emit(this.currentPage);
  }

  onPrev() {
    if (this.currentPage > 0) {
      this.currentPage--;
      this.pageChange.emit(this.currentPage);
    }
  }

  onNext() {
    const maxPage = this.totalPages.length;
    if (this.currentPage < maxPage - 1) {
      this.currentPage++;
      this.pageChange.emit(this.currentPage);
    }
  }
}
