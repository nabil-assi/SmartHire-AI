// lib/api.ts

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export const apiClient = async (endpoint: string, options: RequestInit = {}) => {
  const url = `${BASE_URL}${endpoint}`;
  
  // دمج الإعدادات الافتراضية مع الخيارات المرسلة
  const defaultOptions = {
    ...options,
    // ملاحظة: لا نضع Content-Type هنا لأن المتصفح يضعها تلقائياً مع الـ FormData
  };

  const response = await fetch(url, defaultOptions);

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || "حدث خطأ في الاتصال بالسيرفر");
  }

  return response.json();
};