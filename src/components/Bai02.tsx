import React from "react";
import { Input } from "antd";
import "antd/dist/reset.css"; 

export default function Bai02() {
  return (
    <div style={{ width: 400, margin: "50px auto", display: "flex", flexDirection: "column", gap: "10px" }}>
      <Input size="large" placeholder="Input cỡ lớn" />
      <Input size="middle" placeholder="Input cỡ trung bình" />
      <Input size="small" placeholder="Input cỡ bé" />
    </div>
  );
}