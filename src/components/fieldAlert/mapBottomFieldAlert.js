import { ScrollView, StyleSheet, Text, View, Image } from 'react-native';
import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const MapBottomFieldAlert = () => {
  return (
    <ScrollView
      style={styles.MainScrollView}
      horizontal
      showsHorizontalScrollIndicator={false}>
      <View style={styles.View1}>
        <View style={styles.blurviewstyle} />
        <Image
          source={require('../../../assets/FieldIcon1.png')}
          style={styles.View1Image}
        />
        <View style={styles.View1TextView}>
          <Text style={styles.FieldViewText1}>Field A - Lettuce</Text>
          <Text style={[styles.FiledView1OtherText, { marginTop: hp('0.2%') }]}>
            Planted: Jan 20, 2025
          </Text>
          <Text style={styles.FiledView1OtherText}>Estimate Harvest: N/A</Text>
          <Text style={styles.FiledView1OtherText}>Irrigation: Not Active</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={styles.FiledView1OtherText}>Status: </Text>
            <Text
              style={[
                styles.FiledView1OtherText,
                { color: 'rgba(45, 181, 106, 1)' },
              ]}>
              Healthy
            </Text>
            <Image
              source={require('../../../assets/alerticon.png')}
              style={styles.AlertImage}
            />
            <Text style={styles.FiledView1OtherText}>0 Alert</Text>
          </View>
        </View>
      </View>
      <View style={styles.View2}>
        <View style={styles.blurviewstyle} />
        <Image
          source={require('../../../assets/FieldIcon2.png')}
          style={styles.View1Image}
        />
        <View style={styles.View1TextView}>
          <Text style={styles.FieldViewText1}>Field B - Celery</Text>
          <Text style={[styles.FiledView1OtherText, { marginTop: hp('0.2%') }]}>
            Planted: Jan 7, 2025
          </Text>
          <Text style={styles.FiledView1OtherText}>Estimate Harvest: N/A</Text>
          <Text style={styles.FiledView1OtherText}>
            Irrigation: Active (Drip)
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={styles.FiledView1OtherText}>Status: </Text>
            <Text
              style={[
                styles.FiledView1OtherText,
                { color: 'rgba(255, 214, 10, 1)' },
              ]}>
              Need Water
            </Text>
            <Image
              source={require('../../../assets/alerticon.png')}
              style={styles.AlertImage}
            />
            <Text style={styles.FiledView1OtherText}>0 Alert</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};
const styles = StyleSheet.create({
  MainScrollView: {
    width: wp('100%'),
    paddingVertical: hp('1%'),
    flex: 1,
  },
  View1: {
    width: wp('80%'),
    borderWidth: 1,
    borderColor: 'rgba(235, 235, 245, 0.3)',
    borderRadius: 12,
    marginLeft: wp('5%'),
    backgroundColor: 'rgba(34, 34, 34, 0.7)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: hp('0.8%'),
    paddingVertical: hp('0.6%'),
  },
  View2: {
    width: wp('80%'),
    borderWidth: 1,
    borderColor: 'rgba(235, 235, 245, 0.3)',
    borderRadius: 12,
    marginLeft: wp('3%'),
    marginRight: wp('5%'),
    backgroundColor: 'rgba(34, 34, 34, 0.7)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: hp('0.8%'),
    paddingVertical: hp('0.6%'),
  },
  blurviewstyle: {
    ...StyleSheet.absoluteFillObject,
    position: 'absolute',
    borderRadius: 12,
    backgroundColor: 'rgba(130, 184, 145, 0.34)',
    opacity: 0.4,
  },
  View1TextView: {
    marginLeft: wp('3%'),
  },
  View1Image: {
    width: wp('23%'),
    height: hp('12%'),
    borderRadius: 10,
  },
  FieldViewText1: {
    fontSize: wp('4.5%'),
    color: '#fff',
    fontWeight: '600',
  },
  FiledView1OtherText: {
    fontSize: wp('2.8%'),
    color: '#fff',
  },
  AlertImage: {
    width: wp('3%'),
    height: hp('1.8%'),
    resizeMode: 'contain',
    marginHorizontal: wp('1%'),
  },
});

export default MapBottomFieldAlert;
