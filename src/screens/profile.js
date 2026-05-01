import React, { useState } from 'react';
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
import { useNavigation } from '@react-navigation/native';
import HeaderComponent from '../components/elements/headerComponent';
import Modal from 'react-native-modal';
import LogoutPopup from './logoutPopup2';
import arroeIcon from '../../assets/leftarrowwhite.png';
import FooterComponent from '../components/elements/footerComponent';
import { useSelector } from 'react-redux';

function AccountScreen() {
  const navigation = useNavigation();
  const user = useSelector(state => state.user.user);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [logoutModalVisible, setLogoutModalVisible] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const menuItems = [
    {
      title: 'Personal Info',
      description: 'Manage your name, email, phone, and profile picture.',
      icon: require('../../assets/profile-info.png'),
      Id: '1',
    },
    {
      title: 'Security',
      description: 'Update your password and enable 2FA.',
      icon: require('../../assets/security-icon.png'),
      Id: '2',
    },
    {
      title: 'Subscription & Billing',
      description: 'View and manage your plan, payments, and invoices.',
      icon: require('../../assets/subscription-icon.png'),
      Id: '3',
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
    <>
      <View style={styles.container}>
        <HeaderComponent
          arrowIcon={arroeIcon}
          title="Profile"
          onPressGoback={() => navigation.goBack()}
        />
        <View style={{ paddingHorizontal: wp('2%') }}>
          <ScrollView
            style={{ marginTop: hp('0.5%') }}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled">
            <View style={styles.profileContainer}>
              {user ? (
                <Image
                  style={[styles.profileImage]}
                  source={
                    user.avatar
                      ? // ? {uri: SDK.imagesCDN.profileImages + '/' + user.avatar}
                      require('../../assets/profileimage.png')
                      : require('../../assets/profileimage.png')
                  }
                />
              ) : null}
              <View>
                {user ? (
                  <Text style={styles.ownerName}>
                    {user.firstName} {user.lastName}
                  </Text>
                ) : null}
                <Text style={styles.description}>Daira</Text>
              </View>
              <View style={styles.plusBadge}>
                <Text>Plus</Text>
              </View>
            </View>
            <Text style={styles.subheading}>Account & Security</Text>
            {menuItems.map((item, index) => (
              <View
                key={index}
                style={[styles.profileContainerColumn, { marginTop: '3%' }]}>
                <TouchableOpacity
                  onPress={() => {
                    if (item.Id === '1') {
                      navigation.navigate('personalinfoscreen');
                    }
                    if (item.Id === '2') {
                      navigation.navigate('secchangepasswordscreen');
                    } else if (item.Id === '3') {
                      navigation.navigate('subscriptionandbilling');
                    } else if (item.title === 'Delete Account') {
                      setDeleteModalVisible(true);
                    } else if (item.title === 'Logout') {
                      setLogoutModalVisible(true);
                    }
                  }}
                  style={styles.touchableRow}>
                  <View style={styles.rowContainer}>
                    <Image source={item.icon} style={styles.leftImage} />
                    <Text style={styles.bigHeading}>{item.title}</Text>
                    <View style={{ flex: 1 }} />
                    <Image
                      source={require('../../assets/rightarrow.png')}
                      style={styles.rightArrow}
                    />
                  </View>
                  <View style={styles.descriptionContainer}>
                    <Text style={styles.description}>{item.description}</Text>
                  </View>
                </TouchableOpacity>
                <View style={styles.lineelement}></View>
              </View>
            ))}
            <Modal
              visible={deleteModalVisible}
              transparent={true}
              animationType="slide"
              onRequestClose={() => setDeleteModalVisible(false)}>
              <View style={styles.modalBackground}>
                <View style={styles.modalContainer}>
                  <Text style={styles.modalTitle}>
                    Delete Account Permanently?
                  </Text>
                  <Text style={styles.modalMessage}>
                    This action is permanent and cannot be undone. All your
                    data, including settings, history, and saved preferences,
                    will be permanently deleted. Are you sure you want to
                    proceed?
                  </Text>
                  <View style={styles.modalDivider} />
                  <View style={styles.buttonRow}>
                    <TouchableOpacity
                      style={[styles.button, styles.cancelButton]}
                      onPress={() => setDeleteModalVisible(false)}>
                      <Text style={styles.cancelText}>Cancel</Text>
                    </TouchableOpacity>
                    <View style={styles.verticalDivider} />
                    <TouchableOpacity
                      style={[styles.button, styles.continueButton]}
                      onPress={() => {
                        setModalVisible(false);
                        navigation.navigate('deleteaccountverifyscreen');
                      }}>
                      <Text style={styles.continueText}>Continue</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </Modal>
            <LogoutPopup
              logoutModalVisible1={logoutModalVisible}
              setLogoutModalVisible={() => setLogoutModalVisible(false)}
            />
            <View style={styles.profileContainer}>
              <Text style={styles.subheading}>
                Multi-User & Role-Based Access
              </Text>
              <View style={styles.plusBadge1}>
                <Text>Plus</Text>
              </View>
            </View>

            {extraMenuItems.map((item, index) => (
              <View key={index} style={styles.profileContainerColumn}>
                <View style={styles.rowContainer}>
                  <Image source={item.icon} style={styles.leftImage} />
                  <Text style={styles.bigHeading}>{item.title}</Text>
                  <View style={{ flex: 1 }} />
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
                  <View style={{ flex: 1 }} />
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
            <View style={styles.bottomView} />
          </ScrollView>
        </View>
      </View>
      <View style={styles.footerContainer}>
        <FooterComponent activeTab="profile" />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },
  footerContainer: {
    position: 'absolute',
    flex: 1,
    bottom: 0,
    left: 0,
    right: 0,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: hp('5%'),
  },
  lineelement: {
    width: wp('95%'),
    height: hp('0.1%'),
    marginTop: hp('2%'),
    backgroundColor: '#545458A6',
    left: wp('2%'),
  },
  description: {
    fontSize: 14,
    color: '#EBEBF599',
    fontWeight: '400',
  },
  descriptionContainer: {
    marginLeft: wp('12%'),
    width: wp('70%'),
  },
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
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
    marginLeft: wp('3%'),
  },
  profileContainerColumn: {
    flexDirection: 'column',
    alignItems: 'flex-start',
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
    width: hp('1.7%'),
    height: hp('1.7%'),
    resizeMode: 'contain',
    tintColor: '#EBEBF580',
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
  modalBackground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  modalContainer: {
    width: wp('85%'),
    height: hp('27.5%'),
    backgroundColor: 'rgba(30, 30, 30, 1)',
    padding: 20,
    borderRadius: 10,
    borderWidth: 1,
  },
  modalTitle: {
    fontSize: hp('2.5%'),
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
  },
  modalMessage: {
    fontSize: hp('1.9%'),
    color: '#fff',
    textAlign: 'center',
    marginTop: 10,
  },
  modalDivider: {
    width: wp('83%'),
    height: 1,
    backgroundColor: '#fff',
    marginTop: wp('3%'),
    opacity: 0.3,
    marginLeft: -wp('5%'),
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    alignItems: 'center',
  },
  button: {
    flex: 1,
    padding: 12,
    alignItems: 'center',
    borderRadius: 5,
    marginHorizontal: 5,
  },
  cancelText: {
    color: '#fff',
    fontSize: hp('2%'),
    fontWeight: '400',
  },
  continueText: {
    color: '#fff',
    fontSize: hp('2%'),
    fontWeight: '600',
    color: 'rgba(255, 69, 58, 1)',
  },
  verticalDivider: {
    width: 1,
    backgroundColor: '#fff',
    opacity: 0.3,
    height: hp('6.7%'),
    top: hp('0.1%'),
  },
  bottomView: {
    height: hp('20%'),
    backgroundColor: 'transparent',
  },
});

export default AccountScreen;