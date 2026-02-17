"use client";

import { Result, Button } from "antd";

export default function Error({ error, reset }) {
  return (
    <div style={styles.wrapper} role="alert">
      <Result
        status="error"
        title="Something went wrong"
        subTitle="An unexpected error occurred. Please try again."
        extra={
          <Button style={{backgroundColor: "#aa56b8", color: 'white'}} onClick={() => reset()}>
            Try Again
          </Button>
        }
      />
    </div>
  );
}

const styles = {
  wrapper: {
    minHeight: "80vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#ffffff",
    padding: "20px",
  },
};
