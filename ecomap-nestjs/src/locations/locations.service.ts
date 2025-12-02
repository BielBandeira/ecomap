import { Injectable } from '@nestjs/common';
import { Local } from './locations.model';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

@Injectable() 
export class LocationsService {
    constructor(@InjectModel('Local') private readonly locaisModel: Model<Local>) {}

    async criarLocal(local: Local) {
        const novoLocal = new this.locaisModel({
            nome: local.nome,
            descricao: local.descricao,
            categoria: local.categoria,
            endereco: local.endereco,
            latitude: local.latitude,
            longitude: local.longitude,
            imagem: local.imagem,
            acessibilidade: local.acessibilidade,
            avaliacao: local.avaliacao || 0,
            caracteristicas: local.caracteristicas || []
        });
        const resultado = await novoLocal.save();
        return resultado;
    }

    async listarLocais() {
        const locais = await this.locaisModel.find().exec();
        return locais; 
    }

    async buscarLocalPorId(id: string): Promise<Local | null> {
        const local = await this.locaisModel.findById(id).exec();
        return local;
    }

    async atualizarLocal(id: string, dadosLocal: Local): Promise<boolean> {
        const localAtualizado = await this.locaisModel.findByIdAndUpdate(
            id, 
            dadosLocal, 
            { new: true } 
        );

        if (!localAtualizado) {
            return false;
        }
        return true;
    }


    async excluirLocal(id: string): Promise<boolean> {
        const localExcluido = await this.locaisModel.findByIdAndDelete(id);
        if (!localExcluido) {
            return false;
        }
        return true;
    }
}
