import React, { useState } from 'react';
import { Button, Form, Input, message, Flex, Modal } from 'antd';
import { Content } from 'antd/es/layout/layout';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import ResetPasswordComponent from '../components/ResetPasswordComponent';
import MenuComponent from '../components/MenuComponent';

const LoginComponent = () => {
  const navigate = useNavigate();
  const onFinish = async (values) => {
    const response = await axios.post('http://127.0.0.1:8000/api/users/login/', values)
    if (response.status == 200) {
      message.success(response.data.message)
      localStorage.setItem('apiToken', response.data.token.access)
      navigate("/dashboard")
    } else {
      message.error('Failed to Login')
    }
  };
  const onFinishFailed = (errorInfo) => {
    message.error(errorInfo)
  };
  const [openResetPasswordModal, setOpenResetPasswordModal] = useState(false);
  const handleOk = () => {
    setOpenResetPasswordModal(false);
  }
  const handelCancel = () => {
    setOpenResetPasswordModal(false);
  }

  const resetClick = () => {
    setOpenResetPasswordModal(true)
  }

  return (
    <>
      <MenuComponent current="/login"/>
      <Content className='form-container'>
        <h1 style={{ textAlign: 'center' }}>Network Monitor App</h1>
        <Form
          name="login"
          labelCol={{
            span: 8,
          }}
          wrapperCol={{
            span: 16,
          }}
          style={{
            maxWidth: 600,
          }}
          initialValues={{
            remember: true,
          }}
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          autoComplete="off"
        >
          <Form.Item
            label="Email"
            name="email"
            rules={[
              {
                required: true,
                message: 'Please input your email!',
              },
            ]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Password"
            name="password"
            rules={[
              {
                required: true,
                message: 'Please input your password!',
              },
            ]}
          >
            <Input.Password />
          </Form.Item>
          <Flex justify='space-evenly' align='center' style={{ marginLeft: '20%' }}>
            <Form.Item>
              <Button type="primary" htmlType="submit">
                Submit
              </Button>
            </Form.Item>
            <Form.Item>
              <Button type='link' onClick={resetClick}>forgot password?</Button>
            </Form.Item>
          </Flex>
        </Form>
      </Content>
      <Modal onOk={handleOk} onCancel={handelCancel} open={openResetPasswordModal}>
            <ResetPasswordComponent />
      </Modal>
    </>



  )

};
export default LoginComponent;
