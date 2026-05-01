import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Image} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {useNavigation} from '@react-navigation/native';

const ActiveViewDesign = ({label, acknowledgment}) => {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <View style={styles.wrapper}>
        <View style={{flexDirection: 'column'}}>
          <View style={{flexDirection: 'row'}}>
            <Image
              style={styles.logoIcon}
              source={require('../../../assets/logo-sign.png')}
            />
            <Text
              style={[styles.buttonText, {color: '#EBEBF599', fontSize: 14}]}>
              ARBORMATED
            </Text>
            <Image
              style={styles.arrowIcon}
              source={require('../../../assets/arrow-new-icon.png')}
            />
            <Text
              style={[styles.buttonText, {color: '#EBEBF599', fontSize: 14}]}>
              {label}
            </Text>
          </View>
          <View style={{flexDirection: 'row'}}>
            <Text style={styles.buttonText}>
              {acknowledgment ? 'Active' : 'Offline'}
            </Text>
            <View
              style={[
                styles.buttonTextNew,
                {backgroundColor: acknowledgment ? '#2DB56A' : '#FF453A'},
              ]}></View>
          </View>
        </View>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('map')}>
          <Image
            source={require('../../../assets/home-icon.png')}
            style={styles.buttonIcon}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 10,
    zIndex: 100,
  },
  wrapper: {
    paddingHorizontal: 10,
    width: wp('100%'),
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  button: {
    backgroundColor: '#1c1c1f',
    padding: 10,
    borderRadius: 5,
    justifyContent: 'center',
    height: hp('5%'),
    width: hp('5%'),
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    marginTop: 10,
  },
  buttonTextNew: {
    backgroundColor: '#2DB56A',
    height: 7,
    width: 7,
    borderRadius: 50,
    marginTop: 18,
    marginLeft: 8,
  },
  logoIcon: {
    width: 14,
    height: 14,
    resizeMode: 'contain',
    marginTop: 12,
    marginRight: 4,
  },
  arrowIcon: {
    width: 12,
    height: 12,
    resizeMode: 'contain',
    marginTop: 14,
    marginRight: 3,
    marginLeft: 3,
  },
  buttonIcon: {
    width: 18,
    height: 18,
    resizeMode: 'contain',
    alignSelf: 'center',
  },
});

export default ActiveViewDesign;
