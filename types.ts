//สร้าง type ขั้นมาใหมทั้งน้ให้สอดคล้องกับข้อมูลที่เราจะใช้ในโปรเจคนี้
export type CoffeeShop = {
  id: string;
  name: string;
  district: string;
  description: string;
  image_url: string;
  phone: string;
  latitude: number;
  longitude: number;
};
