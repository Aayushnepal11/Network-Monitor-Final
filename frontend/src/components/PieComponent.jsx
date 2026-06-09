import { Pie } from '@ant-design/plots';

const PieComponent = () => {
  const data = [
    {
      type: 'Cisco',
      value: 70,
    },
    {
      type: 'Juniper',
      value: 25,
    },
    {
      type: 'Arista',
      value: 5,
    },
  ];
  const config = {
    appendPadding: 10,
    data,
    angleField: 'value',
    colorField: 'type',
    radius: 0.9,
    label: {
      offset: '-30%',
      content: ({ percent }) => `${(percent * 100).toFixed(0)}%`,
      style: {
        fontSize: 14,
        textAlign: 'center',
      },
    },
    interactions: [
      {
        type: 'element-active',
      },
    ],
  };
  return <Pie {...config} />;
};

export default PieComponent;