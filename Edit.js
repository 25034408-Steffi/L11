import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { datasource } from './Data';

const Edit = ({ navigation, route }) => {
  const [letter, setLetter] = useState(route.params.key);
  const [type, setType] = useState(route.params.type);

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

      <Button title='Save'
              onPress={() => {
                let indexNum = 1;
                if (type == "Vowels") {
                  indexNum = 0;
                }
                datasource[indexNum].data[route.params.index].key = letter;
                navigation.navigate('Home');
              }}></Button>

      <Button title='Delete'
              onPress={() => {
                let indexNum = 1;
                if (route.params.type === "Vowels") {
                  indexNum = 0;
                }
                Alert.alert('Confirm Delete', 'Are you sure?', [
                  {
                    text: 'Yes', onPress: () => {
                      datasource[indexNum].data.splice(route.params.index, 1);
                      navigation.navigate('Home');
                    }
                  },
                  {text: 'No'}
                ]);
              }} />


    </View>
  );
}

export default Edit;