import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { datasource } from './Data';

const Add = ({ navigation }) => {
  const [letter, setLetter] = useState('');
  const [type, setType] = useState('Vowels');

  return(
    <View style={{marginTop: 40}}>
      <Text>Letter: </Text>
      <TextInput maxLength={1}
            style={{borderWidth: 1}}
            onChangeText={(text) => setLetter(text)}
            value={letter}/>
      <Picker selectedValue={type} onValueChange={(type) => setType(type)}>
        <Picker.Item label='Vowels' value='Vowels'></Picker.Item>
        <Picker.Item label='Consonants' value='Consonants'></Picker.Item>
      </Picker>
      <Button title='Submit'
          onPress={() => {
            let item = {key: letter};
            let indexNum = 1;
            if (type == "Vowels") {
              indexNum = 0;
            }
            datasource[indexNum].data.push(item);
            navigation.navigate('Home');
          }}></Button>

    </View>
  );
}

export default Add;