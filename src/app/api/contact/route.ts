import { NextResponse } from "next/server";
import { ContactController } from "@/src/controllers/contact.controller";

// API Route này tương đương với app.post('/api/contact', ...) trong Express
export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Đẩy dữ liệu sang Controller xử lý
    const result = await ContactController.submitForm(body);
    
    return NextResponse.json(result, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}