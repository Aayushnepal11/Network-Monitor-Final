import { Avatar, Button, Card, Flex, Layout, Modal, Typography } from "antd";
import { Content } from "antd/es/layout/layout";
import axios from "axios";
import { useState } from "react";
import ChangePasswordComponent from "../components/ChangePasswordComponent";
import { UserOutlined } from "@ant-design/icons";
import MenuBar from "../components/login/MenuBar";

const Profile = () => {
    const { Title, Paragraph } = Typography;
    const [profileData, setProfileData] = useState('')
    const userToken = localStorage.getItem('apiToken')
    const headers = {
        'Authorization': `Bearer ${userToken}`,
        'Content-Type': 'application/json',

    };
    axios.get('http://127.0.0.1:8000/api/users/profile/', {
        headers
    }).then((res) => {
        console.log(res.data)
        setProfileData(res.data)
    }).catch((error) => {
        // alert(error)
    })

    const [showModal, setShowModal] = useState(false);
    const openModal = () => {
        setShowModal(true)
    }
    const handelOk = () => {
        setShowModal(false)
    }
    const handelCancel = () => {
        setShowModal(false)
    }
    return (
        <>
            <Flex justify='space-between'>
                <MenuBar />
                <Layout style={{width: '100%'}}>
                    <Content>
                        <Card>
                            <h1 style={{ textAlign: 'center' }}>User Information</h1>
                            <Flex justify="center" align="center">
                                <Avatar size={64} icon={<UserOutlined />} />
                            </Flex>
                            <Flex justify="center" align="center">
                                <Title>Name: {profileData['firstName']} {profileData['lastName']}</Title>
                            </Flex>
                            <Flex justify="center" align="center">
                                <Title>Name: {profileData['firstName']} {profileData['lastName']}</Title>
                            </Flex>
                            <Flex justify="center" align="center">
                                <Title>Email: {profileData['email']}</Title>
                            </Flex>
                            <Flex justify="center" align="center">
                                <Title>Phone: {profileData['phone']}</Title>
                            </Flex>
                            <Flex justify="center" align="center">
                                <Button onClick={openModal}>Change Password</Button>
                            </Flex>
                        </Card>
                    </Content>
                    <Modal open={showModal} onOk={handelOk} onCancel={handelCancel}>
                        <ChangePasswordComponent />
                    </Modal>
                </Layout>
            </Flex>

        </>
    )
}

export default Profile;