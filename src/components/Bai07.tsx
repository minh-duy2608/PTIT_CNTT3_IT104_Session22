import React from "react";
import { Button, notification } from "antd";
import { CloseOutlined } from "@ant-design/icons";

const App: React.FC = () => {
  const [api, contextHolder] = notification.useNotification();

  const openNotification = () => {
    api.open({
      message: "Cảnh báo",
      description: "Lỗi kết nối máy chủ.",
      placement: "topRight",
      duration: 0,
      closeIcon: <CloseOutlined style={{ color: "red" }} />,
    });
  };

  return (
    <div style={{ padding: 50 }}>
      {contextHolder}
      <Button type="primary" onClick={openNotification}>
        Hiện Toast
      </Button>
    </div>
  );
};

export default App;
