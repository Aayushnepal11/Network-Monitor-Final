import { Button, Flex, Layout, Modal, Select, Input, Form, message } from "antd";
import PieComponent from "../components/PieComponent";
import { Content } from "antd/es/layout/layout";
import LatencyLine from "../components/LineComponent";
import { useState } from "react";
import axios from "axios";
import MenuComponent from "../components/MenuComponent";


const Home = () => {

  const [openRegisterModal, setRegisterModal] = useState(false);
  const [form] = Form.useForm();
  const { Option } = Select;


  const onFinish = async (values) => {
    const response = await axios.post('http://127.0.0.1:8000/api/users/register/', values);
    if (response.status === 201) {
      message.success(response.data.message)

    } else {
      message.error('Failed to register')

    }
  };

  const hadelOk = () => {
    setRegisterModal(false)
  }
  const handelCancel = () => {
    setRegisterModal(false)
  }
  const registerBtn = () => {
    setRegisterModal(true);
  }
  const prefixSelector = (
    <Form.Item name="prefix" noStyle>
      <Select
        style={{
          width: 70,
        }}
      >
        <Option value="86">+86</Option>
        <Option value="87">+87</Option>
        <Option value="977">+977</Option>
      </Select>
    </Form.Item>
  );

  const tailFormItemLayout = {
    wrapperCol: {
      xs: {
        span: 24,
        offset: 0,
      },
      sm: {
        span: 16,
        offset: 8,
      },
    },
  };


  const formItemLayout = {
    labelCol: {
      xs: {
        span: 24,
      },
      sm: {
        span: 8,
      },
    },
    wrapperCol: {
      xs: {
        span: 24,
      },
      sm: {
        span: 16,
      },
    },
  };
  return (
    <>
      <MenuComponent current="/"/>
      <Content>
        <div style={{ display: 'flex' }}>
          <Layout style={{ width: '50%', height: '50vh', margin: '10px', background: 'transparent' }}>
            <PieComponent />
          </Layout>
          <Layout style={{ width: '50%', height: '50vh', margin: '10px', background: 'transparent' }}>
            <LatencyLine />
          </Layout>
        </div>
      </Content>
      <Content style={{ margin: '20px 0' }}>
        <Flex align="center" justify="center" gap='medium'>
          <h1 className="descriptive">"Scan And Generate The Report Of Your Network Device"</h1>
        </Flex>
        <Flex align='center' justify='center' gap='small'>
          <Button className='btn-home' type='default' style={{ margin: '10px' }} onClick={registerBtn}>Try Now</Button>
        </Flex>
        <Modal onCancel={handelCancel} onOk={hadelOk} open={openRegisterModal}>
          <>
            <Form
              {...formItemLayout}
              form={form}
              name="register"
              onFinish={onFinish}
              style={{
                maxWidth: 600,
              }}
              scrollToFirstError
            >
              <h1>Register Now</h1>
              <Form.Item
                name="email"
                label="E-mail"
                rules={[
                  {
                    type: 'email',
                    message: 'The input is not valid E-mail!',
                  },
                  {
                    required: true,
                    message: 'Please input your E-mail!',
                  },
                ]}
              >
                <Input />
              </Form.Item>

              <Form.Item
                name="password"
                label="Password"
                rules={[
                  {
                    required: true,
                    message: 'Please input your password!',
                  },
                ]}
                hasFeedback
              >
                <Input.Password />
              </Form.Item>

              <Form.Item
                name="password2"
                label="Confirm Password"
                dependencies={['password']}
                hasFeedback
                rules={[
                  {
                    required: true,
                    message: 'Please confirm your password!',
                  },
                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      if (!value || getFieldValue('password') === value) {
                        return Promise.resolve();
                      }
                      return Promise.reject(new Error('The new password that you entered do not match!'));
                    },
                  }),
                ]}
              >
                <Input.Password />
              </Form.Item>


              <Form.Item
                name="phone"
                label="Phone Number"
                rules={[
                  {
                    required: true,
                    message: 'Please input your phone number!',
                  },
                ]}
              >
                <Input
                  addonBefore={prefixSelector}
                  style={{
                    width: '100%',
                  }}
                />
              </Form.Item>
              <Form.Item
                name="firstName"
                label="firstName"
                rules={[
                  {
                    required: true,
                    message: 'Please input your first name!',
                  },
                ]}
              >
                <Input
                  style={{
                    width: '100%',
                  }}
                />
              </Form.Item>
              <Form.Item
                name="lastName"
                label="lastName"
                rules={[
                  {
                    required: true,
                    message: 'Please input your last name!',
                  },
                ]}
              >
                <Input
                  style={{
                    width: '100%',
                  }}
                />
              </Form.Item>

              <Form.Item {...tailFormItemLayout}>
                <Button type="primary" htmlType="submit">
                  Register
                </Button>
              </Form.Item>
            </Form>
          </>
        </Modal>
      </Content>
    </>
  )


}


export default Home;