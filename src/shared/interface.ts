export interface IEvent {
  name: string;
  description: string;
  image: string;
  imagePosition: string;
  date: string;
  id: number;
  info?: string | undefined;
}
export interface ICTA {
  text: string;
  link: string;
  label: string;
}
export interface ISport {
  title: string;
  description: string;
  image: string;
  imagePosition?: string;
  level: string;
}
