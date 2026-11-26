import { Controller, Get, Post, Body } from '@nestjs/common';
import { BooksService } from './books.service';
import type { Book } from './book.interface';

@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Get()
  findAll(): Book[] {
    return this.booksService.findAll();
  }

  @Post()
  create(@Body() newBook: Book): Book {
    return this.booksService.create(newBook);
  }
}