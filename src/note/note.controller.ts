import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { NoteService } from './note.service';
import { Note } from './entities/note.entity';

@Controller('note/api')
export class NoteController {
  constructor(private readonly noteService: NoteService) {}
  @Post('')
  createNote(@Body() note: Note) {
    return this.noteService.createNote(note);
  }

  // get all Notes
  @Get('')
  getAllNotes() {
    return this.noteService.getAllNotes();
  }

  // get note by id
  @Get('/:id')
  getNoteById(@Param('id') id: number) {
    return this.noteService.getNoteById(id);
  }

  //update note by id
  @Put('/:id')
  updateNoteById(@Param('id') id: number, @Body() note: Note) {
    return this.noteService.updateNoteById(id, note);
  }

  //delete note by id
  @Delete('/:id')
  deleteNoteById(@Param('id') id: number) {
    return this.noteService.deleteNoteById(id);
  }
}
