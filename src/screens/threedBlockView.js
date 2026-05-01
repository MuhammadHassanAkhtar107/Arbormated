import React, {useState, useRef, useMemo} from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
  ScrollView,
} from 'react-native';
import {WebView} from 'react-native-webview';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {useNavigation} from '@react-navigation/native';
import ActiveViewDesign from '../components/scadaComponent/activeViewscreen';
import ExpandViewButton from '../components/scadaComponent/expandViewbuttons';
import SensorCard from '../components/SensorComponents/sensorCard';
import BlockControllScadaCard from '../components/scadaComponent/blockControll';
const {width: SCREEN_WIDTH, height: SCREEN_HEIGHT} = Dimensions.get('window');
import {useSelector} from 'react-redux';
import AlertFromTopComponent from '../components/elements/alertfromTopComponent';
import HeaderComponent from '../components/elements/headerComponent';
import arroeIcon from '../../assets/leftarrowwhite.png';
const ThreedblockView = () => {
  const navigation = useNavigation();
  const webViewRef = useRef(null);
  const mqttData = useSelector(state => state.mqtt);
  const selectedBlock = useSelector(state => state.selectedBlock.block);
  const [isExpanded, setIsExpanded] = useState(false);
  const [webViewLoading, setWebViewLoading] = useState(false);
  const [isAlert, setIsAlert] = useState(false);
  const [alertText, setAlerText] = useState('');
  const [alertType, setAlertType] = useState('');
  const {Id, label, gatewayId} = selectedBlock;

  const webViewData = useMemo(
    () => `
    window.selectedView = {
      moduleType: 'b',
      Id: '${Id}',
      label: '${label}'
    };
    true;
  `,
    [Id, label],
  );

  const blockMQTTData = mqttData[`gateway/${gatewayId}/block/${Id}/data`] || {};
  const renderSensors = selectedBlock.Sensors.map(item => {
    const sensorData =
      mqttData[`gateway/${item.gatewayId}/sensor/${item.Id}/data`] || {};
    return (
      <View
        style={{justifyContent: 'center', alignItems: 'center'}}
        key={item.label}>
        <SensorCard sensor={item} mqttData={sensorData} />
      </View>
    );
  });
  return (
    <View style={styles.container}>
      <HeaderComponent
        arrowIcon={arroeIcon}
        title={label}
        onPressGoback={() => navigation.goBack()}
      />
      <AlertFromTopComponent
        type={alertType}
        message={alertText}
        visible={isAlert}
        onDismiss={() => setIsAlert(false)}
      />
      <View
        style={[
          styles.webViewContainer,
          isExpanded && styles.expandedWebViewContainer,
        ]}>
        {!isExpanded && (
          <ActiveViewDesign
            label={label}
            acknowledgment={blockMQTTData?.acknowledgement}
          />
        )}
        {isExpanded ? (
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => setIsExpanded(false)}>
            <Image
              style={styles.closeButtonText}
              source={require('../../assets/cross.png')}
            />
          </TouchableOpacity>
        ) : (
          <ExpandViewButton onPressExpand={() => setIsExpanded(!isExpanded)} />
        )}
        <WebView
          originWhitelist={['*']}
          style={[
            styles.webview,
            isExpanded && styles.expandedWebview,
            webViewLoading && styles.hiddenWebview,
          ]}
          javaScriptEnabled={true}
          domStorageEnabled={true}
          cacheEnabled={true}
          cacheMode="LOAD_CACHE_ELSE_NETWORK"
          onLoadStart={() => setWebViewLoading(true)}
          onLoadEnd={() => setWebViewLoading(false)}
          onLoadProgress={({nativeEvent}) => {
            if (nativeEvent.progress > 0.5) {
              setWebViewLoading(false);
            }
          }}
          source={{uri: 'https://user.arbormated.com/scada-mobile'}}
          ref={webViewRef}
          injectedJavaScript={webViewData}
          androidHardwareAccelerationDisabled={false}
          startInLoadingState={true}
          mixedContentMode="always"
          allowsFullscreenVideo={true}
          setSupportMultipleWindows={false}
        />
      </View>
      {!isExpanded && (
        <ScrollView>
          <BlockControllScadaCard
            onDiscardButton={data => {
              setAlertType('success');
              setAlerText(data.message);
              setIsAlert(true);
            }}
            onSaveButton={data => {
              setAlertType('success');
              setAlerText(data.message);
              setIsAlert(true);
            }}
          />
          {renderSensors}
        </ScrollView>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  webViewContainer: {
    height: 300,
    backgroundColor: '#09090b',
  },
  expandedWebViewContainer: {
    flex: 1,
    height: SCREEN_HEIGHT,
  },
  webview: {
    width: '100%',
    height: 300,
    backgroundColor: '#09090b',
  },
  hiddenWebview: {
    height: 0,
    width: 0,
  },
  expandedWebview: {
    flex: 1,
    transform: [
      {rotate: '90deg'},
      {translateX: SCREEN_WIDTH / 2},
      {translateY: SCREEN_WIDTH / 2},
    ],
    width: SCREEN_HEIGHT,
    height: SCREEN_WIDTH,
    position: 'absolute',
    top: 0,
    left: 0,
  },
  loadingContainer: {
    height: 300,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#09090b',
  },
  loadingText: {
    color: 'white',
    fontWeight: '700',
    fontSize: 16,
    marginTop: 10,
  },
  inerContainer: {
    backgroundColor: '#000000',
    marginTop: 30,
    width: SCREEN_WIDTH,
    alignSelf: 'center',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
    paddingHorizontal: 20,
  },
  titleNew: {
    color: '#EBEBF599',
    fontSize: 14,
    fontWeight: '400',
  },
  infoText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '400',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 14,
    paddingHorizontal: 10,
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '400',
    marginLeft: 10,
  },
  divider: {
    height: 1,
    width: 120,
    marginLeft: 10,
    backgroundColor: '#545458A6',
  },
  uperIcon: {
    height: 20,
    width: 20,
    resizeMode: 'contain',
  },
  closeButton: {
    position: 'absolute',
    bottom: 35,
    right: 20,
    borderColor: '#EBEBF54D',
    borderWidth: 1,
    padding: 12,
    borderRadius: 8,
    zIndex: 1000,
    transform: [{rotate: '90deg'}],
  },
  closeButtonText: {
    height: 20,
    width: 20,
    resizeMode: 'contain',
  },
  bottomSpacer: {
    height: 20,
    backgroundColor: 'transparent',
  },
  sensorContainer: {
    marginTop: 16,
  },
  label: {
    color: '#fff',
    fontWeight: '600',
    fontSize: hp('2.1%'),
    marginLeft: wp('5%'),
  },
  detailsContainer: {
    marginTop: 5,
    paddingLeft: 10,
  },
  detailItem: {
    fontSize: 14,
    color: '#fff',
  },
  rowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: hp('0.4%'),
    paddingHorizontal: wp('5%'),
  },
  greendotsStyle: {
    width: wp('3%'),
    height: wp('3%'),
    borderRadius: wp('1.5%'),
    marginRight: wp('2%'),
  },
  dropdownTextStyle: {
    fontSize: hp('2%'),
    color: '#fff',
  },
  imageGreater: {
    width: wp('6%'),
    height: wp('6%'),
    marginLeft: wp('2%'),
  },
  viewLineStyle: {
    // height: 1,
    backgroundColor: 'rgba(235, 235, 245, 0)',
    marginVertical: hp('1%'),
  },
  dropdowninnerstyle: {
    paddingHorizontal: wp('4%'),
    paddingVertical: hp('1%'),
    backgroundColor: 'transparent',
  },
  droopdownleftText: {
    fontSize: hp('2.1%'),
    color: '#666',
    flex: 1,
  },
  droopdownrightText: {
    fontSize: hp('2.1%'),
    color: '#fff',
    flex: 1,
    textAlign: 'right',
  },
});

export default React.memo(ThreedblockView);
