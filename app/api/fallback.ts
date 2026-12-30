import { isAxiosError } from "axios";
import { mockCars } from "./mockCars";

// The external API is unavailable: no response at all, or a 5xx status.
export const isApiUnavailable = (error: unknown) =>
    isAxiosError(error) && (!error.response || error.response.status >= 500);

export const getMockBrands = () =>
    [...new Set(mockCars.map((car) => car.brand))].sort();

export const getMockCarById = (id: string) =>
    mockCars.find((car) => car.id === id);

export const getMockCatalog = (params: Record<string, string>) => {
    const page = Math.max(1, Number(params.page) || 1);
    const limit = Math.max(1, Number(params.limit) || 12);
    const { brand, rentalPrice, minMileage, maxMileage } = params;

    const filtered = mockCars.filter(
        (car) =>
            (!brand || car.brand.toLowerCase() === brand.toLowerCase()) &&
            (!rentalPrice || Number(car.rentalPrice) <= Number(rentalPrice)) &&
            (!minMileage || car.mileage >= Number(minMileage)) &&
            (!maxMileage || car.mileage <= Number(maxMileage))
    );

    return {
        cars: filtered.slice((page - 1) * limit, page * limit),
        totalCars: filtered.length,
        page,
        totalPages: Math.ceil(filtered.length / limit),
    };
};
