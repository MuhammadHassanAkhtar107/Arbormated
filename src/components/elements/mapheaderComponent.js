import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {useSelector} from 'react-redux';
const windowWidth = Dimensions.get('window').width;
import SDK from '../../env';
const Header = ({title, onPress, onPressMenu, onPresssetting}) => {
  const user = useSelector(state => state.user.user);
  const navigation = useNavigation();

  const HeaderStyle = windowWidth < 420 ? hp('13%') : hp('13%');
  const HeaderTopBar = windowWidth < 420 ? hp('4.28%') : hp('4.28%');
  return (
    <View
      style={{
        width: windowWidth,
        height: HeaderStyle,
        alignSelf: 'center',
        position: 'absolute',
        backgroundColor: '#17181C',
        zIndex: 4,
        shadowColor: 'rgba(34, 34, 34, 0.4)',
        shadowOffset: {width: 0, height: 4},
        shadowOpacity: 0.5,
        shadowRadius: 4,
        elevation: 6,
      }}>
      <View style={[styles.topbar, {marginTop: HeaderTopBar}]}>
        <Image
          style={styles.toplogo}
          source={require('../../assets/logoAABB.png')}
        />
        {/* <View style={styles.searchView}>
          <Image
            style={styles.searchIcon}
            source={require('../../assets/search-icon.png')}
          />
        </View> */}
        {user ? (
          <TouchableOpacity onPress={onPress}>
            <Image
              style={[styles.topiconnew]}
              source={
                user.avatar
                  ? {uri: SDK.imagesCDN.profileImages + '/' + user.avatar}
                  : require('../../assets/profileimage.png') // Fallback image
              }
            />
          </TouchableOpacity>
        ) : null}
        <TouchableOpacity style={styles.listView} onPress={onPresssetting}>
          <Image
            style={styles.listIcon}
            source={require('../../assets/list-view.png')}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  topicon: {
    height: windowWidth < 420 ? wp('12.8%') : wp('12.8%'),
    width: windowWidth < 420 ? wp('12.8%') : wp('12.8%'),
    resizeMode: 'contain',
    zIndex: 2,
    marginTop: 2,
    marginRight: -2,
    borderRadius: 60,
  },
  topiconnew: {
    height: windowWidth < 420 ? wp('10.8%') : wp('10.8%'),
    width: windowWidth < 420 ? wp('10.8%') : wp('10.8%'),
    resizeMode: 'contain',
    zIndex: 2,
    marginTop: hp('2.6%'),
    marginRight: wp('7.8%'),
    borderRadius: 60,
  },

  toplogo: {
    height: windowWidth < 420 ? hp('3.7%') : hp('3.7%'),
    width: windowWidth < 420 ? wp('47%') : wp('47%'),
    resizeMode: 'contain',
    marginTop: hp('4.2%'),
    marginLeft: -wp('2%'),
    alignSelf: 'center',
    // position:'absolute'
  },
  manubar: {
    width: hp('3.8%'),
    height: hp('3.8%'),
    resizeMode: 'contain',
    zIndex: 4,
    marginTop: hp('2.05%'),
  },

  topbar: {
    flexDirection: 'row',
    // alignSelf: 'center',
    width: windowWidth / 1.02,
    height: hp('6.8%'),
    justifyContent: 'space-between',
    paddingHorizontal: 22,
    zIndex: 4,
    position: 'absolute',
  },
  searchView: {
    height: hp('5%'),
    width: hp('5%'),
    borderColor: '#6A6A6A',
    borderWidth: 1,
    borderRadius: 100,
    marginTop: hp('2.7%'),
    justifyContent: 'center',
    marginRight: wp('5.8%'),
  },
  searchIcon: {
    height: hp('3%'),
    width: hp('3%'),
    resizeMode: 'contain',
    alignSelf: 'center',
  },
  listIcon: {
    height: hp('3%'),
    width: hp('3%'),
    resizeMode: 'contain',
    alignSelf: 'center',
  },
  listView: {
    position: 'absolute',
    right: 10,
    bottom: -hp('0.2%'),
  },
});

export default Header;
