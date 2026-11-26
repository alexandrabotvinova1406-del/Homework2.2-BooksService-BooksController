import { Injectable } from '@nestjs/common';
import { Book } from './book.interface';

@Injectable()
export class BooksService {
  private readonly books: Book[] = [
    { id: 1, title: 'Мастер и Маргарита', author: 'Михаил Булгаков' },
    { id: 2, title: 'Преступление и наказание', author: 'Фёдор Достоевский' },
  ];

  findAll(): Book[] {
    return this.books;
  }

  create(book: Book): Book {
    this.books.push(book);
    return book;
  }
}