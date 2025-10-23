import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
})
export class AppComponent {
  data: any;
  currentPage = 0;
  ItemsPerPage = 10;
  constructor(private http: HttpClient) {
    this.getData();
  }
  getData() {
    this.http
      .get('https://jsonplaceholder.typicode.com/comments')
      .subscribe((res) => {
        this.data = res;
      });
  }

  get PaginatedData() {
    const start = this.currentPage * this.ItemsPerPage;
    const end = start + this.ItemsPerPage;
    return this.data.slice(start, end);
  }

  onPageChange(page: any) {
    this.currentPage = page;
  }
}
