import { NextResponse } from 'next/server';
import { api } from '../api';
import { AxiosError } from 'axios';
import { getMockBrands, isApiUnavailable } from '../fallback';


export async function GET() {
    try {
        const response = await api.get('/brands');

        return NextResponse.json(response.data);
    } catch (error) {
        if (isApiUnavailable(error)) {
            console.warn('External API is unavailable, /api/brands returns mock data');
            return NextResponse.json(getMockBrands());
        }

        console.error('Error in /api/brands:', error);

        return NextResponse.json(
            { error: 'Failed to fetch brands' },
            { status: (error as AxiosError).status }
        );
    }
}
