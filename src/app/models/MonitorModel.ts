export class Monitor {
    id : number;
    nombre : string;
    email : string;
    phone : string;
    photo?: string;

    constructor (id: number, nombre: string, email: string, phone: string, photo: string ){
        this.id = id;
        this.nombre = nombre;
        this.email = email;
        this.phone = phone;
        this.photo = photo;
    }
}
