import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ScrollView, Image, TextInput, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

//npm install react-native-safe-area-context

export default function App() {

  const [email, setEmail] = useState('');
  const [nome, setNome] = useState('');
  const [data, setDataNascimento] = useState('');
  const [telefone, setTelefone] = useState('');

  function realizarLogin() {
    Alert.alert(
      "Login",
      `Seu login foi realizado com sucesso!

Nome: ${nome}
Email: ${email}
Telefone: ${telefone}
Data de nascimento: ${data}`
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, alignItems: 'center' }}>

      <Text>View dentro da view pnincipal</Text>

      <View style={styles.bloco}></View>

      <Image
        source={{ uri: 'https://i.pinimg.com/originals/4c/96/47/4c9647af8f197a10781178a30973ba20.png' }}
        style={styles.imagem}
      />

      <ScrollView style={{ flex: 1, width: '100%' }}>
        <View style={styles.container}>

          <View style={styles.cardLogin}>
            <Text style={styles.titulo}>ÁREA DE LOGIN</Text>

            <TextInput
              placeholder='Digite seu nome:'
              style={styles.input}
              onChangeText={setNome}
            />

            <TextInput
              placeholder='Digite seu email:'
              style={styles.input}
              onChangeText={setEmail}
              keyboardType="email-address"
            />

            <TextInput
              placeholder='Digite seu telefone:'
              style={styles.input}
              keyboardType="phone-pad"
              maxLength={15}
              onChangeText={setTelefone}
            />

            <TextInput
              placeholder='Digite sua data de nascimento:'
              style={styles.input}
              keyboardType="numeric"
              maxLength={10}
              onChangeText={setDataNascimento}
            />

            <TouchableOpacity
              style={styles.botao}
              onPress={realizarLogin}
            >
              <Text style={styles.textoBotao}>Salvar</Text>
            </TouchableOpacity>

            <Text style={styles.forgotPassword}>Esqueci minha senha</Text>
          </View>

          <StatusBar style="auto" />

        </View>
      </ScrollView>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },

  cardLogin: {
    width: '95%',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 20,
    backgroundColor: '#fff',

    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,

    alignItems: 'center',
    marginBottom: 15
  },

  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15
  },

  input: {
    width: '95%',
    height: 45,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    paddingLeft: 10,
    marginBottom: 10
  },

  botao: {
    marginTop: 5,
    borderRadius: 5,
    width: '95%',
    height: 45,
    backgroundColor: '#7d1919',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5
  },

  textoBotao: {
    color: '#fff',
    fontWeight: 'bold'
  },

  forgotPassword: {
    marginTop: 10,
    color: 'blue'
  },

  bloco: {
    width: '95%',
    height: 50,
    backgroundColor: '#7d1919',
    marginTop: 10
  },

  imagem: {
    width: '95%',
    height: 200,
    marginTop: 10,
    marginBottom: 10
  }

});