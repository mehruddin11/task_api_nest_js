import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { Note } from './entities/note.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { NotFoundError } from 'rxjs';

@Injectable()
export class NoteService {
  //  logger
  private readonly logger = new Logger(NoteService.name);
  // repository injection
  constructor(
    @InjectRepository(Note) private readonly noteRepo: Repository<Note>,
  ) {}

  /**
   * Creates a new note in the database.
   * @param note - The note object to be created.
   * @returns A promise that resolves with the created note object.
   */
  async createNote(note: Note): Promise<Note> {
    const createdNotes = await this.noteRepo.save(note);
    this.logger.log(`Note created with id : ${createdNotes.id}`);
    return createdNotes;
  }
  /**
   * Returns all notes from the database.
   * @returns A promise that resolves with an array of Note objects.
   */

  async getAllNotes(): Promise<Note[]> {
    return this.noteRepo.find();
  }

  // get note by id
  async getNoteById(id: number): Promise<Note> {
    const note = await this.noteRepo.findOneBy({ id });

    if (!note) {
      this.logger.warn(`Note with id ${id} not found`);
      throw new NotFoundException(`Note with id ${id} not found`);
    }

    return note;
  }

  // update note by id
  async updateNoteById(id: number, note: Note): Promise<Note> {
    const existingNote = await this.noteRepo.findOneBy({ id });
    if (!existingNote) {
      {
        this.logger.warn(`Note with id ${id} not found`);
        throw new NotFoundException(`Note with id ${id} not found`);
      }
    }
    const updatedNote = Object.assign(existingNote, note);
    return this.noteRepo.save(updatedNote);
  }

  // delete note by id
  async deleteNoteById(id: number): Promise<Object> {
    const existingNote = await this.noteRepo.findOneBy({ id });
    if (!existingNote) {
      {
        this.logger.warn(`Note with id ${id} not found`);
        throw new NotFoundException(`Note with id ${id} not found`);
      }
    }
    await this.noteRepo.delete(id);
    this.logger.log(`Note with id ${id} deleted successfully`);
    return { sucess: true, message: `Note with id ${id} deleted successfully`, data : null  };
  }
}
