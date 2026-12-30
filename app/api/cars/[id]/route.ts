import { NextResponse } from 'next/server';
import { api } from '../../api';
import { AxiosError } from 'axios';
import { getMockCarById, isApiUnavailable } from '../../fallback';

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;

    try {
        const response = await api.get(`/cars/${id}`);
        return NextResponse.json(response.data);
    } catch (error) {
        if (isApiUnavailable(error)) {
            const car = getMockCarById(id);

            if (car) {
                console.warn('External API is unavailable, /api/cars/[id] returns mock data');
                return NextResponse.json(car);
            }
        }

        return NextResponse.json(
            { error: 'Failed to fetch car id' },
            { status: (error as AxiosError).status }
        );
    }
}
