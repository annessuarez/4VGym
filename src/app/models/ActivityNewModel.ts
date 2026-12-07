export class ActivityNew {
  id: number;
  activity_type_id: number;
  monitors_id: number[];
  date_start: string;
  date_end: string;

  constructor(
    activity_type_id: number,
    monitors_id: number[],
    date_start: string,
    date_end: string,
    id: number
  ) {
    this.activity_type_id = activity_type_id;
    this.monitors_id = monitors_id;
    this.date_start = date_start;
    this.date_end = date_end;
    this.id = id;
  }
}