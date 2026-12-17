import { Injectable, Logger, HttpException, HttpStatus } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { AxiosError } from 'axios';

@Injectable()
export class ProductClientService {
  private readonly logger = new Logger(ProductClientService.name);

  constructor(private readonly httpService: HttpService) {}

  async getProductById(productId: number): Promise<any> {
    try {
      this.logger.log(`Memanggil Product Service untuk produk ID: ${productId}`);
      const response = await firstValueFrom(
        this.httpService.get(`/products/${productId}`),
      );
      return response.data?.data ?? response.data;
    } catch (error) {
      this.handleHttpError(error as AxiosError, productId);
    }
  }

  async reduceStock(productId: number, newStock: number): Promise<any> {
    try {
      this.logger.log(`Mengurangi stok produk ID ${productId} menjadi ${newStock}`);
      const response = await firstValueFrom(
        this.httpService.put(`/products/${productId}`, { stock: newStock }),
      );
      return response.data?.data ?? response.data;
    } catch (error) {
      this.handleHttpError(error as AxiosError, productId);
    }
  }

  private handleHttpError(axiosError: AxiosError, productId: number) {
    if (axiosError.response?.status === 404) {
      this.logger.warn(`Produk dengan ID ${productId} tidak ditemukan`);
      throw new HttpException(
        `Produk dengan ID ${productId} tidak ditemukan`,
        HttpStatus.NOT_FOUND,
      );
    }
    if (axiosError.code === 'ECONNREFUSED') {
      this.logger.error('Product Service tidak dapat dihubungi');
      throw new HttpException(
        'Product Service sedang tidak tersedia',
        HttpStatus.SERVICE_UNAVAILABLE,
      );
    }
    if (axiosError.code === 'ECONNABORTED') {
      this.logger.error('Request ke Product Service timeout');
      throw new HttpException(
        'Product Service timeout',
        HttpStatus.GATEWAY_TIMEOUT,
      );
    }
    this.logger.error(`Error Product Service: ${axiosError.message}`);
    throw new HttpException(
      'Gagal berkomunikasi dengan Product Service',
      HttpStatus.BAD_GATEWAY,
    );
  }
}