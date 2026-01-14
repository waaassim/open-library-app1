import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './search-bar.html',
  styleUrls: ['./search-bar.css']
})
export class SearchBarComponent {
  @Output() searchByTitle = new EventEmitter<string>();
  @Output() searchByYear = new EventEmitter<number>();

  titleQuery: string = '';
  yearQuery: number | null = null;

  onSearchTitle() {
    if (this.titleQuery.trim()) {
      this.searchByTitle.emit(this.titleQuery);
    }
  }

  onSearchYear() {
    if (this.yearQuery) {
      this.searchByYear.emit(this.yearQuery);
    }
  }
}
