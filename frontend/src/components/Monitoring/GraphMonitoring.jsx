import React, { useState } from 'react';
import { Button, Card, Flex, Typography, notification } from 'antd';
import { Line } from '@ant-design/charts';
import PieGraphMonitor from './PieGraphMonitor';
import MenuBar from '../login/MenuBar';

const GraphMonitoring = () => {
  const { Title } = Typography;
  const [action, setAction] = useState('');
  const [data, setData] = useState([]);

  const handleAction = (actionType) => {
    setAction(actionType);

    notification.info({
      message: 'Action Triggered',
      description: `Action: ${actionType}`,
    });

    setData([...data, { action: actionType, timestamp: new Date().toISOString() }]);
  };

  const chartConfig = {
    data,
    xField: 'timestamp',
    yField: 'action',
    height: 300,
    point: {
      size: 5,
      shape: 'diamond',
    },
  };

  return (
    <>
      <Flex justify='space-around'>
        <MenuBar />
        <Card style={{ width: '100%' }}>
          <Title>Implementation of Q-Learn Algorithm For Dns</Title>
          <Button type="primary" onClick={() => handleAction('increase_monitoring')}>
            Increase Monitoring
          </Button>
          <Button type="danger" onClick={() => handleAction('send_alert')}>
            Send Alert
          </Button>
          <p>Last Action: {action}</p>
          <Line {...chartConfig} />
        </Card>
      </Flex>
      <PieGraphMonitor />
    </>

  );
};

export default GraphMonitoring;
