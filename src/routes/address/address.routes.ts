import { Router } from "express";
import { AddressController } from "../../controllers/address/address.controller";

const router = Router();
const controller = new AddressController();

router.post("/save", controller.create);
router.get("/list", controller.list);
router.get("/:id", controller.find);
router.put("/update/:id", controller.update);
router.delete("/delete/:id", controller.delete);

export default router;
