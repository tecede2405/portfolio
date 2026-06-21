import { ContactService } from "@/src/services/contact.service";

export const ContactController = {
  async submitForm(data: any) {
    // 1. Validate dữ liệu đầu vào (Sau này bạn có thể tích hợp thư viện Zod ở đây)
    if (!data.name || !data.email || !data.message) {
      throw new Error("Vui lòng điền đầy đủ các trường bắt buộc.");
    }

    // 2. Chuyển xuống tầng Service để xử lý Database hoặc Gửi Email
    const response = await ContactService.processContact(data);
    
    return {
      success: true,
      message: "Form đã được xử lý",
      data: response
    };
  }
};