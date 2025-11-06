import { StyleSheet, Dimensions } from 'react-native';
import { RFValue } from 'react-native-responsive-fontsize';

const { height } = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    position: 'relative',
  },
  backgroundImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  centeredContent: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -0.5 * 200 }, { translateY: -0.5 * 60 }], // adjust width & height offset
    width: 200,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
  },
  centeredText: {
    fontSize: RFValue(28, height),
    fontFamily: 'Sora-Bold',
    color: '#fff',
    textAlign: 'center',
  },
});
