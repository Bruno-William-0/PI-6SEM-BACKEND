import { Request, Response } from "express";
import dataBase from "../../database/ormconfig";
import { Addresses } from "../../models/Addresses";
import { Hosts } from "../../models/Hosts"

export class HostController {
  private repo = dataBase.getRepository(Hosts);
  private addressRepo = dataBase.getRepository(Addresses);

  create = async (req: Request, res: Response) => {
    try {
      const { addressId, ...hostData } = req.body;

      const address = await this.addressRepo.findOneBy({ id: addressId });
      if (!address) return res.status(400).json({ error: "Address not found" });

      const host = this.repo.create({ ...hostData, address });
      const saved = await this.repo.save(host);

      return res.status(201).json(saved);
    } catch (err) {
      return res.status(400).json({ error: err });
    }
  };

  list = async (_: Request, res: Response) => {
    const hosts = await this.repo.find({ relations: ["address"] });
    return res.json(hosts);
  };

  find = async (req: Request, res: Response) => {
    const host = await this.repo.findOne({
      where: { id: Number(req.params.id) },
      relations: ["address"],
    });

    if (!host) return res.status(404).json({ error: "Not found" });

    return res.json(host);
  };

 findByPatrimonio = async (req: Request, res: Response) => {
  const patrimonio = req.params.patrimonio as string;

  if (!patrimonio)
    return res.status(400).json({ error: "Patrimônio obrigatório" });

  const host = await this.repo.findOne({
    where: { patrimonio },
    relations: ["address"],
  });

  if (!host) return res.status(404).json({ error: "Not found" });

  return res.json(host);
};





  update = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const { addressId, ...hostData } = req.body;

    const host = await this.repo.findOneBy({ id });
    if (!host) return res.status(404).json({ error: "Not found" });

    if (addressId) {
      const address = await this.addressRepo.findOneBy({ id: addressId });
      if (!address) return res.status(400).json({ error: "Address not found" });
      host.address = address;
    }

    Object.assign(host, hostData);

    const updated = await this.repo.save(host);

    return res.json(updated);
  };

  delete = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    await this.repo.delete(id);
    return res.json({ message: "Host removed" });
  };
}
