import React from "react";
import { StatusBar } from "expo-status-bar";
import PrayerList from "./components/PrayerList";
import "../global.css";

export default function HomeScreen() {
  return (
    <>
      <StatusBar style="light" backgroundColor="#0ABAB5" />
      <PrayerList />
    </>
  );
}