import {Dimensions} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;
const loginStyle = {
  ButtonWidth: windowWidth < 420 ? 41 : 46,
  MarginTop: windowWidth < 420 ? 10 : 14,
  MarginToplogo: windowWidth < 420 ? -hp('18.7%') : -hp('18.7%'),
  MarginBottom: windowWidth < 420 ? hp('12.86%') : hp('12.86%'),
  //   MarginTopp: keyboardOpen
  //     ? windowHeight / 3.5
  //     : windowWidth < 420
  //     ? windowHeight / 2.1
  //     : windowHeight / 2.09,
  TotalHeight: windowWidth < 420 ? hp('53.3%') : hp('53.3%'),
  MarginLeftArrow: windowWidth < 420 ? 210 : 240,
  ImageWidth: windowWidth < 420 ? 125 : 135,
  ImageHeight: windowWidth < 420 ? 40 : 46,
  LocationLeft: windowWidth < 420 ? 0 : 3,
  TextFont: windowWidth < 420 ? 14 : 16,
  MarginSave: windowWidth < 420 ? 30 : 40,
  Forget: windowWidth < 420 ? 43 : 55,
};
export {windowHeight, windowWidth, loginStyle};
