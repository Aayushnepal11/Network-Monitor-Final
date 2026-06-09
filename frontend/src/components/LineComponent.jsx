import { Line } from '@ant-design/plots';

const LatencyLine = () => {
  const data = [
    {
      traffic: 'low',
      rate: 5,
    },
    {
        traffic: 'medium',
        rate: 7,
    },
    {
        traffic: 'high',
        rate: 9.5
    },
    {
        traffic: 'very low',
        rate: 2
    }
  ];
  const config = {
    data,
    xField: 'traffic',
    yField: 'rate',
    stepType: 'vh',
  };
  return <Line {...config} />;
};

export default LatencyLine;