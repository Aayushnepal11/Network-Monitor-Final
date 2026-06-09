import { Button, Card, Flex, Modal, message, Spin, Space, Input } from "antd";
import Meta from "antd/es/card/Meta";
import { Content } from "antd/es/layout/layout";
import axios from "axios";
import { useState } from "react";
import { EyeInvisibleOutlined, EyeTwoTone } from '@ant-design/icons';

const LoadingScreen = () => (
    <div style={{ textAlign: "center", marginTop: "20%" }}>
        <Spin size="large" />
    </div>
);

const Services = () => {
    const [loading, setLoading] = useState(false);

    const [pingData, setPingData] = useState(null);
    const [traceroute, setTraceroute] = useState([]);
    const [get_password, set_password] = useState(null);

    const [pingModal, setPingModal] = useState(false)
    const [tracerouteModal, setTracerouteModal] = useState(false)
    const [passwordModal, setPasswordModal] = useState(false)

    const handleOk = () => {
        setPingModal(false);
        setTracerouteModal(false);
        setPasswordModal(false);
    }
    const handleCancel = () => {
        setPingModal(false);
        setTracerouteModal(false);
        setPasswordModal(false);
    }

    const genPasswd = async () => {
        const response = await axios.get('http://127.0.0.1:8000/api/password_generator/')
        // console.log(response.data.data)
        let data = response.data.data.replace(/password["{}:]/g, '')
        set_password(data)
        setPasswordModal(true)
    }

    const traceBtn = async () => {
        try {
            setLoading(true)
            const response = await axios.get('http://127.0.0.1:8000/api/traceroute/')
            setTraceroute(response.data.traceroute_data)
            message.success('Hops completed')
            setTracerouteModal(true)
        } catch (error) {
            setTraceroute(error)
            message.error("Falied to trace hop counts.")
        } finally {
            setLoading(false)
        }
    }

    const pingBtn = async () => {
        try {
            setLoading(true)
            const response = await axios.get('http://127.0.0.1:8000/api/ping/')
            setPingData(response.data.ping_results)
            message.success('Requesting to fetch the ping data.')
            setPingModal(true)
        } catch (error) {
            setPingData(error)
            message.error("Failed to fetch the data")
        } finally {
            setLoading(false)
        }
    };


    return (
        <>
            <Content>
                <Flex className='flex-card' align='center' justify='space-evenly'>
                    <Card
                        hoverable
                        style={{
                            width: 240,
                        }}
                        cover={<img alt="example" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHn9Q2MCRlqkihoxIbBuSbIohTwWLCLu4Vkg&usqp=CAU" />}
                    >
                        <Meta title="Ping" description="Network Test" />
                        <Button type='dashed' onClick={pingBtn} className="card-btn" disabled={loading}>Try Now</Button>
                    </Card>
                    <Card
                        hoverable
                        style={{
                            width: 240,
                        }}
                        cover={<img alt="example" src="https://cdn2.hubspot.net/hubfs/2990530/Traceroute_header.png" />}
                    >
                        <Meta title="Traceroute" description="Network Hop" />
                        <Button type='dashed' onClick={traceBtn} className="card-btn" disabled={loading}>Try Now</Button>
                    </Card>
                    <Card
                        hoverable
                        style={{
                            width: 240,
                        }}
                        cover={<img alt="example" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQx_Vj4nNg4tv0MGjW2n_JJ7Ptz2ZP-YlxRHw&usqp=CAU" />}
                    >
                        <Meta title="Random Password Generator" description="Generator" />
                        <Button type='dashed' onClick={genPasswd} className="card-btn" disabled={loading}>Try Now</Button>
                    </Card>
                    <>
                    </>
                </Flex>
                <div>
                    <Space>
                        {loading && <LoadingScreen />}
                    </Space>
                </div>
                <Modal onOk={handleOk} onCancel={handleCancel} open={pingModal}>
                    {pingData && (
                        <>
                            {Object.entries(pingData).map(([host, statsString]) => {
                                const statsObjects = JSON.parse(statsString)
                                return (
                                    <div key={host}>
                                        <h3>{host}:</h3>
                                        <ul>
                                            <li>
                                                <strong>Min:</strong> {statsObjects.min}ms
                                            </li>
                                            <li>
                                                <strong>Avg:</strong> {statsObjects.avg}ms
                                            </li>
                                            <li>
                                                <strong>Max:</strong> {statsObjects.max}ms
                                            </li>
                                            <li>
                                                <strong>Mdev:</strong> {statsObjects.mdev}ms
                                            </li>
                                        </ul>
                                    </div>
                                )
                            })}
                        </>
                    )}
                </Modal>
                <Modal onOk={handleOk} onCancel={handleCancel} open={tracerouteModal}>
                    <>
                        {traceroute}
                    </>
                </Modal>
                <Modal onOk={handleOk} onCancel={handleCancel} open={passwordModal}>
                    <>
                        <Input.Password
                           value={get_password}
                            iconRender={(visible) => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
                        />


                    </>
                </Modal>
            </Content>
        </>
    )
}


export default Services;


