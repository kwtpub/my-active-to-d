import { Task } from "../../generated/prisma/client";
import { TodoModel } from "../models/todo.model.js";



export class TodoService {
  private model = new TodoModel();

  async createTask(dto: Task) {
    const task = await this.model.createTask(dto.title);
    return task;  
  }
  async deleleTask(dto: Task) {
    const task = await this.model.deleteTask(dto.id)  
    return task;
  }

  async getTask(dto: Task ) {
    const task = await this.model.getTask(dto.id)
    return task;
  }

  async getAllTask() {
    const tasks = await this.model.getAllTask();
    return tasks;
  }

  async updateTask(dto: Task) {
    const task = await this.model.updateTask(dto.id, dto.title, dto.done);
    return task
  }

}

