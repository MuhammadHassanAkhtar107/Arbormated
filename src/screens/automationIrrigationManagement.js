import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import HeaderComponent from '../components/elements/headerComponent';
import {useSelector, useDispatch} from 'react-redux';
import {useNavigation} from '@react-navigation/native';
import {setSelectedBlock} from '../redux/slice/selectedBlockSlice';
import {setSelectedPump} from '../redux/slice/selectedPumpSlice';
import FooterComponent from '../components/elements/footerComponent';
function AutomationIrrigationManagement() {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  let mqttData = useSelector(state => state.mqtt);
  const selectedFarm = useSelector(state => state.selectedFarm.farm);
  const [openedModules, setOpenedModules] = useState('');

  const handleListOpening = name => {
    if (openedModules == name) {
      setOpenedModules('');
    } else {
      setOpenedModules(name);
    }
  };
  const ListingTemplate = ({data}) => {
    return (
      <>
        <TouchableOpacity
          style={styles.rowContainer}
          onPress={() => handleListOpening(data.name)}>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <Image source={data.icon} style={styles.icon} />
            <Text
              style={{
                color: '#fff',
                fontWeight: '600',
                fontSize: wp('3.9%'),
                marginLeft: wp('3%'),
              }}>
              {data.name}
            </Text>
          </View>
          <Image
            source={require('../../assets/keyboard_arrow_down.png')}
            style={[
              styles.arrow,
              {
                transform: [
                  {rotate: openedModules == data.name ? '180deg' : '0deg'},
                ],
              },
            ]}
          />
        </TouchableOpacity>
        {openedModules == data.name && (
          <View style={styles.listContent}>
            {data.data.map(item => {
              let mqttDataFound = '';
              if (data.type == 'block') {
                mqttDataFound =
                  mqttData[`gateway/${item.gatewayId}/block/${item.Id}/data`] ||
                  {};
              }
              if (data.type == 'vfd') {
                mqttDataFound = mqttData[`vfd/${item.Id}/data`] || {};
              }
              return (
                <TouchableOpacity
                  key={item.label}
                  style={styles.rowContainer}
                  onPress={() => {
                    if (data.type == 'block') {
                      let blockData = data.data.filter(e => e.Id == item.Id);
                      const filterdSensors = selectedFarm?.Sensors.filter(
                        e => e.blockId == item.Id,
                      );
                      blockData = blockData[0];
                      blockData = {...blockData};
                      blockData['Sensors'] = filterdSensors;
                      dispatch(setSelectedBlock(blockData));
                      navigation.navigate(data.nav);
                    }
                    if (data.type == 'vfd') {
                      dispatch(setSelectedPump(item));
                      navigation.navigate(data.nav);
                    }
                  }}>
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      marginLeft: wp('4%'),
                    }}>
                    <View
                      style={{
                        width: wp('2%'),
                        height: wp('2%'),
                        backgroundColor: mqttDataFound?.acknowledgement
                          ? 'rgba(45, 181, 106, 1)'
                          : 'rgba(255, 214, 10, 1)',
                        borderRadius: 1000,
                      }}
                    />
                    <View style={{marginLeft: wp('3%')}}>
                      <Text
                        style={{
                          color: 'rgba(255, 255, 255, 1)',
                        }}>
                        {item.label} {item?.variety}
                      </Text>
                    </View>
                  </View>
                  <View style={{flexDirection: 'row', alignItems: 'center'}}>
                    <Image
                      source={require('../../assets/arrow-r-white.png')}
                      style={styles.arrowRight}
                    />
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        )}
        <View style={styles.ViewLineStyle} />
      </>
    );
  };

  const renderData = [
    {
      type: 'block', //do not change without asking Jahan zaib, it is used as condition
      name: 'Block Station',
      icon: require('../../assets/blocks.png'),
      data: selectedFarm.Blocks,
      nav: 'threedblockview',
    },
    {
      type: 'vfd', //do not change without asking Jahan zaib, it is used as condition
      name: 'Pump Station',
      icon: require('../../assets/Pump-A.I.M.png'),
      data: selectedFarm.PumpVFDs,
      nav: 'threedturbineview',
    },
    {
      type: 'filter', //do not change without asking Jahan zaib, it is used as condition
      name: 'Filter Station',
      icon: require('../../assets/Filter-A.I.M.png'),
      data: selectedFarm.Filters,
      nav: 'iframefilter',
    },
  ].map(item => <ListingTemplate key={item.name} data={item} />);

  return (
    <View style={styles.container}>
      <HeaderComponent DeleteImageView={false} fullMainLogoG={true} />
      <ScrollView
        contentContainerStyle={styles.scrollView}
        keyboardShouldPersistTaps="handled">
        <View style={styles.firstcontainer}>
          <Image
            source={require('../../assets/A.I.M-irrigation.png')}
            style={styles.aimIcon}
          />
          <Text style={styles.heading}>A.I.M</Text>
          <Text style={styles.subheading}>Automated Irrigation Management</Text>
        </View>
        {renderData}
      </ScrollView>
      <FooterComponent activeTab="automationirrigationmanagement" />
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  scrollView: {
    alignItems: 'center',
    marginTop: hp('5%'),
  },
  aimIcon: {
    width: wp('20%'),
    height: hp('10%'),
    resizeMode: 'contain',
    marginBottom: hp('1%'),
  },
  icon: {
    width: wp('3.9%'),
    height: hp('3.5%'),
    resizeMode: 'contain',
  },
  arrow: {
    width: wp('6%'),
    height: hp('3.5%'),
    resizeMode: 'contain',
  },
  ViewLineStyle: {
    width: wp('90%'),
    height: hp('0.2%'),
    backgroundColor: '#545458A6',
    marginVertical: hp('0.7%'),
  },
  arrowRight: {
    width: wp('4%'),
    height: hp('4%'),
    resizeMode: 'contain',
    marginRight: wp('1%'),
  },
  firstcontainer: {
    alignItems: 'center',
    marginBottom: hp('6%'),
  },
  heading: {
    color: '#fff',
    fontSize: hp('4%'),
    fontWeight: 'bold',
    marginBottom: hp('1%'),
  },
  subheading: {
    color: '#EBEBF599',
    fontSize: hp('1.4%'),
    textAlign: 'center',
  },
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: wp('90%'),
    marginVertical: hp('1%'),
  },
  listContent: {
    width: wp('90%'),
  },
});
export default AutomationIrrigationManagement;
