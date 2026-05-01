import React, {useState, useEffect} from 'react';
import {
  StyleSheet,
  View,
  Image,
  FlatList,
  TouchableOpacity,
  Text,
} from 'react-native';
import Modal from 'react-native-modal';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {setSelectedFarm} from '../../redux/slice/selectedFarmSlice';
import {useDispatch} from 'react-redux';
const SelectFarmComponent = ({farmsData}) => {
  const dispatch = useDispatch();
  const [items, setItems] = useState([]);
  const [selectionModal, setSelectionModal] = useState(false);

  useEffect(() => {
    const formattedItems = farmsData.map(farm => ({
      label: farm.label,
      value: farm,
    }));
    setItems(formattedItems);
  }, [farmsData]);

  const handleFarmIdSelect = farm => {
    dispatch(setSelectedFarm(farm));
    setSelectionModal(false);
  };

  return (
    <View>
      <View style={[styles.container, {bottom: hp('10%')}]}>
        <TouchableOpacity onPress={() => setSelectionModal(!selectionModal)}>
          <View style={styles.recenterBackgroung}>
            <View style={styles.blurviewstyle} />
            <Image
              style={styles.IconStyle}
              source={require('../../../assets/recenter-icon.png')}
            />
          </View>
        </TouchableOpacity>
      </View>
      <Modal
        isVisible={selectionModal}
        onBackdropPress={() => {
          setSelectionModal(false);
        }}
        backdropColor="transparent">
        <View style={[styles.modalContainer, {bottom: hp('17%')}]}>
          <FlatList
            data={items}
            keyExtractor={item => item.label}
            renderItem={({item, index}) => (
              <TouchableOpacity
                style={[
                  styles.listItemContainer,
                  index === items.length - 1 && {
                    borderBottomWidth: 0,
                    fontStyle: 'normal',
                    fontFamily: 'Roboto-Medium',
                  },
                ]}
                onPress={() => {
                  handleFarmIdSelect(item.value);
                }}>
                <View style={styles.blurviewstyleMain} />
                <Text style={styles.itemTextStyle}>{item.label}</Text>
              </TouchableOpacity>
            )}
            nestedScrollEnabled
            style={styles.flatListStyle}
          />
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'absolute',
    alignSelf: 'flex-start',
    bottom: hp('25%'),
    marginLeft: wp('5%'),
  },
  recenterBackgroung: {
    backgroundColor: 'rgba(34, 34, 34, 0.7)',
    height: hp('6.5%'),
    width: hp('6.5%'),
    borderRadius: 100,
    justifyContent: 'center',
  },
  IconStyle: {
    height: hp('3.2%'),
    width: hp('3.2%'),
    alignSelf: 'center',
    resizeMode: 'contain',
    marginTop: -hp('0.5%'),
  },
  blurviewstyle: {
    ...StyleSheet.absoluteFillObject,
    position: 'absolute',
    borderRadius: 100,
    backgroundColor: 'rgba(130, 184, 145, 0.34)',
    opacity: 0.4,
  },

  modalContainer: {
    backgroundColor: 'rgba(34, 34, 34, 0.6)',
    width: 'auto',
    alignSelf: 'center',
    borderRadius: 8,
    position: 'absolute',
    bottom: hp('16%'),
    left: wp('-2%'),
    justifyContent: 'center',
    zIndex: 1000,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.35)',
    overflow: 'hidden',
  },
  itemTextStyle: {
    fontSize: hp('2.2%'),
    color: '#fff',
    fontStyle: 'normal',
    // textAlign: 'center',
    fontFamily: 'Roboto-Medium',
  },
  listItemContainer: {
    borderBottomWidth: 0.5,
    borderBottomColor: 'rgba(34, 34, 34, 0.7)',
    paddingHorizontal: wp('3%'),
    paddingVertical: hp('1%'),
    fontStyle: 'normal',
    fontFamily: 'Roboto-Medium',
  },
  flatListStyle: {
    maxHeight: hp('10%'),
  },
  blurviewstyleAA: {
    ...StyleSheet.absoluteFillObject,
    position: 'absolute',
    // borderRadius: 12,
    // backgroundColor: 'rgba(130, 184, 145, 0.34)',
    opacity: 0.4,
  },
  blurviewstyleMain: {
    ...StyleSheet.absoluteFillObject,
    position: 'absolute',
    // borderRadius: 100,
    backgroundColor: 'rgba(130, 184, 145, 0.34)',
    opacity: 0.4,
  },
  blurviewstyle: {
    ...StyleSheet.absoluteFillObject,
    position: 'absolute',
  },
});

export default SelectFarmComponent;
