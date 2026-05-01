import React from 'react';
import {View, Text, Image, StyleSheet, Dimensions} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import ButtonComponent from '../components/buttonComponent';
const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;
const DeleteAcount = ({Cancle}) => {
  const MarginDess = windowWidth < 420 ? hp('1.4%') : hp('1.4%');
  const TotalHeight = windowWidth < 420 ? windowHeight / 4 : windowHeight / 4;
  const TextFont = windowWidth < 420 ? hp('1.9%') : hp('1.9%');

  return (
    <View
      style={[
        styles.Contaniner,
        {height: TotalHeight, marginBottom: -hp('1.3%')},
      ]}>
      <View style={{alignSelf: 'flex-start'}}>
        <Text style={styles.titleUper}>Delete Account</Text>
        <View style={styles.imagestyle}>
          <View style={{flexDirection: 'row'}}>
            <Image
              style={styles.RiskIcon}
              source={require('../../assets/risk.png')}
            />
            <View style={{flexDirection: 'column'}}>
              <Text
                style={[
                  styles.titleLower,
                  {
                    marginTop: MarginDess,
                    fontSize: TextFont,
                    fontStyle: 'normal',
                    fontFamily: 'Roboto-Medium',
                  },
                ]}>
                Are you sure want to delete
              </Text>
              <Text
                style={[
                  styles.titleLower,
                  {
                    fontSize: TextFont,
                    fontStyle: 'normal',
                    fontFamily: 'Roboto-Medium',
                  },
                ]}>
                account?
              </Text>
            </View>
          </View>
        </View>
      </View>

      <View
        style={{
          alignSelf: 'center',
          marginTop: windowWidth < 420 ? hp('2.75%') : hp('2.75%'),
        }}>
        <ButtonComponent
          onPress={() => Cancle()}
          height={hp('5.06%')}
          width={wp('41.1%')}
          fontSize={hp('2.2%')}
          backgroundColor={'#E54444'}
          fontWeight={'600'}
          Buttontitle={'Delete Account'}
          borderRadius={6}
          color={'#fff'}
          textAlign={'center'}
          justifyContent={'center'}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  Contaniner: {
    width: windowWidth / 1.28,
    borderWidth: 0.5,
    borderColor: 'rgba(130, 184, 145, 0.44)',
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    borderBottomWidth: 0,
    alignSelf: 'center',
  },

  titleUper: {
    fontSize: hp('2.2%'),
    fontWeight: '700',
    color: '#306B42',
    marginTop: hp('1.4%'),
    marginLeft: wp('4.45%'),
    fontStyle: 'normal',
    fontFamily: 'Roboto-Medium',
  },
  titleLower: {
    fontSize: hp('2.2%'),
    fontWeight: '600',
    color: '#EDB116',
    marginLeft: wp('4.45%'),
    fontStyle: 'normal',
    fontFamily: 'Roboto-Medium',
  },
  imagestyle: {
    borderWidth: 0.5,
    borderColor: 'rgba(130, 184, 145, 0.44)',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.3,
    shadowRadius: 1.84,
    shadowColor: 'rgba(130, 184, 145, 0.44)',
    height: windowHeight / 14.5,
    width: windowWidth / 1.4,
    alignSelf: 'center',
    marginLeft: wp('3.9%'),
    borderRadius: 6,
    marginTop: windowWidth < 420 ? hp('1.9%') : hp('1.9%'),
  },
  RiskIcon: {
    height: hp('3.85%'),
    width: hp('3.85%'),
    resizeMode: 'contain',
    marginTop: hp('1.65%'),
    marginLeft: wp('2%'),
  },
});
export default DeleteAcount;
