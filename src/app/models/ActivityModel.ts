import { Monitor } from "./MonitorModel";
import { ActivityType } from './ActivityTypeModel';

export class Activity {
    id : number;
    activity_type: ActivityType;
    monitors: Monitor[];
    date_start: string;
    date_end: string;

    constructor(activity_type: ActivityType, monitors: Monitor[], date_start: string, date_end: string, id: number){
        this.activity_type = activity_type;
        this.monitors = monitors;
        this.date_start = date_start;
        this.date_end = date_end;
        this.id = id;
    }
}