import React, { useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import {View,Text,TextInput,TouchableOpacity,FlatList,StyleSheet,Alert,Image,} from "react-native";

const Stack = createNativeStackNavigator();

export default function App() {
  const [contatos, setContatos] = useState([
    {
      id: "1",
      nome: "Marcos Andrade",
      email: "mand@gmail.com",
      telefone: "81 988553424",
    },
    {
      id: "2",
      nome: "Patrícia Tavares",
      email: "pat@gmail.com",
      telefone: "81 998765332",
    },
  ]);


  const adicionarContato = (contato) => {
    setContatos([...contatos, { ...contato, id: Date.now().toString() }]);
  };

  const editarContato = (contatoAtualizado) => {
    setContatos(
      contatos.map((c) =>
        c.id === contatoAtualizado.id ? contatoAtualizado : c
      )
    );
  };


  const excluirContato = (id) => {
    setContatos(contatos.filter((c) => c.id !== id));
  };

  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Login">
          {(props) => <LoginScreen {...props} />}
        </Stack.Screen>

        <Stack.Screen name="CadastroUsuario" component={CadastroUsuarioScreen} />

        <Stack.Screen name="ListaContatos">
          {(props) => (
            <ListaContatosScreen
              {...props}
              contatos={contatos}
              excluirContato={excluirContato}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="CadastroContato">
          {(props) => (
            <CadastroContatoScreen
              {...props}
              adicionarContato={adicionarContato}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="EditarContato">
          {(props) => (
            <EditarContatoScreen
              {...props}
              editarContato={editarContato}
              excluirContato={excluirContato}
            />
          )}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}


function LoginScreen({ navigation }) {
  return (
    <View style={styles.container}>
      
      <Text style={styles.title}>LOGIN</Text>
        <Image
        style={styles.logo}
        source={{
          uri: "https://cdn-icons-png.flaticon.com/512/3364/3364044.png",
        }}
      />

      <TextInput placeholder="Login" style={styles.input} />
      <TextInput placeholder="Senha" secureTextEntry style={styles.input} />

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("ListaContatos")}
      >
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: "red" }]}
        onPress={() => navigation.navigate("CadastroUsuario")}
      >
        <Text style={styles.buttonText}>Cadastre-se</Text>
      </TouchableOpacity>
    </View>
  );
}

function CadastroUsuarioScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cadastro de Usuário</Text>

      <TextInput placeholder="Nome" style={styles.input} />
      <TextInput placeholder="CPF" style={styles.input} />
      <TextInput placeholder="Email" style={styles.input} />
      <TextInput placeholder="Senha" style={styles.input} />

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.buttonText}>Salvar</Text>
      </TouchableOpacity>
    </View>
  );
}

function ListaContatosScreen({ navigation, contatos, excluirContato }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lista de Contatos</Text>

      <FlatList
        data={contatos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              navigation.navigate("EditarContato", { contato: item })
            }
          >
            <Text style={styles.nome}>{item.nome}</Text>
            <Text>{item.telefone}</Text>
          </TouchableOpacity>
        )}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("CadastroContato")}
      >
        <Text style={styles.buttonText}>+ Novo Contato</Text>
      </TouchableOpacity>
    </View>
  );
}

function CadastroContatoScreen({ navigation, adicionarContato }) {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cadastro de Contato</Text>

      <TextInput
        placeholder="Nome"
        style={styles.input}
        value={nome}
        onChangeText={setNome}
      />
      <TextInput
        placeholder="Email"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        placeholder="Telefone"
        style={styles.input}
        value={telefone}
        onChangeText={setTelefone}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={() => {
          adicionarContato({ nome, email, telefone });
          navigation.goBack();
        }}
      >
        <Text style={styles.buttonText}>Salvar</Text>
      </TouchableOpacity>
    </View>
  );
}

function EditarContatoScreen({
  route,
  navigation,
  editarContato,
  excluirContato,
}) {
  const { contato } = route.params;

  const [nome, setNome] = useState(contato.nome);
  const [email, setEmail] = useState(contato.email);
  const [telefone, setTelefone] = useState(contato.telefone);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Editar Contato</Text>

      <TextInput value={nome} style={styles.input} onChangeText={setNome} />
      <TextInput value={email} style={styles.input} onChangeText={setEmail} />
      <TextInput
        value={telefone}
        style={styles.input}
        onChangeText={setTelefone}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={() => {
          editarContato({ id: contato.id, nome, email, telefone });
          navigation.goBack();
        }}
      >
        <Text style={styles.buttonText}>Alterar</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: "red" }]}
        onPress={() => {
          excluirContato(contato.id);
          navigation.navigate("ListaContatos");
        }}
      >
        <Text style={styles.buttonText}>Excluir</Text>
      </TouchableOpacity>
    </View>
  );
}



const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
  },
  logo: {
  width: 120,
  height: 120,
  alignSelf: "center",
  marginBottom: 20,
},
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
  button: {
    backgroundColor: "#2E6BE6",
    padding: 15,
    marginTop: 10,
    borderRadius: 5,
  },
  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
  card: {
    padding: 15,
    borderWidth: 1,
    borderRadius: 5,
    marginBottom: 10,
  },
  nome: {
    fontWeight: "bold",
  },
});