import React from "react";
import { Card, Button } from "antd";
import "antd/dist/reset.css";

const { Meta } = Card;

const products = [
  {
    id: 1,
    name: "MacBook Air 2018",
    description: "The reason I am selling the machine is because it is too much power for what I need",
    price: "30.000.000 đ",
    image: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/macbook-air-gold-select-201810?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1664472289059",
  },
  {
    id: 2,
    name: "MacBook Pro 2019",
    description: "The reason I am selling the machine is because it is too much power for what I need",
    price: "30.000.000 đ",
    image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTvBgeFxPKbJSyD7Qgy4d5LDfPk9v561tWzyhFebjKdXkNBxORvrC_YZcLW8BwnndzgpfvD3iNnrzu0ZJhiHeoWwzlqOJCQzuuGz8U9r45wcwK876t2LgWAhZOyPnpqyCxv0itBQgv3vDM&usqp=CAcQƯ",
  },
];

export default function Main() {
  return (
    <div style={{ display: "flex", gap: 20, justifyContent: "center", marginTop: 50 }}>
      {products.map((item) => (
        <Card
          key={item.id}
          hoverable
          style={{ width: 300 }}
          cover={<img alt={item.name} src={item.image} />}
          actions={[
            <Button type="primary">Xem chi tiết</Button>,
            <span style={{ fontWeight: "bold" }}>{item.price}</span>,
          ]}
        >
          <Meta title={item.name} description={item.description} />
        </Card>
      ))}
    </div>
  );
}
