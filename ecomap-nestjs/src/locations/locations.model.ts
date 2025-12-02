import * as mongoose from 'mongoose';

export const LocalSchema = new mongoose.Schema({
    nome: { type: String, required: true },
    descricao: { type: String, required: true },
    categoria: { type: String, required: true },
    endereco: { type: String },
    latitude: { type: Number, required: true },
    longitude: { type: Number, required: true },
    imagem: { type: String },  
    acessibilidade: { type: String, default: 'moderado' },
    avaliacao: { type: Number, default: 0 },
    caracteristicas: { type: [String], default: [] }
}, { collection: 'locais', timestamps: true }); 


export interface Local extends mongoose.Document {
    id: string;
    nome: string;
    descricao: string;
    categoria: string;
    endereco?: string;
    latitude: number;
    longitude: number;
    imagem?: string;
    acessibilidade: string;
    avaliacao: number;
    caracteristicas: string[];
}
