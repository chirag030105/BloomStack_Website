import { NextRequest } from 'next/server';
import { handleEnquiryPost, handleUnsupportedMethod } from '@/lib/enquiry-handler';

export async function POST(request: NextRequest) {
  return handleEnquiryPost(request, 'contact');
}

export function GET() {
  return handleUnsupportedMethod();
}
