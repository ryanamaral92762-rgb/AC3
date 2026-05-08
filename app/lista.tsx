import { View, Text, Button } from 'react-native'
import { router } from 'expo-router'

export default function Lista() {
  return (
    <View>
      <Text>Lista de gastos</Text>

      <Button
        title="Adicionar gasto"
        onPress={() => router.push('/')}
      />
    </View>
  )
}