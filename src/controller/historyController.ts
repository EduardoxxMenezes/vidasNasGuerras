import { Request, Response } from "express";
import { historyRepository } from "../repository/historyRepository"

const repo = new historyRepository();

export class HistoryController {


  async insert(req: Request, res: Response) {
    try {
      const { title, content, media, mapLatitute, mapLongitute} = req.body;

      const existing = await repo.findHistoryByTitle(title);
      if (existing) {
        res.status(400).json({ message: "History title already in use." });
        return;
      }

      const historyCreate = await repo.createHistory(title, content, media, mapLatitute, mapLongitute);
      res.status(201).json({ message: "History created successfully.", historyCreate });
    } catch (error) {
      res.status(500).json({ message: "Error creating History", details: error });
    }
  }

  async findAll(req: Request, res: Response) {
    try {
      const historyFind = await repo.findAllHistories();
      res.json(historyFind);
    } catch (error) {
      res.status(500).json({ message: "Error fetching histories", details: error });
    }
  }

  async findById(req: Request, res: Response) {
    try {
      const id = parseInt(String(req.params.id), 10);
      const article = await repo.findHistoryById(id);
      if (!article) {
        res.status(404).json({ message: "History not found." });
        return;
      }

    } catch (error) {
      res.status(500).json({ message: "Error fetching history", details: error });
    }
  }

  
async update(req: Request, res: Response) {
  try {
    const id = parseInt(String(req.params.id), 10);
    const { title, content, media, mapLatitute, mapLongitute} = req.body;

    const updateFields = { title, content, media, mapLatitute, mapLongitute};
    const updated = await repo.updateHistory(id, updateFields);

    if (!updated) {
      res.status(404).json({ message: "History not found." });
      return;
    }

    res.json({ message: "History updated successfully.", updated });
  } catch (error) {
    res.status(500).json({ message: "Error updating history", details: error });
  }
}

  async delete(req: Request, res: Response) {
    try {
      const id = parseInt(String(req.params.id), 10);
      const deleted = await repo.deleteHistory(id);

      if (!deleted) {
        res.status(404).json({ message: "History not found." });
        return;
      }

      res.json({ message: "History deleted successfully." });
    } catch (error) {
      res.status(500).json({ message: "Error deleting article", details: error });
    }
  }
}