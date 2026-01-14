import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { BookService } from '../../services/book';
import { CommonModule } from '@angular/common';
import { SearchBarComponent } from '../search-bar/search-bar';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [CommonModule, SearchBarComponent],
  templateUrl: './book-list.html',
  styleUrls: ['./book-list.css']
})
export class BookListComponent implements OnInit {
  booksList: any[] = [];
  loading: boolean = true;

  constructor(
    private bookService: BookService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadBooks();
  }

  loadBooks() {
    this.loading = true;
    this.bookService.getBooks().subscribe((data) => {
      this.booksList = data.works;
      this.loading = false;
    });
  }

  searchByTitle(title: string) {
    this.loading = true;
    this.bookService.searchByTitle(title).subscribe((data) => {
      this.booksList = data.docs;
      this.loading = false;
    });
  }

  searchByYear(year: number) {
    this.loading = true;
    this.bookService.searchByYear(year).subscribe((data) => {
      this.booksList = data.docs;
      this.loading = false;
    });
  }

  getCoverUrl(coverId: number): string {
    return `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`;
  }

  viewDetails(book: any) {
    const bookId = book.key.replace('/works/', '');
    this.router.navigate(['/book', bookId]);
  }
}
