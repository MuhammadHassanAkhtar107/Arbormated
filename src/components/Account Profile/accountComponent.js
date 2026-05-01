import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {useNavigation} from '@react-navigation/native';

function AccountScreen() {
  const navigation = useNavigation();
  const menuItems = [
    {
      title: 'Personal Info',
      description: 'Manage your name, email, phone, and profile picture.',
      icon: require('../../assets/profile-info.png'),
    },
    {
      title: 'Security',
      description: 'Update your password and enable 2FA.',
      icon: require('../../assets/security-icon.png'),
    },
    {
      title: 'Subscription & Billing',
      description: 'View and manage your plan, payments, and invoices.',
      icon: require('../../assets/subscription-icon.png'),
    },
    {
      title: 'Delete Account',
      description: 'Permanently remove your account and all data.',
      icon: require('../../assets/delete-icon.png'),
    },
    {
      title: 'Logout',
      description: 'Sign out of your account securely.',
      icon: require('../../assets/logout-icon.png'),
    },
  ];

  const extraMenuItems = [
    {
      title: 'Team Management',
      description: 'Add, remove, and assign roles to team members.',
      icon: require('../../assets/team-icon.png'),
    },
    {
      title: 'Access Control',
      description: 'Set permissions and manage user access levels.',
      icon: require('../../assets/access-icon.png'),
    },
  ];

  const supportMenuItems = [
    {
      title: 'Help Center',
      description: 'Common questions and answers.',
      icon: require('../../assets/help-icon.png'),
    },
    {
      title: 'Contact Support',
      description: 'Instant help, send inquiries and report issues.',
      icon: require('../../assets/conact-icon.png'),
    },
    {
      title: 'Report an Issue',
      description:
        'Report errors, suggest improvements and share your experience.',
      icon: require('../../assets/report-icon.png'),
    },
  ];
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.topLeftIcon}
        onPress={() => navigation.goBack()}>
        <View style={styles.rowContainer}>
          <Image
            source={require('../../../assets/logo-sign.png')}
            style={styles.arrowImage}
          />
          <Text style={styles.arrowText}>Account</Text>
          <View style={{flex: 1}} />
          <Image
            source={require('../../../assets/alerts-icon.png')}
            style={styles.alertsImage}
          />
        </View>
      </TouchableOpacity>

      <ScrollView
        style={{marginTop: hp('12%')}}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled">
        <View style={styles.profileContainer}>
          <Image
            source={require('../../assets/avatar.png')}
            style={styles.profileImage}
          />
          <View>
            <Text style={styles.ownerName}>Willy Ramadhan Kosasih</Text>
            <Text style={styles.description}>Owner</Text>
          </View>
          <View style={styles.plusBadge}>
            <Text>Plus</Text>
          </View>
        </View>

        <Text style={styles.subheading}>Account & Security</Text>

        {menuItems.map((item, index) => (
          <View key={index} style={styles.profileContainerColumn}>
            <View style={styles.rowContainer}>
              <Image source={item.icon} style={styles.leftImage} />
              <Text style={styles.bigHeading}>{item.title}</Text>
              <View style={{flex: 1}} />
              <Image
                source={require('../../assets/rightarrow.png')}
                style={styles.rightArrow}
              />
            </View>
            <View style={styles.descriptionContainer}>
              <Text style={styles.description}>{item.description}</Text>
            </View>
            <View style={styles.lineelement}></View>
          </View>
        ))}

        <View style={styles.profileContainer}>
          <Text style={styles.subheading}>Multi-User & Role-Based Access</Text>
          <View style={styles.plusBadge1}>
            <Text>Plus</Text>
          </View>
        </View>

        {extraMenuItems.map((item, index) => (
          <View key={index} style={styles.profileContainerColumn}>
            <View style={styles.rowContainer}>
              <Image source={item.icon} style={styles.leftImage} />
              <Text style={styles.bigHeading}>{item.title}</Text>
              <View style={{flex: 1}} />
              <Image
                source={require('../../assets/rightarrow.png')}
                style={styles.rightArrow}
              />
            </View>
            <View style={styles.descriptionContainer}>
              <Text style={styles.description}>{item.description}</Text>
            </View>
            <View style={styles.lineelement}></View>
          </View>
        ))}

        <View style={styles.profileContainer}>
          <Text style={styles.subheading}>Support & Resources</Text>
        </View>

        {supportMenuItems.map((item, index) => (
          <View key={index} style={styles.profileContainerColumn}>
            <View style={styles.rowContainer}>
              <Image source={item.icon} style={styles.leftImage} />
              <Text style={styles.bigHeading}>{item.title}</Text>
              <View style={{flex: 1}} />
              <Image
                source={require('../../assets/rightarrow.png')}
                style={styles.rightArrow}
              />
            </View>
            <View style={styles.descriptionContainer}>
              <Text style={styles.description}>{item.description}</Text>
            </View>
            <View style={styles.lineelement}></View>
          </View>
        ))}
        <View style={styles.rowContainer1}>
          <Text style={styles.description}>v1.0.0-alpha</Text>
          <Text style={styles.description}> • Alpha testing.</Text>
        </View>
        <Text
          style={{
            fontSize: 14,
            color: '#EBEBF599',
            fontWeight: '400',
            alignSelf: 'center',
          }}>
          Early test version. Features and performance may change as we improve
          the experience!
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
    paddingHorizontal: wp('4%'),
    paddingTop: hp('6%'),
  },
  topLeftIcon: {
    position: 'absolute',
    marginTop: hp('5%'),
    marginLeft: wp('4%'),
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: hp('5%'),
  },
  lineelement: {
    width: wp('95%'),
    height: hp('0.1%'),
    borderWidth: 0.6,
    borderColor: '#545458A6',
    marginTop: hp('2%'),
    left: wp('2%'),
  },
  description: {
    fontSize: 14,
    color: '#EBEBF599',
    fontWeight: '400',
  },
  descriptionContainer: {
    marginLeft: wp('12%'),
  },
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: wp('90%'),
  },
  rowContainer1: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: wp('90%'),
  },
  subheading: {
    fontSize: 14,
    color: '#EBEBF599',
    fontWeight: '600',
    marginLeft: wp('3%'),
    marginTop: hp('2%'),
  },
  profileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: hp('3%'),
  },
  profileContainerColumn: {
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  arrowImage: {
    width: wp('10%'),
    height: hp('5%'),
    resizeMode: 'contain',
  },
  alertsImage: {
    width: wp('8%'),
    height: hp('3%'),
    resizeMode: 'contain',
  },
  profileImage: {
    width: wp('15%'),
    height: hp('7%'),
    resizeMode: 'contain',
    marginRight: wp('3%'),
  },
  leftImage: {
    width: wp('5.5%'),
    height: hp('5%'),
    resizeMode: 'contain',
    marginLeft: wp('4%'),
  },
  rightArrow: {
    width: wp('3%'),
    height: hp('3%'),
    resizeMode: 'contain',
  },
  ownerName: {
    color: '#fff',
    fontSize: hp('2.5%'),
    fontWeight: '600',
    marginRight: 8,
  },
  bigHeading: {
    color: '#fff',
    fontSize: hp('2.2%'),
    fontWeight: '400',
    marginLeft: wp('3%'),
  },
  arrowText: {
    color: 'white',
    fontSize: hp('2%'),
    marginLeft: wp('2%'),
  },
  plusBadge: {
    backgroundColor: '#EBEBF599',
    height: 22,
    width: 32,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: hp('2%'),
  },
  plusBadge1: {
    backgroundColor: '#EBEBF599',
    height: 22,
    width: 32,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: -hp('3%'),
    marginLeft: wp('2%'),
  },
});

export default AccountScreen;
