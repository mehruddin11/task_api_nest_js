import { IsNotEmpty } from "class-validator";

export class NoteDto {
  
  @IsNotEmpty()
  title: string;
  @IsNotEmpty()
  content: string;
  createdAt: Date;
  updatedAt: Date;
}
