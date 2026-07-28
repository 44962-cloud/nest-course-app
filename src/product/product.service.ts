import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service'; // ตรวจสอบ path ของ PrismaService ให้ตรงกับโปรเจกต์ของคุณ
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductService {
  constructor(private readonly prisma: PrismaService) {}

  // POST - Create
  async create(createProductDto: CreateProductDto) {
    return this.prisma.product.create({
      data: createProductDto,
    });
  }

  // GET - Read Many
  async findAll() {
    return this.prisma.product.findMany();
  }

  // GET - Read by ID
  async findOne(id: number) {
    const product = await this.prisma.product.findUnique({
      where: { id },
    });
    if (!product) {
      throw new NotFoundException(`ไม่พบสินค้า ID ${id}`);
    }
    return product;
  }

  // PATCH - Update by ID
  async update(id: number, updateProductDto: UpdateProductDto) {
    await this.findOne(id); // เช็กว่ามีสินค้าไหม
    return this.prisma.product.update({
      where: { id },
      data: updateProductDto,
    });
  }

  // DELETE - Delete by ID
  async remove(id: number) {
    await this.findOne(id); // เช็กว่ามีสินค้าไหม
    return this.prisma.product.delete({
      where: { id },
    });
  }
}