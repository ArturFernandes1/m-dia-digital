import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
        bottomNavigation: {
          height: 65,
          borderTopWidth: 1,
          borderTopColor: '#eee',
          backgroundColor: '#fff',
          flexDirection: 'row',
          justifyContent: 'space-around',
          alignItems: 'center',
          paddingBottom: 5,
        },
      
        bottomItem: {
          alignItems: 'center',
          justifyContent: 'center',
          width: 70,
        },
      
        menuButton: {
          width: 65,
          height: 55,
          borderRadius: 55/2,
          alignItems: 'center',
          justifyContent: 'center',
        },
      
        menuButtonPressed: {
          backgroundColor: '#cecdcd',
        },
      
        bottomLabel: {
          fontSize: 8,
          color: '#333',
          marginTop: 3,
        },
      
        bottomLabelActive: {
          fontWeight: '700',
          color: '#5b61db',
        },
    
});