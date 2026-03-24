import React, { useState } from 'react';
import { VStack, HStack, Text, Button, ButtonText } from '@gluestack-ui/themed';
import { ScrollView } from 'react-native';
import { useForm } from 'react-hook-form';
import FormInput from '../components/form/Input';
import { useThemeStore } from '../stores/theme';
import {
  Checkbox,
  Radio,
  Select,
  MultiSelect,
  Switch,
  NumberInput,
  DatePicker,
  TextArea,
  Editor,
  SliderImage,
  ToastMessage,
  UploadFile,
  UploadImage,
  GradientText,
  Table,
  CTableH,
  Pagination,
} from '../components';

type FormValues = {
  name: string;
  email: string;
  password: string;
  agree: boolean;
  gender: string;
  country: string;
  skills: string[];
  active: boolean;
  age: number;
  dob: string;
  bio: string;
};

export default function FormScreen() {
  const { mode } = useThemeStore();
  const { control, handleSubmit, watch } = useForm<FormValues>({
    defaultValues: {
      name: '',
      email: '',
      password: '',
      agree: false,
      gender: 'male',
      country: '',
      skills: [],
      active: true,
      age: 18,
      dob: '',
      bio: '',
    },
  });
  const [toast, setToast] = useState<{ visible: boolean; variant: 'info' | 'success' | 'error'; message: string }>({ visible: false, variant: 'success', message: '' });
  const [page, setPage] = useState(1);
  const totalPages = 5;
  const [fileName, setFileName] = useState<string | undefined>(undefined);
  const [imageUri, setImageUri] = useState<string | undefined>(undefined);
  const columns = [
    { key: 'id', title: 'ID', width: 60 },
    { key: 'name', title: 'Tên', width: 160 },
    { key: 'email', title: 'Email', width: 220 },
  ];
  const tableData = Array.from({ length: 8 }).map((_, i) => ({ id: i + 1 + (page - 1) * 8, name: `User ${i + 1}`, email: `user${i + 1}@mail.com` }));

  const onSubmit = (values: FormValues) => {
    setToast({ visible: true, variant: 'success', message: 'Đã gửi form thành công' });
    setTimeout(() => setToast((t) => ({ ...t, visible: false })), 1500);
  };

  return (
    <VStack flex={1} bgColor={mode === 'dark' ? '$backgroundDark' : '$background'}>
      <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingVertical: 16 }}>
        <VStack space="lg">
          <GradientText text="Form Demo" />
          <Text fontSize={20} fontWeight="600">Thông tin cơ bản</Text>
          <VStack space="md">
            <FormInput control={control} name="name" label="Tên" placeholder="Nhập tên" rules={{ required: 'Bắt buộc' }} />
            <FormInput control={control} name="email" label="Email" placeholder="Nhập email" autoCapitalize="none" keyboardType="email-address" rules={{ required: 'Bắt buộc' }} />
            <FormInput control={control} name="password" label="Mật khẩu" placeholder="Nhập mật khẩu" isPassword rules={{ required: 'Bắt buộc' }} />
          </VStack>
          <Text fontSize={20} fontWeight="600">Chọn lựa</Text>
          <VStack space="md">
            <Checkbox control={control} name="agree" label="Đồng ý điều khoản" />
            <Radio control={control} name="gender" options={[{ label: 'Nam', value: 'male' }, { label: 'Nữ', value: 'female' }]} direction="row" />
            <Select control={control} name="country" options={[{ label: 'Việt Nam', value: 'VN' }, { label: 'USA', value: 'US' }, { label: 'Japan', value: 'JP' }]} placeholder="Chọn quốc gia" />
            <MultiSelect control={control} name="skills" options={[{ label: 'React', value: 'react' }, { label: 'Node', value: 'node' }, { label: 'UI', value: 'ui' }]} />
            <Switch control={control} name="active" label="Kích hoạt" />
          </VStack>
          <Text fontSize={20} fontWeight="600">Ngày / Số</Text>
          <VStack space="md">
            <NumberInput control={control} name="age" min={0} max={120} step={1} />
            <DatePicker control={control} name="dob" label="Ngày sinh" />
          </VStack>
          <Text fontSize={20} fontWeight="600">Text dài</Text>
          <VStack space="md">
            <TextArea control={control} name="bio" label="Giới thiệu" placeholder="Mô tả ngắn" />
            <Editor control={control} name="bio" label="Mô tả chi tiết" placeholder="Nhập nội dung" />
          </VStack>
          <Text fontSize={20} fontWeight="600">Media</Text>
          <VStack space="md">
            <SliderImage images={[
              { uri: 'https://images.unsplash.com/photo-1520975661595-6453be3f7070?w=500&q=60' },
              { uri: 'https://images.unsplash.com/photo-1517514205810-444d13102dcb?w=500&q=60' },
              { uri: 'https://images.unsplash.com/photo-1504196606672-aef5c9cefc92?w=500&q=60' },
            ]} />
            <UploadFile fileName={fileName} onPick={() => setFileName('demo.txt')} onUpload={() => setToast({ visible: true, variant: 'info', message: 'Đã upload file' })} />
            <UploadImage uri={imageUri} onPick={() => setImageUri('https://images.unsplash.com/photo-1504196606672-aef5c9cefc92?w=500&q=60')} onUpload={() => setToast({ visible: true, variant: 'info', message: 'Đã upload ảnh' })} />
          </VStack>
          <Text fontSize={20} fontWeight="600">Bảng dữ liệu</Text>
          <VStack space="md">
            <CTableH columns={columns} />
            <Table columns={columns} data={tableData} />
            <Pagination page={page} total={totalPages} onChange={setPage} />
          </VStack>
          <HStack>
            <Button bg="$accent" borderRadius="$full" onPress={handleSubmit(onSubmit)}>
              <ButtonText>Gửi</ButtonText>
            </Button>
          </HStack>
        </VStack>
      </ScrollView>
      <ToastMessage visible={toast.visible} variant={toast.variant} message={toast.message} />
    </VStack>
  );
}
