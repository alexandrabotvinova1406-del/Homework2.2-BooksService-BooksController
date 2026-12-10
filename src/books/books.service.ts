import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Book, BookDocument } from './schemas/book.schema';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';

@Injectable()
export class BooksService {
  constructor(
    @InjectModel(Book.name) private bookModel: Model<BookDocument>,
  ) {}

  // POST
  async create(createBookDto: CreateBookDto): Promise<BookDocument> {
    const createdBook = new this.bookModel(createBookDto);
    return createdBook.save();
  }

  // GET
  async findAll(): Promise<BookDocument[]> {
    return this.bookModel.find().exec();
  }

  // PUT
  async update(id: string, updateBookDto: UpdateBookDto): Promise<BookDocument | null> {
    return this.bookModel
      .findOneAndUpdate({ _id: id }, updateBookDto, { new: true })
      .exec();
  }

  // DELETE)))
  async delete(id: string): Promise<BookDocument | null> {
    return this.bookModel.findOneAndDelete({ _id: id }).exec();
  }
}