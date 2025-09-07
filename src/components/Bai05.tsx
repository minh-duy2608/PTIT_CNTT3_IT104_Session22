import React from "react";
import { Alert } from "antd";
import { CloseSquareOutlined } from "@ant-design/icons";

const App: React.FC = () => (
  <>
    <Alert
      message="Thêm tài khoản thành công"
      type="success"
      closable
      closeIcon={<CloseSquareOutlined style={{ fontSize: 18, color: "green" }} />}
    />
    <br />
    <Alert
      message="Tên không được để trống"
      type="warning"
      closable
      closeIcon={<CloseSquareOutlined style={{ fontSize: 18, color: "orange" }} />}
    />
    <br />
    <Alert
      message="Thêm tài khoản thất bại"
      type="error"
      closable
      closeIcon={<CloseSquareOutlined style={{ fontSize: 18, color: "red" }} />}
    />
  </>
);

export default App;
