import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClient, Task, Prisma } from '@prisma/client';
import { UpdateTaskDto } from './dto/update-task.dto';

const prisma = new PrismaClient();

@Injectable()
export class TasksService {
  async create(data: { title: string; done?: boolean }) {
  return prisma.task.create({
    data: {
      title: data.title,
      done: data.done ?? false,
    },
  });
}


 async findAll() {
  return prisma.task.findMany({ orderBy: { createdAt: 'desc' } });
}

  async update(id: number, data: UpdateTaskDto): Promise<Task> {
    const exists = await prisma.task.findUnique({ where: { id } });
    if (!exists) throw new NotFoundException('Task not found');
    return prisma.task.update({
  where: { id },
  data: {
    title: data.title,
    done: data.done,
  },
});

  }

  async remove(id: number): Promise<void> {
    const exists = await prisma.task.findUnique({ where: { id } });
    if (!exists) throw new NotFoundException('Task not found');
    await prisma.task.delete({ where: { id } });
  }
}
