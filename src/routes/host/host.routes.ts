import { Router } from "express";
import { HostController } from "../../controllers/host/host.controller";

const router = Router();
const controller = new HostController();

router.post("/save", controller.create);
router.get("/list", controller.list);
router.get("/list/:id", controller.find);
router.get("/patrimonio/:patrimonio", controller.findByPatrimonio);
router.put("/update/:id", controller.update);
router.delete("/delete/:id", controller.delete);

export default router;
