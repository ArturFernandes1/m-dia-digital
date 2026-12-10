import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 16,
    backgroundColor: '#fff',
  },
  header: {
    height: 38,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    width: 26,
    height: 36,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 24,
  },
  successIcon: {
    width: 86,
    height: 86,
    marginBottom: 8,
    borderRadius: 43,
    backgroundColor: '#EEF7EC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    textAlign: 'center',
    fontSize: 18,
    lineHeight: 20,
    fontWeight: '700',
    color: '#111',
  },
  description: {
    marginTop: 5,
    textAlign: 'center',
    fontSize: 14,
    color: '#333',
  },
  okButton: {
    width: '62%',
    maxWidth: 320,
    marginTop: 18,
  },
});
