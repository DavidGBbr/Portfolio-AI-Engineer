import { StaticImageData } from "next/image";

export interface ProjectType {
  id: number;
  name: string;
  description: string;
  techs: string[];
  site: string;
  image: StaticImageData;
}
