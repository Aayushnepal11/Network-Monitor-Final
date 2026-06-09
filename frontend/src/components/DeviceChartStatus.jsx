import React from 'react';
import { Progress } from 'antd';

const DeviceChartStatus = (props) => {
  const totalDevices = props.deviceCount;

  const activePercentage = (props.active / totalDevices) * 100;
  const inactivePercentage = (props.inActive / totalDevices) * 100;
  return (
    <div>
      <h3>Device Status</h3>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <div>
          <p>Active Devices</p>
          <Progress type="circle" percent={activePercentage} size={80} />
        </div>
        <div>
          <p>Inactive Devices</p>
          <Progress type="circle" percent={inactivePercentage} size={80} status="exception" />
        </div>
      </div>
    </div>
  );
};

export default DeviceChartStatus;
