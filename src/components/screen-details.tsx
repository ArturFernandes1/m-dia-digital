import { styles } from '@/components/screen-details.styles';
import { ScreenData } from '@/types/screen';
import PageHeader from '@/components/page-header';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useEffect, useState } from 'react';

import {
  Animated,
  Easing,
  ScrollView,
  Text,
  View,
} from 'react-native';

type ScreenDetailsProps = {
  screen: ScreenData;
  onBack: () => void;
};


function DetailTile({
  icon,
  label,
  value,
  iconStyle,
  isStatus = false,
  isOffline = false,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
  iconStyle: object;
  isStatus?: boolean;
  isOffline?: boolean;
}) {
  const [pulse] = useState(() => new Animated.Value(1));
  const [rotation] = useState(() => new Animated.Value(0));

  useEffect(() => {
    let animation: Animated.CompositeAnimation | undefined;

    if (isStatus && !isOffline) {
      animation = Animated.loop(
        Animated.sequence([
          Animated.timing(pulse, {
            toValue: 1.15,
            duration: 900,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(pulse, {
            toValue: 1,
            duration: 900,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
        ])
      );

      animation.start();
    } else if (icon === 'musical-notes') {
      animation = Animated.loop(
        Animated.sequence([
          Animated.timing(rotation, {
            toValue: 1,
            duration: 700,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(rotation, {
            toValue: -1,
            duration: 1400,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(rotation, {
            toValue: 0,
            duration: 700,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
        ])
      );

      animation.start();
    }

    return () => {
      animation?.stop();
    };
  }, [isStatus, isOffline, icon, pulse, rotation]);

  const rotateInterpolation = rotation.interpolate({
    inputRange: [-1, 0, 1],
    outputRange: ['-8deg', '0deg', '8deg'],
  });

  return (
    <View style={[styles.tile, isStatus && styles.statusTile]}>
      <View style={[styles.tileIcon, iconStyle]}>
        <Animated.View
          style={{
            transform: [
              {
                scale: isStatus && !isOffline ? pulse : 1,
              },
              {
                rotate:
                  icon === 'musical-notes'
                    ? rotateInterpolation
                    : '0deg',
              },
            ],
          }}
        >
          <Ionicons
            name={icon}
            size={21}
            color={
              isStatus
                ? isOffline
                  ? '#718096'
                  : '#14A956'
                : '#2879D0'
            }
          />
        </Animated.View>
      </View>

      <View style={styles.tileText}>
        <Text style={styles.tileLabel}>{label}</Text>

        <Text
          style={[
            styles.tileValue,
            isStatus && isOffline && styles.offlineText,
          ]}
          numberOfLines={2}
        >
          {value}
        </Text>
      </View>

    </View>
  );
}

export default function ScreenDetails({
  screen,
  onBack,
}: ScreenDetailsProps) {
  const isOffline = screen.status === 'Offline';

  return (
    <View style={styles.container}>
      <PageHeader
        title={screen.name}
        subtitle="Detalhes da tela"
        onBack={onBack}
        backAccessibilityLabel="Voltar para minhas telas"
      />
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.hero}>
          <View style={[styles.heroIcon, { backgroundColor: screen.color }]}>
            <Ionicons name="desktop-outline" size={50} color="#152A3A" />
          </View>
          <View style={styles.heroInfo}>
            <Text style={styles.heroName} numberOfLines={1}>
              {screen.name}
            </Text>
            <View style={styles.heroStatus}>
              <View
                style={[styles.onlineDot, isOffline && styles.offlineDot]}
              />
              <Text style={[styles.statusText, isOffline && styles.offlineText]}>
                {screen.status}
              </Text>
            </View>
            <Text style={styles.heroPlaylist} numberOfLines={1}>
              Playlist: {screen.playlist}
            </Text>
          </View>
          <View style={styles.idBadge}>
            <Text style={styles.idText}>
              Tela #{String(screen.id).padStart(2, '0')}
            </Text>
          </View>
        </View>

        <View style={styles.tileRow}>
          <DetailTile
            icon="radio-outline"
            label="Status"
            value={screen.status}
            iconStyle={styles.statusTileIcon}
            isStatus
            isOffline={isOffline}
          />
          <DetailTile
            icon="musical-notes"
            label="Playlist vinculada"
            value={screen.playlist}
            iconStyle={styles.playlistTileIcon}
          />
        </View>

        <View style={styles.tileRow}>
          <DetailTile
            icon="location"
            label="Localização"
            value={screen.location || 'Setor de caixas'}
            iconStyle={styles.locationTileIcon}
          />
          <DetailTile
            icon="time-outline"
            label="Horário de funcionamento"
            value="08:00 às 22:00"
            iconStyle={styles.scheduleTileIcon}
          />
        </View>

        <View style={styles.observations}>
          <View style={styles.observationsIcon}>
            <Ionicons name="document-text-outline" size={22} color="#6545D8" />
          </View>
          <View style={styles.observationsText}>
            <Text style={styles.observationsLabel}>Observações</Text>
            <Text style={styles.observationsValue}>
              {screen.observations ||
                'Tela principal da loja, localizada próxima aos caixas. Priorizar campanhas de ofertas e datas comemorativas.'}
            </Text>
          </View>
        </View>

        <View style={styles.additional}>
          <View style={styles.additionalTitle}>
            <Ionicons name="information-circle-outline" size={19} color="#2879B8" />
            <Text style={styles.additionalTitleText}>Informações adicionais</Text>
          </View>
          <View style={styles.infoGrid}>
            <View style={styles.infoItem}>
              <View style={styles.infoIcon}>
                <Ionicons name="desktop-outline" size={20} color="#2879B8" />
              </View>
              <View>
                <Text style={styles.infoLabel}>Modelo da tela</Text>
                <Text style={styles.infoValue}>Samsung 43&quot;</Text>
              </View>
            </View>
            <View style={styles.infoItem}>
              <View style={styles.infoIcon}>
                <Ionicons name="hardware-chip-outline" size={20} color="#2879B8" />
              </View>
              <View>
                <Text style={styles.infoLabel}>Resolução</Text>
                <Text style={styles.infoValue}>Full HD (1920x1080)</Text>
              </View>
            </View>
            <View style={styles.infoItem}>
              <View style={styles.infoIcon}>
                <Ionicons name="wifi-outline" size={20} color="#2879B8" />
              </View>
              <View>
                <Text style={styles.infoLabel}>Conexão</Text>
                <Text style={styles.infoValue}>Wi-Fi</Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
