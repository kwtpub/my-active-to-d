import { channel } from "diagnostics_channel";
import { TodoService } from "../service/todo.service.js";
import {Request, Response} from 'express';
const todoService = new TodoService();

export class TodoController {
  async create(req: Request, res: Response) {
    try {
      const task = await todoService.createTask(req.body)
      res.status(201).json(task)
    } catch(e) {
      res.status(400).json({ error: e instanceof Error ? e.message : 'Unknown error' })
    }
  }

  async delete(req: Request, res: Response) {
    try {
  const task = await todoService.deleleTask({id: Number(req.params!.id), title: req.body!.title, done: req.body!.done});
      res
        .status(201)
        .send(`Удален task ${JSON.stringify(task)}`)
    } catch(e) {
      res.status(400).json({ error: e instanceof Error ? e.message : 'Unknown error' })
    }
  }

  async getTask(req: Request, res: Response) {
    try {
      const task = await todoService.getTask({id: Number(req.params.id), title: req.body.title, done:req.body.done})
      res
      .status(201)
      .json(task)
    } catch(e) {

    }
  }
  async getAllTasks(req: Request, res: Response) {
    try {
      const tasks = await todoService.getAllTask()
      res.status(201).json(tasks)
    } catch(e){
      res.status(400).json({ error: e instanceof Error ? e.message : 'Unknown error' })
    }
  }
  async updateTask(req: Request, res: Response) {
    try {
  const task = await todoService.updateTask({id: Number(req.params!.id), title: req.body!.title, done: req.body!.done});
      res.status(201)
    } catch (e) {
      res.status(400).json({ error: e instanceof Error ? e.message : 'Unknown error' })
    }
  }
  
}
