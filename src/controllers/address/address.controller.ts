import { Request, Response } from "express";
import dataBase from "../../database/ormconfig";
import { Addresses } from "../../models/Addresses";

export class AddressController {
  private repo = dataBase.getRepository(Addresses);

  create = async (req: Request, res: Response) => {
    try {
      const address = this.repo.create(req.body);
      const saved = await this.repo.save(address);
      return res.status(201).json(saved);
    } catch (err) {
      return res.status(400).json({ error: err });
    }
  };

  list = async (_: Request, res: Response) => {
    const addresses = await this.repo.find({
      relations: ["hosts"],
    });
    return res.json(addresses);
  };

  find = async (req: Request, res: Response) => {
    const address = await this.repo.findOne({
      where: { id: Number(req.params.id) },
      relations: ["hosts"],
    });

    if (!address) return res.status(404).json({ error: "Not found" });

    return res.json(address);
  };

  update = async (req: Request, res: Response) => {
    const id = Number(req.params.id);

    await this.repo.update(id, req.body);

    const updated = await this.repo.findOne({
      where: { id },
      relations: ["hosts"],
    });

    return res.json(updated);
  };

  delete = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    await this.repo.delete(id);
    return res.json({ message: "Address removed" });
  };
}
