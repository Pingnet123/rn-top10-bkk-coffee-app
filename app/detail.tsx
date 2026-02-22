import * as Linking from "expo-linking";
import { useLocalSearchParams } from "expo-router";
import React from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Mapview, { Marker } from "react-native-maps";
export default function Detail() {
  //เอาข้อมูลที่ส่งมาซุึ่งอยูาใน useLocalSearchParams มาเก็บไว้ในตัวแปร params เพื่อเอาไปใช้งานต่อ
  const params = useLocalSearchParams();
  //ฟังก์ชันเรียก app โทรศัพท์เพื่อโทร
  const handleOpenPhoneApp = () => {
    const phoneNo = params.phone as string;
    const phoneUrl = `tel:${phoneNo}`;
    //เรียก App โทรศัพท์
    Linking.openURL(phoneUrl);
  };
  //ฟังก์ชันเรียก App Map เพื่อเปิดแผนที่
  const handleOpenMapApp = () => {
    //สร้างตัวแปรเพื่อเปิด Google Maps
    const googleMap = `https://maps.google.com/?q=${params.latitude},${params.longitude}`;

    //สร้างตัวแปรเพื่อเปิด Apple Maps
    const appleMap = `http://maps.apple.com/?q=${params.name}?&ll=${params.latitude},${params.longitude}`;

    //ตรวจสอบการเปิดแอป Google Maps หรือ Apple Maps โดยยึด Google Maps เป็นหลัก
    Linking.canOpenURL(googleMap).then((supported) => {
      if (supported) {
        Linking.openURL(googleMap);
      } else {
        Linking.openURL(appleMap);
      }
    });
  };
  return (
    <ScrollView style={{ flex: 1 }}>
      <Image
        source={{ uri: params.image_url as string }}
        style={{ width: "100%", height: 200 }}
      />
      <Text style={styles.shopName}>{params.name}</Text>
      <Text style={styles.shopDistrict}>{params.district}</Text>
      <Text style={styles.shopDescription}>{params.description}</Text>
      <TouchableOpacity style={styles.shopPhone} onPress={handleOpenPhoneApp}>
        <Text style={styles.shopPhoneText}>โทร.{params.phone}</Text>
      </TouchableOpacity>
      <Text style={styles.shopMapText}>แผนที่ร้าน</Text>
      <View
        style={{
          paddingTop: 15,
          paddingBottom: 30,
          paddingLeft: 25,
          paddingRight: 25,
        }}
      >
        <Mapview
          style={styles.showMapView}
          initialRegion={{
            latitude: Number(params.latitube),
            longitude: Number(params.longitude),
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          }}
        >
          <Marker
            coordinate={{
              latitude: parseFloat(params.latitube as string),
              longitude: parseFloat(params.longitude as string),
            }}
            title={params.name as string}
            description={params.district as string}
            onPress={handleOpenMapApp}
          />
        </Mapview>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  showMapView: {
    width: "100%",
    height: 300,
    borderRadius: 5,
  },
  shopMapText: {
    fontFamily: "kanitSemiBold",
    fontSize: 16,
    marginLeft: 25,
    marginTop: 10,
  },
  shopPhoneText: {
    fontFamily: "kanitRegular",
    fontSize: 16,
    color: "#ffffff",
  },
  shopPhone: {
    backgroundColor: "#16cc05",
    borderColor: "#7cf072",
    padding: 15,
    borderRadius: 5,
    margin: 15,
    marginLeft: 25,
    marginRight: 25,
    alignItems: "center",
    borderWidth: 1,
  },
  shopName: {
    fontFamily: "kanitBold",
    fontSize: 20,
    marginLeft: 25,
    marginRight: 25,
    marginTop: 5,
  },
  shopDistrict: {
    fontFamily: "kanitRegular",
    fontSize: 16,
    marginLeft: 25,
    marginRight: 25,
    marginTop: 5,
  },
  shopDescription: {
    fontFamily: "kanitRegular",
    fontSize: 14,
    marginLeft: 25,
    marginRight: 25,
    marginTop: 15,
  },
});
