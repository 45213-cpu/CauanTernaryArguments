import React, { useState, useEffect } from 'react';
import { Text, View, StyleSheet, Pressable, Button, ScrollView } from 'react-native';

const App = () => {

  const [number, setNumber] = useState(1);

  const [footer_num, setFooterNumber] = useState(1);

  const [container_one, setContainerOne] = useState(1);

  const [num_name, setNum_name] = useState('One');

  const changenumber = () => {
    if (number < 3) {
      setNumber(number + 1);
    } else {
      setNumber(1);
    }
  };

const footer = () => {
    if (footer_num < 3) {
      setFooterNumber(footer_num + 1);
    } else {
      setFooterNumber(1);
    }
  };

const container = () => {
    if (container_one < 3) {
      setContainerOne(container_one + 1);
    } else {
      setContainerOne(1);
    }
  };

  useEffect(() => {

if (number === 1) {
  setNum_name("first");
} else if (number === 2) {
  setNum_name("second");
} else if (number === 3) {
  setNum_name("third");
} else {
  setNum_name("");
}

    
  }, [number]);

  return (

    <View>

  <Pressable onPress={() => changenumber()} >
       
        <Text
     
          style={
              // Argument -- Inside of a Style Tag
            number === 1
              ? styles.paragraph
              : number === 2
              ? styles.paragraphred
              : styles.paragraphgreen
          }>
        This is my {num_name} interest. this is {number}
        </Text>
      </Pressable>


 <ScrollView>
      {number === 1 ? <View style={styles.halfContainer}>
        <View style={styles.half}>
          <Text style={styles.paragraph}>Half 1</Text>
      </View>
      <View style={styles.half2}>
          <Text style={styles.paragraph2}>Half 2</Text>
      </View>
    </View> : null}
    {number === 1 ? <Pressable onPress={() => container()}><View style={container_one === 1 ? styles.container : container_one === 2 ? styles.container2 : styles.container3}><Text style={styles.paragraph2}>This is container {container_one} also customizable</Text></View></Pressable> : null}
    {number === 1 ? <View style={styles.noFooter}>
        <Text style={styles.paragraph2}>This is without footer</Text>
      </View> : null}



    {number === 2 ? <View style={styles.container2}>
        <Text style={styles.paragraph2}>This is container 2</Text>
      </View> : null}
    {number === 2 ? <View style={styles.halfContainer}>
        <View style={styles.half}>
          <Text style={styles.paragraph}>Half 1</Text>
      </View>
      <View style={styles.half2}>
          <Text style={styles.paragraph2}>Half 2</Text>
      </View>
      </View> : null}

      {number === 2 ? <Pressable onPress={() => container()}><View style={container_one === 1 ? styles.container : container_one === 2 ? styles.purpleContainer : styles.container3}><Text style={styles.paragraph2}>This is container {container_one} also customizable</Text></View></Pressable> : null}


      {number === 2 ? <Pressable onPress={() => footer()}><View style={footer_num === 1 ? styles.footer : footer_num === 2 ? styles.pinkFooter : styles.limeFooter}><Text style={styles.paragraph2}>This is the footer also customizable</Text></View></Pressable> : null}



    {number === 3 ? <View style={styles.thirdsContainer}>
        <View style={styles.third}>
          <Text style={styles.paragraph}>Third 1</Text>
      </View>
      <View style={styles.third2}>
          <Text style={styles.paragraph2}>Third 2</Text>
      </View>
      <View style={styles.third3}>
          <Text style={styles.paragraph2}>Third 3</Text>
      </View>
      </View> : null}
      {number === 3 ? <Pressable onPress={() => container()}><View style={container_one === 1 ? styles.container : container_one === 2 ? styles.purpleContainer : styles.container3}><Text style={styles.paragraph2}>This is container {container_one} also customizable</Text></View></Pressable> : null}
      {number === 3 ? <View style={styles.container2}><Text style={styles.paragraph2}>This is container 2</Text></View> : null}
      {number === 3 ? <Pressable onPress={() => footer()}><View style={footer_num === 1 ? styles.footer : footer_num === 2 ? styles.pinkFooter : styles.limeFooter}><Text style={styles.paragraph2}>This is the footer also customizable</Text></View></Pressable> : null}

    </ScrollView>
    </View>
  );
};


export default App;


const styles = StyleSheet.create({
  container: {
    flex: 1,
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'black',
    padding: 8,
  },
  container2: {
    flex: 1,
    height: 150,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'purple',
    padding: 8,
  },
  purpleContainer:{
    flex: 1,
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'purple',
    padding: 8,
  },
  container3: {
    flex: 1,
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'brown',
    padding: 8,
  },
  noFooter:{
    flex: 1,
    height: 350,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'pink',
    padding: 8,
  },
  pinkFooter:{
    height: 165,
    backgroundColor: 'pink',
    justifyContent: 'center',
  },
  limeFooter:{
    height: 165,
    backgroundColor: 'lime',
    justifyContent: 'center',
  },
  footer:{
    height: 165,
    backgroundColor: 'grey',
    justifyContent: 'center',
  },
  paragraph: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: 'black',
  },
  paragraphred: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: 'red',
  },
  paragraphgreen: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: 'green',
  },

  paragraph2: {
    margin: 14,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#ffffff',
  },
  halfContainer:{
    height: 200,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
  },
  half:{
    flex: .5,
    backgroundColor: 'yellow',
    height: '100%',
    justifyContent: 'center',
  },
  half2:{
    flex: .5,
    backgroundColor: 'blue',
    height: '100%',
    justifyContent: 'center',
  },
  thirdsContainer:{
    height: 200,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
  },
  third:{
    flex: .33,
    backgroundColor: 'orange',
    height: '100%',
    justifyContent: 'center',
  },
  third2:{
    flex: .33,
    backgroundColor: 'cyan',
    height: '100%',
    justifyContent: 'center',
  },
  third3:{
    flex: .33,
    backgroundColor: 'lime',
    height: '100%',
    justifyContent: 'center',
  },
})