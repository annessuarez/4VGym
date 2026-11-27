export class ActivityType {
    id: number;
    name: string;
    'number-monitors' :number;
    
    constructor(name: string, numberMonitors:number, id:number){
        this.name = name;
        this['number-monitors'] = numberMonitors;
        this.id = id;
    }
}