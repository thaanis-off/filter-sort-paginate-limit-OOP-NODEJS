import express from "express";
import {  getAllWithFilter } from "../controller/wesiteFilterController";

const router = express.Router();

// router.get('/filter', cacheData(3600), filter);
router.get('/getVehicleByFilter', getAllWithFilter);

export default router;