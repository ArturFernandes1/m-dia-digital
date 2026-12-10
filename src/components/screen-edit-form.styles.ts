import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 16,
    backgroundColor: '#fff',
  },
  content: {
    paddingBottom: 18,
  },
  field: {
    marginBottom: 14,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginBottom: 5,
  },
  label: {
    color: '#27364F',
    fontSize: 12,
    fontWeight: '600',
  },
  optional: {
    color: '#78869A',
    fontSize: 12,
    fontWeight: '400',
  },
  input: {
    minHeight: 40,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: '#DCE3ED',
    borderRadius: 7,
    backgroundColor: '#F8FAFD',
    color: '#26364F',
    fontSize: 14,
  },
  validationError: {
    marginTop: 4,
    color: '#D71920',
    fontSize: 12,
  },
  statusControl: {
    minHeight: 40,
    padding: 2,
    borderWidth: 1,
    borderColor: '#E0E6EF',
    borderRadius: 7,
    backgroundColor: '#F8FAFD',
    flexDirection: 'row',
  },
  statusOption: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderRadius: 6,
  },
  onlineSelected: {
    backgroundColor: '#E8F7F0',
    borderWidth: 1,
    borderColor: '#B7E6D0',
  },
  offlineSelected: {
    backgroundColor: '#EEF1F6',
    borderWidth: 1,
    borderColor: '#DCE3ED',
  },
  onlineDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#10A44A',
  },
  offlineDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#8997AB',
  },
  statusText: {
    color: '#516078',
    fontSize: 12,
  },
  onlineText: {
    color: '#13964B',
  },
  playlistPicker: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  playlistValue: {
    flex: 1,
    color: '#26364F',
    fontSize: 14,
  },
  playlistOptions: {
    marginTop: 4,
    borderWidth: 1,
    borderColor: '#DCE3ED',
    borderRadius: 7,
    overflow: 'hidden',
  },
  playlistOption: {
    minHeight: 36,
    justifyContent: 'center',
    paddingHorizontal: 10,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E9EDF3',
  },
  playlistOptionText: {
    color: '#26364F',
    fontSize: 14,
  },
  placeholder: {
    color: '#91A0B5',
  },
  observationsInput: {
    height: 72,
    paddingTop: 9,
    textAlignVertical: 'top',
  },
  buttons: {
    width: '74%',
    maxWidth: 320,
    alignSelf: 'center',
    gap: 10,
    marginTop: 4,
  },
});
