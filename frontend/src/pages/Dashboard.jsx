import { Layout, Card, Typography, Row, Col, Statistic, Button, Flex } from 'antd';
import DeviceChart from '../components/DeviceChart';
import { useEffect, useState } from 'react';
import axios from 'axios';
import DeviceChartStatus from '../components/DeviceChartStatus';
import GetAllDevices from '../components/Devices/GetAllDevices';
import { useNavigate } from 'react-router-dom';
import MenuBar from '../components/login/MenuBar';



const Dashboard = () => {
  const navigate = useNavigate();
  const { Content } = Layout;
  const { Title, Text } = Typography;
  const [fullName, setFullName] = useState('');
  const [deviceCount, setDeviceCount] = useState('');
  const [active, setActive] = useState('');
  const [inActive, setInActive] = useState('');

  let userToken = localStorage.getItem('apiToken')
  useEffect(() => {
    if (!userToken) {
      navigate("/login")
    }
  }, [])
  // console.log(userToken);
  const headers = {
    'Authorization': `Bearer ${userToken}`,
    'Content-Type': 'application/json',
  };
  const users = () => {
    axios.get('http://127.0.0.1:8000/api/users/profile/', {
      headers: headers,
    })
      .then((res) => {
        const firstName = res.data['firstName']
        const lastName = res.data['lastName']
        setFullName(`${firstName} ${lastName}`)

      })
      .catch((error) => {
        console.error(error);
      });
  };


  users();

  const devices = () => {
    axios.get('http://127.0.0.1:8000/api/devices/all-routers/', {
      headers: headers
    }).then((res) => {
      setDeviceCount(res.data.length)
      const isActive = res.data.filter(item => item.is_active == true)
      const activeDevice = isActive.length;
      setActive(activeDevice)
      const inActive = res.data.filter(item => item.is_active == false);
      const inActiveDevice = inActive.length
      setInActive(inActiveDevice)
    })
      .catch((error) => {
        console.error(error)
      })
  }

  devices();


  return (
    <>
    <Flex>
    <MenuBar />
      <Layout style={{flex: 1}}>
        <Content style={{ padding: '24px', minHeight: 280 }}>
          <Row gutter={[16, 16]}>
            <Col span={24}>
              <Card>
                <Title level={3}>Welcome, {fullName}!</Title>
                <Title>Your Dashboard Overview</Title>
              </Card>
            </Col>
          </Row>

          <Row gutter={[16, 16]}>
            <Col span={8}>
              <Card style={{ margin: '10px' }}>
                <Statistic title="Device Count" value={deviceCount} />
                <DeviceChart active={active} inactive={inActive} />
              </Card>
            </Col>
            <Col span={10}>
              <Card style={{ margin: '10px' }}>
                <DeviceChartStatus active={active} inActive={inActive} deviceCount={deviceCount} />
              </Card>
              <Card style={{ margin: '10px' }}>
                <GetAllDevices />
              </Card>
            </Col>
          </Row>
        </Content>
      </Layout>
      </Flex>
    </>

  );
}

export default Dashboard;


