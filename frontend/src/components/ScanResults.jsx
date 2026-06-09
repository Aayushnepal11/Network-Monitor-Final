import { Result } from "antd";
import React from "react";

const ScanResults = ({ ip_address, open_ports, closed_ports, time }) => (
  <Result
    status="success"
    title="Scan completed successfully!"
    subTitle={`IP Address: ${ip_address} | Time taken: ${time} ms`}
    extra={[
      <p key="open-ports">Open Ports: {open_ports.join(", ")}</p>,
      <p key="closed-ports">Closed Ports: {closed_ports.join(", ")}</p>,
    ]}
  />
);

export default ScanResults;
