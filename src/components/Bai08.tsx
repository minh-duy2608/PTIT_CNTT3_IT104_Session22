import React from "react";
import { Form, Input, Button, Row, Col, Select, Typography } from "antd";

const { Title } = Typography;
const { Option } = Select;

const RegisterForm: React.FC = () => {
  const onFinish = (values: any) => {
    console.log("Form data:", values);
  };

  return (
    <Row justify="center" style={{ marginTop: 50 }}>
      <Col span={20}> 
        <Title level={3} style={{ textAlign: "center", marginBottom: 30 }}>
          Đăng ký tài khoản
        </Title>

        <Form layout="vertical" onFinish={onFinish}>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item label="Email" name="email" rules={[{ required: true }]}>
                <Input placeholder="Nhập email" style={{ padding: "12px", fontSize: "15px" }} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Mật khẩu" name="password" rules={[{ required: true }]}>
                <Input type="password" placeholder="Nhập mật khẩu" style={{ padding: "12px", fontSize: "15px" }} />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item label="Họ và tên" name="fullname" rules={[{ required: true }]}>
            <Input placeholder="Ví dụ: Nguyễn Văn A" style={{ padding: "12px", fontSize: "15px" }} />
          </Form.Item>

          <Form.Item label="Địa chỉ" name="address" rules={[{ required: true }]}>
            <Input placeholder="Ví dụ: Thanh Xuân, Hà Nội" style={{ padding: "12px", fontSize: "15px" }} />
          </Form.Item>

          <Row gutter={16}>
            <Col span={8}>
              <Form.Item label="Thành phố" name="city" rules={[{ required: true }]}>
                <Select placeholder="Hà Nội" style={{ fontSize: "15px" }}>
                  <Option value="hanoi">Hà Nội</Option>
                  <Option value="hcm">TP. Hồ Chí Minh</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="Quận" name="district" rules={[{ required: true }]}>
                <Select placeholder="Thanh Xuân" style={{ fontSize: "15px" }}>
                  <Option value="tx">Thanh Xuân</Option>
                  <Option value="cg">Cầu Giấy</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="Mã bưu điện" name="zipcode" rules={[{ required: true }]}>
                <Input placeholder="100000" style={{ padding: "3px", fontSize: "15px" }} />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item>
            <Button type="primary" htmlType="submit" block style={{ padding: "12px", fontSize: "16px" }}>
              Submit
            </Button>
          </Form.Item>
        </Form>
      </Col>
    </Row>
  );
};

export default RegisterForm;
