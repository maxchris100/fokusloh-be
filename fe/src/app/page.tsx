'use client';

import { useEffect, useState } from "react";
import AppBar from "./components/Appbar";
import HomeApp from "./home/page";

export default function Home() {

  useEffect(() => {

  }, []);
  return (
    <>
      {/* <AppBar title="Fokusloh"></AppBar> */}
      <HomeApp></HomeApp>
    </>
  );
}
