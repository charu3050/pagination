import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { PaginationComponent } from './pagination.component';


@NgModule({
  declarations: [AppComponent,
  PaginationComponent],
  imports: [BrowserModule, FormsModule,HttpClientModule,CommonModule],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
