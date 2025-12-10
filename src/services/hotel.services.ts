import { createHotelDTO } from "../dto/hotel.dto";
import { createHotel,getAllHotels,getHotelById, SoftDeleteHotel, UpdateHotel } from "../repositories/hotel.repository";

export async function createHotelServices(hotelData:createHotelDTO) {
    const hotel=await createHotel(hotelData);
    return hotel;
}

export async function getHotelByIdServices(id:number) {
    const hotel=await getHotelById(id);
    return hotel;
}

export async function getAllHotelsServices() {
    const hotels=await getAllHotels();
    return hotels;
}

export async function deleteHotelServices(id:number) {
    const hotel=await SoftDeleteHotel(id);
    return hotel;
}

export async function updateHotelServices(id:number,hotelData:createHotelDTO) {
    const hotel=await UpdateHotel(id,hotelData);
    return hotel;
}