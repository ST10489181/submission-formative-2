import AsyncStorage from '@react-native-async-storage/async-storage';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useState } from 'react';
import { StyleSheet,
    Text,
    View,
    TextInput,
    Button,
    ScrollView,
    Image
} from 'react-native';
import {Picker} from '@react-native-picker/picker';

type FoodItem ={
  name: string;
  description: string;
  category: 'main' | 'starter' | 'dessert';
  price: number;
}

export default function App() {

  const [menuItems, setMenuItems] = useState<FoodItem[]>([]);
  const [name, setName] = useState<string>('');
  const [description, setDescripion] = useState<string>('');
  const [category, setCategory] = useState<'main' | 'starter' | 'desert'>('main');
  const [price, setPrice] = useState<string>('');

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>chef Section</Text>

      <Image
      source={require("./assets/res gabos.png")}
      style={Style.logo}
      />

      <TextInput
      style={Style.input}
      placeholder="Name of food"
      placeholderTextColor={'#fff'}
      value={name}
      onChangeText={setName}
      />

      <TextInput
      style={Style.input}
      placeholder="Description"
      placeholderTextColor={'#fff'}
      value={name}
      onChangeText={setDescripion}
      />

      <TextInput
      style={Style.input}
      placeholder="Price"
      placeholderTextColor={'#fff'}
      value={name}
      onChangeText={setPrice}
      />

      <Text style={Style.label}>category:</Text>
      <Picker
        selectedValue={category}
        style={Style.input}
        onValueChange={(itemValue) => setCategory(itemValue as 'main' | 'starter' | 'dessert')}>
          <Picker.item label="main" Value= "main"/>
          <Picker.item label="starter" Value= "starter"/>
          <Picker.item label="dessert" Value= "dessert"/>
        </Picker>

        <View style= {Style.button}>
          <Button
            title="Add your food item"
            onPress={() => {
              const newItem: FoodItem = {
                name,
                description,
                category,
                price: parseFloat{price},
              };
              setMenuItems([...menuItems, newItem]);
              setName('');
              setDescripion('');
              setPrice('');
              setCategory('');

            }}
          />  
        </View>
      </ScrollView>  
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15,
  },
  heading:{
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#77c7f7'
  },
  input:{
    width: 'auto',
    borderWidth: 1,
    borderColor: '#77c7f7',
    padding: 8,
    marginBottom: 10,
    fontSize: 12,
    backgroundColor: 16,
    color:'#fff',
  },
  logo: {
    width: 100,
    height: 100,
    marginBottom: 20,
  },
});
