export const ContactService = {
  async processContact(data: any) {
    // MÔ PHỎNG: Xử lý tốn thời gian (như insert vào DB hoặc gửi mail qua Resend)
    await new Promise((resolve) => setTimeout(resolve, 1000));

    console.log("🚀 [BACKEND LOG] Đã nhận dữ liệu từ Form:", data);

    /* --- GỢI Ý MỞ RỘNG VỀ SAU ---
    1. LƯU VÀO DATABASE (PRISMA):
       const newLead = await prisma.contact.create({ data: { name: data.name, email: data.email ... } })
       
    2. GỬI EMAIL THÔNG BÁO (NODEMAILER/RESEND):
       await resend.emails.send({
         from: 'onboarding@resend.dev',
         to: 'email_cua_ban@gmail.com',
         subject: 'Khách hàng mới từ Landing Page',
         html: `<p>Tên: ${data.name}</p> ...`
       });
    --------------------------------*/

    return { id: Math.floor(Math.random() * 1000), ...data };
  }
};