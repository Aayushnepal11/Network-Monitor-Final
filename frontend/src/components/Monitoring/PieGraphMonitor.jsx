import React, { useState } from 'react';
import { Button, Card, Flex, Typography, notification } from 'antd';
import { Pie } from '@ant-design/charts';
import axios from 'axios';

const PieGraphMonitor = () => {
  const { Title } = Typography;
  const [action, setAction] = useState('');
  const [data, setData] = useState([]);

  const handleAction = (actionType) => {
    setAction(actionType);

    notification.info({
      message: 'Action Triggered',
      description: `Action: ${actionType}`,
    });

    setData([...data, { action: actionType, count: 1 }]);
  };

  const fetchData = async () => {
    try {
      const response = await axios.get('http://127.0.0.1:8000/api/monitor/monitor-service/'); 
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const chartConfig = {
    data,
    angleField: 'count',
    colorField: 'action',
    height: 300,
    autoFit: true,
    label: {
      type: 'inner',
      content: '{percentage}',
    },
  };

  return (
    <Flex justify="space-around">
      <Card style={{ width: '100%' }}>
        <Button type="primary" onClick={() => handleAction('increase_monitoring')}>
          Increase Monitoring
        </Button>
        <Button type="danger" onClick={() => handleAction('send_alert')}>
          Send Alert
        </Button>
        <Button type="primary" onClick={fetchData}>
          Fetch Data
        </Button>
        <p>Last Action: {action}</p>
        <Pie {...chartConfig} />
      </Card>
    </Flex>
  );
};

export default PieGraphMonitor;
