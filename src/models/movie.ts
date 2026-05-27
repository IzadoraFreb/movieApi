import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm";
import { Director } from "./director";

@Entity()
export class Movie {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  title!: string;

  @Column({ length: 255 })
  description!: string;

  @Column()
  releaseYear!: number;
 
  @Column()
  genre!: string;

  @ManyToOne(() => Director, director => director.movies, { onDelete: "CASCADE" })
  director!: Director;
}
