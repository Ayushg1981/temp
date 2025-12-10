import logger from "../config/logger.config";
import Hotel from "../db/models/hotel";
import { createHotelDTO } from "../dto/hotel.dto";

export async function createHotel(hotelData: createHotelDTO){
    const hotel=await Hotel.create({
        name: hotelData.name,
        address: hotelData.address,
        location: hotelData.location,
        rating: hotelData.rating,
        ratingCount: hotelData.ratingCount,
    })

    logger.info(`Hotel created: ${hotel.id}`);

    return hotel;
}

export async function getHotelById(id:number) {
    const hotel=await Hotel.findByPk(id);

    if(!hotel){
        logger.error(`Hotel not found: ${id}`);
        throw new Error(`Hotel with ${id} not found`);
    }

    logger.info(`Hotel found : ${hotel.id}`);
    return hotel;
}

export async function getAllHotels() {
    const hotels=await Hotel.findAll({
        where: {
            deletedAt:null,
        }
    });

    if(!hotels){
        logger.error(`No Hotels found`);
        throw new Error(`No Hotels found`);
    }

    logger.info(`Hotels found: ${hotels.length}`);
    return hotels;
}

export async function SoftDeleteHotel(id:number) {
    const hotel=await Hotel.findByPk(id);

    if(!hotel){
        logger.error(`Hotel not found: ${id}`);
        throw new Error(`Hotel with ${id} not found`);
    }

    hotel.deletedAt=new Date();
    await hotel.save();
    logger.info(`hotel soft Deleted: ${hotel.id}`);
    return hotel;
}

export async function UpdateHotel(id:number,hotelData:createHotelDTO) {
    const hotel=await Hotel.findByPk(id);

    if(!hotel){
        logger.error(`Hotel not found: ${id}`);
        throw new Error(`Hotel with ${id} not found`);
    }

    hotel.updatedAt=new Date();
    hotel.name=hotelData.name;
    hotel.address=hotelData.address;
    hotel.location=hotelData.location;
    hotel.rating=hotelData.rating;
    hotel.ratingCount=hotelData.ratingCount;
    await hotel.save();
    logger.info(`hotel ${id} successfully updated`);
    return hotel;
}