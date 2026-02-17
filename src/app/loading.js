import { Spin } from "antd";

export default function Loading() {
  return (
    <div style={styles.wrapper} aria-busy="true" aria-live="polite">
      <Spin size="large" />
      <p style={styles.text}>Loading …</p>
    </div>
  );
}

const styles = {
  wrapper: {
    minHeight: "70vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: "14px",
    background: "#ffffff",
  },
  text: {
    fontFamily: "Catamaran, sans-serif",
    fontSize: "15px",
    color: "#6b7280",
  },
};
