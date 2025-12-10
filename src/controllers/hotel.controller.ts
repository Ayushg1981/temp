import { Request,Response,NextFunction } from "express";
import { createHotelServices, deleteHotelServices, getAllHotelsServices, getHotelByIdServices, updateHotelServices } from "../services/hotel.services";
import { StatusCodes } from "http-status-codes";

export async function createHotelHandler(req:Request,res:Response,next:NextFunction) {
    const hotelResponse=await createHotelServices(req.body);

    res.status(StatusCodes.CREATED).json({
        message: "Hotel created successfully",
        data: hotelResponse,
        success: true,
    })
}

export async function getHotelByIdHandler(req:Request,res:Response,next:NextFunction) {
    const hotelResponse=await getHotelByIdServices(Number(req.params.id));

    res.status(StatusCodes.OK).json({
        message: "Hotel found successfully",
        data: hotelResponse,
        success: true,
    })
}

export async function getAllHotelsHandler(req:Request,res:Response,next:NextFunction) {
    const hotels=await getAllHotelsServices();

    res.status(StatusCodes.OK).json({
        message: "All Hotels found",
        data: hotels,
        success: true,
    })
}

export async function deleteHotelHnadler(req:Request,res:Response,next:NextFunction) {
    const hotel=await deleteHotelServices(Number(req.params.id));

    res.status(StatusCodes.OK).json({
        message: "Hotel deleted successfully",
        data: hotel,
        success: true,
    })
}

export async function updateHotelHandler(req:Request,res:Response,next:NextFunction) {
    const hotel=await updateHotelServices(Number(req.params.id),req.body);

    res.status(StatusCodes.ACCEPTED).json({
        message: "Hotel updated successfully",
        data: hotel,
        success: true,
    })
}