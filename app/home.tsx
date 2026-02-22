import { supabase } from "@/services/supabase";
import { CoffeeShop } from "@/types";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
export default function Home() {
  //สร้าง state เพื่อเก็บข้อมูลที่ดึงมาจาก Supabase
  const [coffeeShops, setCoffeeShops] = useState<CoffeeShop[]>([]);
  //ดึงข้อมูลจาก Supabase  ตอนหน้าจอเปิดขึ้นมา
  useEffect(() => {
    //ฟังก์ชันสำหรับดึงข้อมูลจาก Supabase
    const fetchCoffeeShops = async () => {
      const { data, error } = await supabase
        .from("coffee_shops")
        .select("*")
        .order("name", { ascending: true });

      if (error) {
        Alert.alert(
          "คำเตือน",
          "พบปัญหาในการดึงข้อมูลจากฐานข้อมูล กรุณาตรวจสอบ Internet และลองใหม่อีกครั้ง",
        );
      } else {
        setCoffeeShops(data);
      }
    };
    //เรียกใช้ฟังก์ชันเพื่อดึงข้อมูล Supabase ให้ทำงาน
    fetchCoffeeShops();
  }, []);

  //ฟังก์ชันสำหรับสร้างรูปร่างหน้าตาของแต่ละรายกายการใน FlatList
  const showRenderItem = ({ item }: { item: CoffeeShop }) => (
    <TouchableOpacity
      style={styles.itemShow}
      onPress={() =>
        router.push({
          pathname: "/detail",
          params: {
            id: item.id,
            name: item.name,
            district: item.district,
            description: item.description,
            image_url: item.image_url,
            phone: item.phone,
            latitube: item.latitude,
            longitude: item.longitude,
          },
        })
      }
    >
      <Image
        source={{ uri: item.image_url }}
        style={{ width: 100, height: 100, borderRadius: 5, marginRight: 5 }}
      />
      <View style={{ padding: 15, justifyContent: "center" }}>
        <Text style={{ fontFamily: "kanitSemiBold" }}>{item.name}</Text>
        <Text>{item.district}</Text>
      </View>
    </TouchableOpacity>
  );
  return (
    <View>
      <FlatList
        contentContainerStyle={{ padding: 15 }}
        showsVerticalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        data={coffeeShops}
        renderItem={showRenderItem}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  itemShow: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 8,
    marginBottom: 15,
    borderWidth: 1,
    shadowColor: "#000",
  },
});
