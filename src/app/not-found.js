import { Result, Button } from "antd";
import Link from "next/link";

export default function NotFound() {
  return (
    <div style={styles.wrapper}>
      <Result
        status="404"
        title="404"
        subTitle="Sorry, the page you visited does not exist."
        extra={
          <Link href="/">
            <Button  style={{backgroundColor: "#aa56b8", color: 'white'}} size="large">
              Back Home
            </Button>
          </Link>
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
  },
};
