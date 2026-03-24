import React, { useMemo, useState } from 'react';
import { Controller, type Control } from 'react-hook-form';
import { VStack, HStack, Text, Button, ButtonText } from '@gluestack-ui/themed';
import { Modal, ScrollView, TouchableOpacity } from 'react-native';

type DatePickerProps = {
  control: Control<any>;
  name: string;
  label?: string;
};

function range(start: number, end: number) {
  const a: number[] = [];
  for (let i = start; i <= end; i++) a.push(i);
  return a;
}

export default function DatePicker({ control, name, label }: DatePickerProps) {
  const years = useMemo(() => range(1950, new Date().getFullYear() + 5), []);
  const months = range(1, 12);
  const days = range(1, 31);
  const [open, setOpen] = useState(false);
  const [temp, setTemp] = useState<{ y: number; m: number; d: number }>({ y: new Date().getFullYear(), m: new Date().getMonth() + 1, d: new Date().getDate() });

  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { value, onChange } }) => (
        <VStack space="sm">
          {label ? <Text fontWeight="600">{label}</Text> : null}
          <TouchableOpacity onPress={() => setOpen(true)}>
            <HStack borderWidth={1} borderColor="#ddd" borderRadius={8} px="$3" py="$2" alignItems="center" justifyContent="space-between">
              <Text>{value ? String(value) : 'Chọn ngày'}</Text>
              <Text>📅</Text>
            </HStack>
          </TouchableOpacity>
          <Modal visible={open} transparent animationType="slide" onRequestClose={() => setOpen(false)}>
            <VStack flex={1} justifyContent="center" px="$5" py="$5" bgColor="rgba(0,0,0,0.3)">
              <VStack bgColor="white" borderRadius={12} p="$4" space="md">
                <HStack space="md" justifyContent="space-between">
                  <ScrollView style={{ height: 160 }}>
                    {years.map((y) => (
                      <TouchableOpacity key={y} onPress={() => setTemp((t) => ({ ...t, y }))}>
                        <Text color={temp.y === y ? 'primary.500' : '$text'} py="$2">{y}</Text>
                      </TouchableOpacity>
                    ))}
                  </ScrollView>
                  <ScrollView style={{ height: 160 }}>
                    {months.map((m) => (
                      <TouchableOpacity key={m} onPress={() => setTemp((t) => ({ ...t, m }))}>
                        <Text color={temp.m === m ? 'primary.500' : '$text'} py="$2">{m}</Text>
                      </TouchableOpacity>
                    ))}
                  </ScrollView>
                  <ScrollView style={{ height: 160 }}>
                    {days.map((d) => (
                      <TouchableOpacity key={d} onPress={() => setTemp((t) => ({ ...t, d }))}>
                        <Text color={temp.d === d ? 'primary.500' : '$text'} py="$2">{d}</Text>
                      </TouchableOpacity>
                    ))}
                  </ScrollView>
                </HStack>
                <HStack justifyContent="flex-end" space="md">
                  <Button variant="outline" onPress={() => setOpen(false)}>
                    <ButtonText>Đóng</ButtonText>
                  </Button>
                  <Button action="primary" onPress={() => { onChange(`${temp.y}-${String(temp.m).padStart(2, '0')}-${String(temp.d).padStart(2, '0')}`); setOpen(false); }}>
                    <ButtonText>Chọn</ButtonText>
                  </Button>
                </HStack>
              </VStack>
            </VStack>
          </Modal>
        </VStack>
      )}
    />
  );
}

