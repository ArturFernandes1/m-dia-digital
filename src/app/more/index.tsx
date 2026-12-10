import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
} from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>

      {/* CABEÇALHO */}
      <View style={styles.header}>
        <Text style={styles.title}>
          Perfil
        </Text>

        <Pressable
          style={styles.menuButton}
          onPress={() => console.log('Abrir menu')}
        >
          <Ionicons
            name="ellipsis-vertical"
            size={22}
            color="#111"
          />
        </Pressable>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >

        {/* PERFIL */}
        <View style={styles.profile}>

          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Ionicons
                name="person"
                size={65}
                color="#3155D9"
              />
            </View>

            <Pressable style={styles.cameraButton}>
              <Ionicons
                name="camera-outline"
                size={20}
                color="#3155D9"
              />
            </Pressable>
          </View>

          <Text style={styles.name}>
            João da Silva
          </Text>

          <Text style={styles.email}>
            joao.silva@email.com
          </Text>

          <View style={styles.role}>
            <Text style={styles.roleText}>
              Administrador
            </Text>
          </View>

        </View>

        {/* OPÇÕES */}

        {/* <ProfileOption
          icon="person-outline"
          title="Informações pessoais"
          subtitle="Dados pessoais e contato"
          onPress={() => router.push('/more/personal-info/personal-info')}
        />

        <ProfileOption
          icon="lock-closed-outline"
          title="Segurança"
          subtitle="Senha e autenticação"
          onPress={() => router.push('/more/security/security')}
        />

        <ProfileOption
          icon="notifications-outline"
          title="Notificações"
          subtitle="Preferências de notificação"
          onPress={() => router.push('/more/notifications/notifications')}
        />*/}

        <ProfileOption
          icon="help-circle-outline"
          title="Ajuda"
          subtitle="Central de ajuda e suporte"
          onPress={() => router.push('/more/help/help')}
        /> 

        <ProfileOption
          icon="information-circle-outline"
          title="Sobre o app"
          subtitle="Versão e informações"
          onPress={() => router.push('/more/about/about')}
        />

        {/* SAIR */}
        <Pressable
          style={styles.logoutButton}
          onPress={() => console.log('Logout')}
        >
          <Ionicons
            name="log-out-outline"
            size={25}
            color="#E53935"
          />

          <Text style={styles.logoutText}>
            Sair da conta
          </Text>
        </Pressable>

      </ScrollView>
    </View>
  );
}


/* COMPONENTE DE OPÇÃO */

function ProfileOption({
  icon,
  title,
  subtitle,
  onPress,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      style={styles.option}
      onPress={onPress}
    >

      <Ionicons
        name={icon}
        size={28}
        color="#3155D9"
      />

      <View style={styles.optionInfo}>

        <Text style={styles.optionTitle}>
          {title}
        </Text>

        <Text style={styles.optionSubtitle}>
          {subtitle}
        </Text>

      </View>

      <Ionicons
        name="chevron-forward"
        size={22}
        color="#555"
      />

    </Pressable>
  );
}


const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  /* HEADER */

  header: {
    height: 75,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
  },

  title: {
    fontSize: 25,
    fontWeight: '700',
    color: '#111',
  },

  menuButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },

  /* CONTEÚDO */

  content: {
    paddingHorizontal: 20,
    paddingTop: 25,
    paddingBottom: 40,
  },

  /* PERFIL */

  profile: {
    alignItems: 'center',
    marginBottom: 35,
  },

  avatarContainer: {
    position: 'relative',
    marginBottom: 15,
  },

  avatar: {
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: '#E8EDFF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  cameraButton: {
    position: 'absolute',
    right: -2,
    bottom: 0,

    width: 45,
    height: 45,

    borderRadius: 23,

    backgroundColor: '#fff',

    alignItems: 'center',
    justifyContent: 'center',

    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 5,
    shadowOffset: {
      width: 0,
      height: 2,
    },
  },

  name: {
    fontSize: 25,
    fontWeight: '700',
    color: '#111',
    marginBottom: 5,
  },

  email: {
    fontSize: 16,
    color: '#777',
    marginBottom: 12,
  },

  role: {
    backgroundColor: '#E8EDFF',
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 20,
  },

  roleText: {
    color: '#3155D9',
    fontSize: 14,
    fontWeight: '700',
  },

  /* OPÇÕES */

  option: {
    minHeight: 85,

    borderWidth: 1,
    borderColor: '#E8E8E8',

    borderRadius: 12,

    paddingHorizontal: 18,

    marginBottom: 12,

    flexDirection: 'row',
    alignItems: 'center',

    backgroundColor: '#fff',
  },

  optionInfo: {
    flex: 1,
    marginLeft: 18,
  },

  optionTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#111',
    marginBottom: 4,
  },

  optionSubtitle: {
    fontSize: 14,
    color: '#777',
  },

  /* LOGOUT */

  logoutButton: {
    height: 65,

    marginTop: 15,

    borderWidth: 1,
    borderColor: '#E5E5E5',

    borderRadius: 12,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  logoutText: {
    marginLeft: 10,
    fontSize: 17,
    fontWeight: '600',
    color: '#E53935',
  },

});