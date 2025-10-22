import { IsString, IsNotEmpty } from 'class-validator';

export class CreateWeatherDTO {
  @IsString()
  @IsNotEmpty()
  cityName!: string;

  @IsString()
  country?: string;
}
