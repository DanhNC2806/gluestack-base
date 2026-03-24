import React from 'react';
import { View, Text, TextInput, Pressable } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { useAuth } from '../stores/auth';
import { useThemeStore } from '../stores/theme';
import { getAccentHex, radiusPresets } from '../theme/gluestack';

type SignInValues = {
  email: string;
  password: string;
};

export default function LoginScreen() {
  const { mode, accent, radiusMode } = useThemeStore();
  const { signIn, loading } = useAuth();
  const { control, handleSubmit, setValue } = useForm<SignInValues>({
    defaultValues: { email: '', password: '' },
  });
  const accentHex = getAccentHex(accent);

  const onSubmit = async (values: SignInValues) => {
    await signIn(values.email, values.password);
  };

  const fillDemo = () => {
    setValue('email', 'eve.holt@reqres.in');
    setValue('password', 'cityslicka');
  };

  return (
    <View className={mode === 'dark' ? 'flex-1 px-5 py-4 bg-neutral-900' : 'flex-1 px-5 py-4 bg-white'}>
      <View className="flex-1 justify-center gap-4">
        <Text className={mode === 'dark' ? 'text-white text-3xl font-bold' : 'text-neutral-900 text-3xl font-bold'}>Đăng nhập</Text>
        <View className="gap-3">
          <View className="gap-2">
            <Text className={mode === 'dark' ? 'text-white font-semibold' : 'text-neutral-900 font-semibold'}>Email</Text>
            <Controller
              control={control}
              name="email"
              rules={{ required: 'Bắt buộc' }}
              render={({ field: { value, onChange } }) => (
                <TextInput
                  value={value}
                  onChangeText={onChange}
                  placeholder="Nhập email"
                  autoCapitalize="none"
                  keyboardType="email-address"
                  className={mode === 'dark' ? 'px-4 py-3 text-white bg-neutral-800' : 'px-4 py-3 bg-neutral-100'}
                  style={{ borderRadius: radiusPresets[radiusMode].md }}
                />
              )}
            />
          </View>
          <View className="gap-2">
            <Text className={mode === 'dark' ? 'text-white font-semibold' : 'text-neutral-900 font-semibold'}>Mật khẩu</Text>
            <Controller
              control={control}
              name="password"
              rules={{ required: 'Bắt buộc' }}
              render={({ field: { value, onChange } }) => (
                <TextInput
                  value={value}
                  onChangeText={onChange}
                  placeholder="Nhập mật khẩu"
                  secureTextEntry
                  className={mode === 'dark' ? 'px-4 py-3 text-white bg-neutral-800' : 'px-4 py-3 bg-neutral-100'}
                  style={{ borderRadius: radiusPresets[radiusMode].md }}
                />
              )}
            />
          </View>
        </View>
        <View className="gap-3">
          <Pressable
            disabled={loading}
            onPress={handleSubmit(onSubmit)}
            className="px-4 py-3"
            style={{ borderRadius: radiusPresets[radiusMode].full, backgroundColor: accentHex }}
          >
            <Text className="text-white text-center font-semibold">Đăng nhập</Text>
          </Pressable>
          <Pressable
            onPress={fillDemo}
            className="px-4 py-3"
            style={{ borderRadius: radiusPresets[radiusMode].full, borderWidth: 1, borderColor: accentHex }}
          >
            <Text className={mode === 'dark' ? 'text-white text-center font-semibold' : 'text-neutral-900 text-center font-semibold'}>Tự động điền demo</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}
