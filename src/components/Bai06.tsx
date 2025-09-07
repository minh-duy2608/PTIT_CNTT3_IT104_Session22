import React from "react";
import { Spin } from "antd";

const App: React.FC = () => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "20px",
        alignItems: "center",
        marginTop: "50px",
      }}
    >
      <Spin
        size="large"
        indicator={
          <div
            style={{
              border: "4px solid transparent",
              borderTop: "4px solid #1677ff", 
              borderRadius: "50%",
              width: 40,
              height: 40,
              animation: "spin 1s linear infinite",
            }}
          />
        }
      />

      <Spin
        size="large"
        indicator={
          <div
            style={{
              border: "4px solid transparent",
              borderTop: "4px solid #999", 
              borderRadius: "50%",
              width: 40,
              height: 40,
              animation: "spin 1s linear infinite",
            }}
          />
        }
      />

      <Spin
        size="large"
        indicator={
          <div
            style={{
              border: "4px solid transparent",
              borderTop: "4px solid #3f8600", 
              borderRadius: "50%",
              width: 40,
              height: 40,
              animation: "spin 1s linear infinite",
            }}
          />
        }
      />
      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
};

export default App;
