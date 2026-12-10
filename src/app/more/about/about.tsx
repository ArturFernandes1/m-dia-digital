import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
} from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';
import PageHeader from '@/components/page-header';

import { router } from 'expo-router';

export default function AboutScreen() {
  return (
    <View style={styles.container}>

      <PageHeader title="Sobre o app" onBack={() => router.back()} />

      {/* CONTEÚDO */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >

        {/* IDENTIDADE DO APP */}
        <View style={styles.appHeader}>

          <View style={styles.iconContainer}>
            <Ionicons
              name="tv-outline"
              size={50}
              color="#3155D9"
            />
          </View>

          <Text style={styles.appName}>
            Mídia Digital
          </Text>

          <Text style={styles.version}>
            Versão 1.0.0
          </Text>

        </View>

        {/* SOBRE */}
        <View style={styles.section}>

          <Text style={styles.sectionTitle}>
            Sobre o aplicativo
          </Text>

          <Text style={styles.description}>
            O Mídia Digital é uma plataforma desenvolvida para
            gerenciamento, organização e exibição de conteúdos
            digitais em televisores, monitores e outros dispositivos
            de exibição.
          </Text>

          <Text style={styles.description}>
            A aplicação permite centralizar o gerenciamento das
            mídias utilizadas na comunicação visual, facilitando
            a distribuição de conteúdos para diferentes telas.
          </Text>

        </View>

        {/* OBJETIVO */}
        <View style={styles.section}>

          <Text style={styles.sectionTitle}>
            Objetivo
          </Text>

          <Text style={styles.description}>
            O objetivo do aplicativo é simplificar o gerenciamento
            de conteúdos digitais e proporcionar uma forma prática
            de controlar o que será apresentado nas telas.
          </Text>

        </View>

        {/* FUNCIONALIDADES */}
        <View style={styles.section}>

          <Text style={styles.sectionTitle}>
            Principais funcionalidades
          </Text>

          <InfoItem
            icon="images-outline"
            title="Gerenciamento de mídias"
            description="Organize imagens, vídeos e outros conteúdos digitais."
          />

          <InfoItem
            icon="list-outline"
            title="Playlists"
            description="Crie e organize sequências de conteúdos para exibição."
          />

          <InfoItem
            icon="desktop-outline"
            title="Gerenciamento de telas"
            description="Controle e acompanhe os dispositivos utilizados para exibição."
          />

          <InfoItem
            icon="cloud-outline"
            title="Distribuição de conteúdo"
            description="Prepare conteúdos para serem exibidos em diferentes telas."
          />

        </View>

        {/* TECNOLOGIA */}
        <View style={styles.section}>

          <Text style={styles.sectionTitle}>
            Tecnologia
          </Text>

          <InfoRow
            label="Plataforma"
            value="React Native"
          />

          <InfoRow
            label="Framework"
            value="Expo"
          />

          <InfoRow
            label="Linguagem"
            value="TypeScript"
          />

          <InfoRow
            label="Navegação"
            value="Expo Router"
          />

        </View>

        {/* INFORMAÇÕES DA VERSÃO */}
        <View style={styles.section}>

          <Text style={styles.sectionTitle}>
            Informações da versão
          </Text>

          <InfoRow
            label="Versão atual"
            value="1.0.0"
          />

          <InfoRow
            label="Status"
            value="Em desenvolvimento"
          />

          <InfoRow
            label="Última atualização"
            value="Agosto de 2026"
          />

        </View>

        {/* SUPORTE */}
        <View style={styles.section}>

          <Text style={styles.sectionTitle}>
            Suporte
          </Text>

          <Text style={styles.description}>
            Em caso de dúvidas, problemas ou dificuldades na
            utilização do aplicativo, entre em contato com a
            equipe responsável pelo sistema.
          </Text>

          <Pressable
            style={styles.supportButton}
            onPress={() => {}}
          >
            <Ionicons
              name="help-circle-outline"
              size={22}
              color="#3155D9"
            />

            <Text style={styles.supportText}>
              Central de ajuda
            </Text>

            <Ionicons
              name="chevron-forward"
              size={20}
              color="#777"
            />
          </Pressable>

        </View>

        {/* DIREITOS */}
        <View style={styles.footer}>

          <Ionicons
            name="shield-checkmark-outline"
            size={22}
            color="#777"
          />

          <Text style={styles.footerText}>
            Mídia Digital
          </Text>

          <Text style={styles.copyright}>
            Todos os direitos reservados.
          </Text>

        </View>

      </ScrollView>

    </View>
  );
}


/* COMPONENTE DE FUNCIONALIDADE */

function InfoItem({
  icon,
  title,
  description,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  description: string;
}) {
  return (
    <View style={styles.infoItem}>

      <View style={styles.infoIcon}>
        <Ionicons
          name={icon}
          size={23}
          color="#3155D9"
        />
      </View>

      <View style={styles.infoContent}>

        <Text style={styles.infoTitle}>
          {title}
        </Text>

        <Text style={styles.infoDescription}>
          {description}
        </Text>

      </View>

    </View>
  );
}


/* COMPONENTE DE INFORMAÇÃO */

function InfoRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <View style={styles.infoRow}>

      <Text style={styles.infoLabel}>
        {label}
      </Text>

      <Text style={styles.infoValue}>
        {value}
      </Text>

    </View>
  );
}


const styles = StyleSheet.create({

  container: {
    flex: 1,
    paddingHorizontal: 20,
    backgroundColor: '#fff',
  },

  /* CONTEÚDO */

  content: {
    paddingBottom: 50,
  },

  /* APP */

  appHeader: {
    alignItems: 'center',
    marginBottom: 30,
  },

  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: 22,
    backgroundColor: '#E8EDFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },

  appName: {
    fontSize: 27,
    fontWeight: '700',
    color: '#111',
  },

  version: {
    fontSize: 14,
    color: '#777',
    marginTop: 6,
  },

  /* SEÇÕES */

  section: {
    borderWidth: 1,
    borderColor: '#E8E8E8',
    borderRadius: 14,
    padding: 20,
    marginBottom: 15,
    backgroundColor: '#fff',
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111',
    marginBottom: 14,
  },

  description: {
    fontSize: 15,
    color: '#666',
    lineHeight: 23,
    marginBottom: 10,
  },

  /* FUNCIONALIDADES */

  infoItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 18,
  },

  infoIcon: {
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: '#E8EDFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  infoContent: {
    flex: 1,
  },

  infoTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#222',
    marginBottom: 4,
  },

  infoDescription: {
    fontSize: 14,
    color: '#777',
    lineHeight: 20,
  },

  /* INFORMAÇÕES */

  infoRow: {
    minHeight: 42,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },

  infoLabel: {
    fontSize: 14,
    color: '#777',
  },

  infoValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#222',
  },

  /* SUPORTE */

  supportButton: {
    minHeight: 55,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 10,
    paddingHorizontal: 15,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },

  supportText: {
    flex: 1,
    marginLeft: 10,
    fontSize: 15,
    fontWeight: '600',
    color: '#3155D9',
  },

  /* FOOTER */

  footer: {
    alignItems: 'center',
    paddingVertical: 20,
  },

  footerText: {
    marginTop: 8,
    fontSize: 15,
    fontWeight: '600',
    color: '#555',
  },

  copyright: {
    marginTop: 4,
    fontSize: 13,
    color: '#999',
  },

});