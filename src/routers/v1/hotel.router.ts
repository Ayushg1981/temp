import express from "express";
import { createHotelHandler, deleteHotelHnadler, getAllHotelsHandler, getHotelByIdHandler, updateHotelHandler } from "../../controllers/hotel.controller";
import { validateRequestBody } from "../../validators";
import { hotelSchema } from "../../validators/hotel.validator";


const hotelRouter=express.Router();

hotelRouter.post('/',validateRequestBody(hotelSchema),createHotelHandler);

hotelRouter.get('/:id',getHotelByIdHandler);

hotelRouter.get('/',getAllHotelsHandler);

hotelRouter.delete('/:id',deleteHotelHnadler);

hotelRouter.put('/:id',validateRequestBody(hotelSchema),updateHotelHandler);

export default hotelRouter;