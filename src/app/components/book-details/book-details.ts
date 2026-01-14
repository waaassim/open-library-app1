import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BookService } from '../../services/book';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-book-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './book-details.html',
  styleUrls: ['./book-details.css']
})
export class BookDetailsComponent implements OnInit {
  book: any = null;
  bookId: string = '';
  loading: boolean = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private bookService: BookService
  ) { }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.bookId = params['id'];
      this.loadBookDetails();
    });
  }

  loadBookDetails() {
    this.loading = true;
    this.bookService.getBookById(this.bookId).subscribe(data => {
      this.book = data;
      this.loading = false;
    });
  }

  getCoverUrl(coverId: number): string {
    return `https://covers.openlibrary.org/b/id/${coverId}-L.jpg`;
  }

  goBack() {
    this.router.navigate(['/']);
  }

  getDescription(): string {
    if (typeof this.book.description === 'string') {
      return this.book.description;
    } else if (this.book.description?.value) {
      return this.book.description.value;
    }
    return 'Aucune description disponible';
  }
}
