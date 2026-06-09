import { useState } from "react";
import { Button, Form, Input, Space, message, Spin } from "antd";
import { Content } from "antd/es/layout/layout";
import axios from "axios";
import ScanResults from "../components/ScanResults";

const LoadingScreen = () => (
  <div style={{ textAlign: "center", marginTop: "20%" }}>
    <Spin size="large" />
  </div>
);

const Scanner = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [scanResults, setScanResults] = useState(null);

  const onFinish = async () => {
    try {
      setLoading(true);

      const response = await axios.post("http://127.0.0.1:8000/api/scanner/", {
        ip: form.getFieldValue("ip"),
      });

      setScanResults(response.data.report);
      message.success('Scan completed successfully!');
    } catch (error) {
      message.error('Scan failed!');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Content>
        <Form
          form={form}
          className="scanner-form"
          layout="vertical"
          onFinish={onFinish}
          autoComplete="off"
        >
          <Form.Item
            name="ip"
            label="IP Address"
            rules={[
              {
                required: true,
              },
              {
                type: 'ip',
                warningOnly: true,
              },
              {
                type: 'string',
                min: 7,
              },
            ]}
          >
            <Input placeholder="Enter an IPv4 Address" />
          </Form.Item>
          <Form.Item>
            <Space>
              <Button type="primary" htmlType="submit" disabled={loading}>
                Submit
              </Button>
              {loading && <LoadingScreen />}
            </Space>
          </Form.Item>
        </Form>
        {scanResults && <ScanResults {...scanResults} ip_address={form.getFieldValue("ip")} />}
      </Content>
    </>
  );
};

export default Scanner;
