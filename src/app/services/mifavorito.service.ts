import { Injectable } from "@angular/core";

export interface DeadpoolInfo {
    nombre: string;
    alias: string;
    poderes: string[];
    historia: string;
    imagenes: string[];
    frasesCelebres: string[];
    equipamiento: string[];
    aparicionesDestacadas: {
        titulo: string;
        año: string;
        descripcion: string;
    }[];
}

@Injectable({
    providedIn: 'root'
})
export class MiFavoritoService {
    private deadpoolInfo: DeadpoolInfo = {
        nombre: "Wade Wilson",
        alias: "Deadpool",
        poderes: [
            "Factor curativo acelerado",
            "Inmortalidad",
            "Maestría en combate",
            "Experto en armas",
            "Ruptura de la cuarta pared"
        ],
        historia: "Wade Wilson era un mercenario que desarrolló un cáncer terminal. Se sometió al programa Arma X, que le otorgó un factor curativo pero desfiguró su cuerpo y afectó su mente.",
        imagenes: [
            "assets/img/pool.jpg",
            "assets/img/deadpool_logo.jpg",
            "assets/img/deadpool-action.jpg",
            "assets/img/deadpool-pose.jpg"
        ],
        frasesCelebres: [
            "¡Chimichangas!",
            "¡Máximo esfuerzo!",
            "¿Alguien más está viendo esto?",
            "Soy consciente de que estoy en una película... o ¿es un cómic?"
        ],
        equipamiento: [
            "Katanas",
            "Pistolas Desert Eagle",
            "Granadas",
            "Dispositivo de teletransporte",
            "Bolsas con munición infinita"
        ],
        aparicionesDestacadas: [
            {
                titulo: "Deadpool",
                año: "2016",
                descripcion: "Primera película en solitario donde busca venganza contra Ajax"
            },
            {
                titulo: "Deadpool 2",
                año: "2018",
                descripcion: "Protege a un mutante mientras enfrenta a Cable"
            }
        ]
    };

    constructor() {
        console.log("Servicio de Deadpool listo para usar");
    }

    getDeadpoolInfo(): DeadpoolInfo {
        return this.deadpoolInfo;
    }
}
