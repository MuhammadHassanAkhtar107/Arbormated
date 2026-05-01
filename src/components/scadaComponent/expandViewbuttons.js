import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Image} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';


const ExpandViewButton = ({onPressTele, onPressExpand}) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.button} onPress={onPressExpand}>
        <Image
          source={require('../../../assets/expand-view.png')}
          style={styles.buttonIcon}
        />
        <Text style={styles.buttonText}>Expand View</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'space-around',
    flexDirection: 'row',
    position: 'absolute',
    alignSelf: 'center',
    bottom: 10,
    zIndex: 100,
  },
  button: {
    flexDirection: 'row',
    backgroundColor: '#1c1c1f',
    paddingVertical: 10,
    marginBottom:- 6,
    paddingHorizontal: 10,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 10,
    width: wp('94%'),
  },
  buttonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  buttonIcon: {
    width: 18,
    height: 18,
    marginRight: 5,
    resizeMode: 'contain',
  },
});

export default ExpandViewButton;
