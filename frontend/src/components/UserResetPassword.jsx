import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import { message, Form,Input, Button, Flex } from 'antd';

const UserResetPasswordComponent = () => {
  const form = Form.useForm();
  const navigate = useNavigate();
  const { uid, token } = useParams();
  const onFinish = async (values) => {
    try {
      const apiUrl = `http://127.0.0.1:8000/api/users/reset-password/${uid}/${token}`;

      const response = await axios.post(apiUrl, {
        password: values.password,
        password2: values.Password2,
      });

      message.success(response.data.message);
      navigate('/')
    } catch (error) {
      message.error('Password reset failed!')
    }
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
        span: 10,
      },
      sm: {
        span: 16,
      },
    },
  };

  return (
    <>
      <h1 style={{textAlign: 'center'}}>Please reset your password</h1>
      <Form
        {...formItemLayout}
        form={form}
        onFinish={onFinish}
      >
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
        
        <Form.Item style={{display:'flex', justifyContent:'center'}}>
          <Button htmlType='submit'>Reset Password</Button>
        </Form.Item>
      </Form>
    </>
  );
};

export default UserResetPasswordComponent;
