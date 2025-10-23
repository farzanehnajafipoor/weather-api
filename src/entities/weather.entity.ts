import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { IsNotEmpty, IsString, IsNumber, Min, Max } from 'class-validator';

@Entity()
export class Weather {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  @IsNotEmpty()
  @IsString()
  cityName!: string;

  @Column()
  @IsString()
  country!: string;

  @Column('float')
  temperature!: number;

  @Column()
  @IsString()
  description!: string;

  @Column('int')
  @Min(0)
  @Max(100)
  humidity!: number;

  @Column('float')
  @Min(0)
  windSpeed!: number;

  @Column({ type: 'timestamptz' })
  fetchedAt!: Date;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
