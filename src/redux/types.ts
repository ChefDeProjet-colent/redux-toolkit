export const ADD="ADD"
export const EDIT="EDIT"

export interface User{
    id?:number;
    nom:string;
    prenom:string;
    adress:string;
}
export interface ActionUser{
    type: typeof ADD | typeof EDIT,
   payload: User
}
export interface ActionNotif{
   payload: NotificationType
}

export interface NotificationType{
    id?:string;
    title:string;
    message:string;
    status?:string;
}

