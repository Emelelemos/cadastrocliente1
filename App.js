import React from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Image } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();


function LoginScreen({ navigation }) {
  const [text, onChangeText] = React.useState('');
  const [number, onChangeNumber] = React.useState('');

  return (
    <View style={styles.container}>
      <Image
        style={styles.tinyLogo}
        source={{
          uri: 'https://cdn-icons-png.flaticon.com/512/3364/3364044.png',
        }}
      />
      
      <Text>Login</Text>

      <TextInput
        style={styles.input}
        onChangeText={onChangeText}
        value={text}

      />
      <Text>Senha</Text>
      <TextInput
        style={styles.input}
        onChangeText={onChangeNumber}
        value={number}
        placeholder="Senha"
        secureTextEntry={true}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('ListaContatos')}
      >
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={{ marginTop: 15 }}
        onPress={() => navigation.navigate('CadastroUsuario')}
      >
          <Text style={styles.buttonText1}>Cadastre-se</Text>
      </TouchableOpacity>
    </View>
  );
}

function CadastroUsuarioScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cadastro de Usuário</Text>
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.buttonText}>Salvar</Text>
      </TouchableOpacity>
    </View>
  );
}

function ListaContatosScreen({ navigation }) {
  const [contatos, setContatos] = React.useState([
    { id: '1', nome: 'Marcos Andrade', telefone: '99999-1111' },
    { id: '2', nome: 'Patricia Tavares', telefone: '98888-2222' },
    { id: '2', nome: 'Rodrigo Antunes', telefone: '98888-3333' },
  ]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lista de Contatos</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('CadastroContato')}
      >
        <Text style={styles.buttonText}>+ </Text>
      </TouchableOpacity>

      {contatos.map((c) => (
        <View key={c.id} style={{ marginVertical: 10 }}>
          <Text style={{ color: 'black' }}>{c.nome}</Text>
          <Text style={{ color: 'black' }}>{c.telefone}</Text>
          <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate('EditarContato', { contato: c })}
          >
            <Text>Editar</Text>
          </TouchableOpacity>
        </View>
      ))}
    </View>
  );
}

function CadastroContatoScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cadastro de Contato</Text>
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.buttonText}>Salvar</Text>
      </TouchableOpacity>
    </View>
  );
}

function EditarContatoScreen({ route, navigation }) {
  const { contato } = route.params;
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Editar Contato</Text>
      <Text style={{ color: 'black' }}>Nome: {contato.nome}</Text>
      <Text style={{ color: 'black' }}>Telefone: {contato.telefone}</Text>
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.buttonText}>Salvar Alterações</Text>
      </TouchableOpacity>
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="CadastroUsuario" component={CadastroUsuarioScreen} />
        <Stack.Screen name="ListaContatos" component={ListaContatosScreen} />
        <Stack.Screen name="CadastroContato" component={CadastroContatoScreen} />
        <Stack.Screen name="EditarContato" component={EditarContatoScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5e4e1',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  tinyLogo: {
    width: 80,
    height: 80,
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    color: 'white',
    marginBottom: 20,
  },
  input: {
    width: 250,
    height: 45,
    marginVertical: 10,
    borderWidth: 1,
    borderColor: '#38373a',
    backgroundColor: 'white',
    borderRadius: 5,
    paddingHorizontal: 10,
  },
  button: {
    marginTop: 15,
    backgroundColor: '#423fec',
    Color: '#cfcfda',
    paddingVertical: 12,
    width: 250,
    borderRadius: 5,
    alignItems: 'center',
  },
  buttonText: {
    fontWeight: 'bold',
    Color:'#e4e4e7',
  },
  buttonText1:{
    backgroundColor: '#ff3b0a'
    
  }
});