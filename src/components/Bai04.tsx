import React from "react";
import { Dropdown } from "antd";
import { DownOutlined } from "@ant-design/icons";
import type { MenuProps } from "antd";

const items: MenuProps["items"] = [
  { key: "1", label: "Cài đặt" },
  { key: "2", label: "Đổi mật khẩu" },
  { key: "3", label: "Đăng xuất" },
];

export default function Main() {
  return (
    <div style={{  background: "black" }}>
      <Dropdown menu={{ items }} placement="bottomLeft">
        <a
          onClick={(e) => e.preventDefault()}
          style={{
            color: "white",
            border: "1px solid white",
            padding: "6px 12px",
            borderRadius: 6,
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            background: "black",
          }}
        >
          Nguyễn Văn Nam
          <DownOutlined />
        </a>
      </Dropdown>
    </div>
  );
}
