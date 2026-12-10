import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 14,
    paddingTop: 12,
    backgroundColor: '#fff',
  },
  content: {
    paddingBottom: 20,
    gap: 14,
  },
  hero: {
    minHeight: 116,
    padding: 12,
    borderWidth: 1,
    borderColor: '#D9ECFC',
    borderRadius: 15,
    backgroundColor: '#F1F8FE',
    flexDirection: 'row',
    alignItems: 'center',
  },
  heroIcon: {
    width: 76,
    height: 76,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroInfo: {
    flex: 1,
    marginLeft: 12,
  },
  heroName: {
    color: '#17263D',
    fontSize: 16,
    fontWeight: '700',
  },
  heroStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
    gap: 6,
  },
  onlineDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#12C65A',
  },
  offlineDot: {
    backgroundColor: '#8997AB',
  },
  statusText: {
    color: '#12A84A',
    fontSize: 13,
  },
  offlineText: {
    color: '#718096',
  },
  heroPlaylist: {
    color: '#547395',
    fontSize: 12,
    marginTop: 5,
  },
  idBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 14,
    backgroundColor: '#E2F0FC',
  },
  idText: {
    color: '#3376B5',
    fontSize: 11,
    fontWeight: '600',
  },
  tileRow: {
    flexDirection: 'row',
    gap: 10,
  },
  tile: {
    flex: 1,
    minHeight: 76,
    padding: 10,
    borderWidth: 1,
    borderColor: '#DFEAF7',
    borderRadius: 14,
    backgroundColor: '#F8FBFF',
    flexDirection: 'row',
    alignItems: 'center',
  },
  tileIcon: {
    width: 42,
    height: 42,
    marginRight: 9,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tileText: {
    flex: 1,
  },
  tileLabel: {
    color: '#627D9D',
    fontSize: 12,
    marginBottom: 4,
  },
  tileValue: {
    color: '#17263D',
    fontSize: 13,
    fontWeight: '600',
  },
  statusTile: {
    backgroundColor: '#F2FBF6',
    borderColor: '#D9F2E4',
  },
  statusTileIcon: {
    backgroundColor: '#D9F6E5',
  },
  playlistTileIcon: {
    backgroundColor: '#E1EEFF',
  },
  locationTileIcon: {
    backgroundColor: '#EFE8FF',
  },
  scheduleTileIcon: {
    backgroundColor: '#FFF0DD',
  },
  observations: {
    minHeight: 86,
    padding: 12,
    borderWidth: 1,
    borderColor: '#DFEAF7',
    borderRadius: 14,
    backgroundColor: '#FBFDFF',
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  observationsIcon: {
    width: 40,
    height: 40,
    marginRight: 10,
    borderRadius: 20,
    backgroundColor: '#EEE8FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  observationsText: {
    flex: 1,
  },
  observationsLabel: {
    color: '#627D9D',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  observationsValue: {
    color: '#263953',
    fontSize: 12,
    lineHeight: 20,
  },
  additional: {
    padding: 12,
    borderWidth: 1,
    borderColor: '#D9ECFC',
    borderRadius: 15,
    backgroundColor: '#f4fefc',
  },
  additionalTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 13,
    gap: 8,
  },
  additionalTitleText: {
    color: '#55789C',
    fontSize: 14,
    fontWeight: '600',
  },
  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: 14,
  },
  infoItem: {
    width: '50%',
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 6,
  },
  infoIcon: {
    width: 36,
    height: 36,
    marginRight: 8,
    borderRadius: 18,
    backgroundColor: '#E3F1FC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoLabel: {
    color: '#7187A4',
    fontSize: 10,
    marginBottom: 3,
  },
  infoValue: {
    color: '#17263D',
    fontSize: 11,
    fontWeight: '600',
  },
});
