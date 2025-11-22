import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StyleSheet, Text, View, TouchableOpacity, TextInput, Alert } from 'react-native';
import {Ionicons} from '@expo/vector-icons'
import { useState } from 'react';
const Tab = createBottomTabNavigator();
function HomeScreen() {
  const [codigo, setCodigo] = useState('');
  const [nombre, setNombre] = useState('');
  const [unidad, setUnidad] = useState('');
  const [gramos, setGramos] = useState('');
  const [precio, setPrecio] = useState('');
  const [producto, setProducto] = useState(null);
  const [productoEncontrado, setProductoEncontrado] = useState(null);
  const limpiarCampos = () => {
    setCodigo('');
    setNombre('');
    setUnidad('');
    setGramos('');
    setPrecio('');
    setProducto(null);
    setProductoEncontrado(null);
  };
  const agregarProducto = async () => {
    try {
      const response = await fetch('https://mi-api.com.mx/API.php?action=productos', {
        method:'POST',
        headers: {'Content-Type' : 'application/json'},
        body: JSON.stringify({
          codigo,
          nombre,
          unidad,
          gramos,
          precio,
        }),
      });
      const data = await response.json();
      Alert.alert('Exito', `Producto agregado correctamente`);
      limpiarCampos();
    } catch(error) {
      console.error(error);
      Alert.alert('Codigo vacio', 'Completa todos los campos antes de continuar');
    }
  };
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Inventario</Text>
      <TextInput
      style={styles.input}
      placeholder='Codigo del producto'
      value={codigo}
      onChangeText={setCodigo}
      />
      <TextInput
      style={styles.input}
      placeholder='Nombre del producto'
      value={nombre}
      onChangeText={setNombre}
      />
      <TextInput
      style={styles.input}
      placeholder='Unidad del producto'
      value={unidad}
      onChangeText={setUnidad}
      keyboardType='numeric'
      />
      <TextInput
      style={styles.input}
      placeholder='Gramos del producto'
      value={gramos}
      onChangeText={setGramos}
      keyboardType='numeric'
      />
      <TextInput
      style={styles.input}
      placeholder='Precio del producto'
      value={precio}
      onChangeText={setPrecio}
      keyboardType='numeric'
      />
      <View style={styles.buttonRow}>
      <TouchableOpacity style={styles.button} onPress={agregarProducto}>
          <Ionicons name='save-outline' size={24} color='white'/>
          <Text style={styles.additionalText}>Registrar</Text>
        </TouchableOpacity>
        </View>
      <StatusBar style="auto" />
    </View>
  );
}

function SettingsScreen() {
  return(
    <View style={styles.container}>
      <Ionicons name='settings-outline' size={24} color='blue'/>
      <Text>Pantalla Settings</Text>
          </View>
  );
}
export default function App() {
  return(
    <NavigationContainer>
      <Tab.Navigator
  screenOptions={({ route }) => ({
    tabBarIcon: ({ focused, color, size }) => {
      let iconName;

      if (route.name === 'Home') {
        iconName = focused ? 'home' : 'home-outline';
      } else if (route.name === 'Settings') {
        iconName = focused ? 'settings' : 'settings-outline';
      }

      return <Ionicons name={iconName} size={size} color={color} />;
    },
    tabBarActiveTintColor: 'blue',
    tabBarInactiveTintColor: 'gray',
  })}
>
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Settings" component={SettingsScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  )
}
const styles = StyleSheet.create({
    container: {
    flex: 1,
    backgroundColor: '#F8BE00',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title:{
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#2B2B2B',
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginTop: 20,
    paddingHorizontal: 10,
    width: '80%',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '80%',
    marginTop: 20,
  },
  button: {
    backgroundColor: "#4A00F8",
    padding: 8,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    marginHorizontal: 5,
  },
  additionalText:{
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
});
