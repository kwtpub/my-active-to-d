import { PrismaClient } from "../../generated/prisma/client.js";

export class TodoModel {
 private prisma = new PrismaClient();

 public async createTask(title: string) {
  return this.prisma.task.create({
    data: {
      title,
      }
    })
  }

  public async deleteTask(id: number) {
    return this.prisma.task.delete({
      where: {
        id: id,
      }
    })
  }

  public async getTask(id: number) {
    return this.prisma.task.findUnique({
      where: {
        id: id,
      }
    })      
  }

  public async getAllTask() {
    return this.prisma.task.findMany()
  }
    
  public async updateTask(id: number, title: string, done: boolean) {
    const exitingTask = await this.prisma.task.update({
      where: {
        id: id,
      }, 
      data: {
        title: title,
        done: done,
      }
    })
    if(!exitingTask) {
      throw new Error("Task now found")
      return;
    }
    return exitingTask;
  }

} 
