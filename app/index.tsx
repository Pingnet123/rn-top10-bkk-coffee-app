import { router } from "expo-router";
import React, { useEffect } from "react";
import { ActivityIndicator, Image, StyleSheet, Text, View } from "react-native";

const coffeeshopsImg = require("@/assets/images/coffeeshop.png");

export default function Index() {
  //โค้ดหน่วงหน้าจอ 3 วินาทีให้เปิดไปหน้า /home
  useEffect(() => {
    setTimeout(() => {
      router.replace("/home");
    }, 3000);
  }, []);
  return (
    <View style={styles.container}>
      <Image source={coffeeshopsImg} style={styles.showImg} />
      <Text style={styles.showAppName}>Top 10 Bangkok Coffee Shops</Text>
      <Text style={styles.showAppDetail}>ที่สุดของกาแฟในกรุงเทพ</Text>
      <ActivityIndicator size="large" color="#57473d" />
    </View>
  );
}

const styles = StyleSheet.create({
  showAppDetail: {
    fontFamily: "kanitRegular",
    fontSize: 16,
    color: "#999999",
    marginTop: 10,
    marginBottom: 20,
  },
  showAppName: {
    fontFamily: "kanitBold",
    fontSize: 26,
    color: "#57473d",
    marginTop: 20,
  },
  showImg: {
    width: 150,
    height: 150,
  },
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
