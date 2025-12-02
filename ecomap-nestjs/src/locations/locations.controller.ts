import { Controller, Body, Post, Get, Put, Param, Delete, UseInterceptors, UploadedFile } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { LocationsService } from './locations.service';
import type { Local } from './locations.model';


const storage = diskStorage({
  destination: './public/uploads',
  filename: (req, file, callback) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const ext = extname(file.originalname);
    callback(null, `local-${uniqueSuffix}${ext}`);
  },
});

@Controller('locais')
export class LocationsController {
  constructor(private readonly locationsService: LocationsService) {}


  @Post()
  @UseInterceptors(FileInterceptor('imagem', { storage }))
  async criarLocal(
    @Body() local: any,
    @UploadedFile() imagem: Express.Multer.File,
  ): Promise<Local> {
    if (imagem) {
      local.imagem = `/uploads/${imagem.filename}`;
    }
    
    if (local.latitude) local.latitude = parseFloat(local.latitude);
    if (local.longitude) local.longitude = parseFloat(local.longitude);
    if (local.avaliacao) local.avaliacao = parseFloat(local.avaliacao);
    if (typeof local.caracteristicas === 'string') {
      local.caracteristicas = local.caracteristicas.split(',').map((c: string) => c.trim());
    }
    
    let resp = await this.locationsService.criarLocal(local);
    return resp;
  }

  @Get()
  async listarTodosLocais(): Promise<Local[]> {
    return this.locationsService.listarLocais();
  }

  @Get(':id')
  async buscarLocalPorId(@Param('id') id: string): Promise<Local | null> {
    return this.locationsService.buscarLocalPorId(id);
  }

  @Put(':id')
  @UseInterceptors(FileInterceptor('imagem', { storage }))
  async atualizarLocal(
    @Param('id') id: string,
    @Body() local: any,
    @UploadedFile() imagem: Express.Multer.File,
  ): Promise<{ mensagem: string }> {
    if (imagem) {
      local.imagem = `/uploads/${imagem.filename}`;
    }
    
    if (local.latitude) local.latitude = parseFloat(local.latitude);
    if (local.longitude) local.longitude = parseFloat(local.longitude);
    if (local.avaliacao) local.avaliacao = parseFloat(local.avaliacao);
    if (typeof local.caracteristicas === 'string') {
      local.caracteristicas = local.caracteristicas.split(',').map((c: string) => c.trim());
    }
    
    const atualizado = await this.locationsService.atualizarLocal(id, local);
    if (atualizado) {
      return { mensagem: 'Local atualizado com sucesso' };
    } else {
      return { mensagem: 'Local não encontrado' };
    }
  }

  @Delete(':id')
  async excluirLocal(
    @Param('id') id: string): Promise<{ mensagem: string }> {
    const excluido = await this.locationsService.excluirLocal(id);
    if (excluido) {
      return { mensagem: 'Local excluído com sucesso' };
    } else {
      return { mensagem: 'Local não encontrado' };
    }
  }
}
